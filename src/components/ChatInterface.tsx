'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';
import { useTamboThread, useTamboThreadInput } from '@tambo-ai/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styles from './ChatInterface.module.css';
import ComponentDisplay from './ComponentDisplay';
import { useView } from '@/context/ViewContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatInterface() {
    // const [isOpen, setIsOpen] = useState(false); // REPLACED BY CONTEXT
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const { thread } = useTamboThread();
    const { value, setValue, submit, isPending } = useTamboThreadInput();
    const { activeView, switchToComponent, switchToHero, isChatOpen, setChatOpen, setIsComponentFullscreen } = useView();

    // DEBUG: Log thread state
    console.log('ChatInterface render:', {
        msgCount: thread?.messages?.length,
        messages: thread?.messages,
        isPending
    });

    // Track previous message count to distinguish new messages from streaming updates
    const prevMsgCount = useRef(0);

    // Auto-scroll logic - Enhanced for streaming
    useEffect(() => {
        if (!messagesEndRef.current || !thread?.messages?.length) return;

        const lastMsg = thread.messages[thread.messages.length - 1];
        // Scroll if new message added OR if last message is updating (streaming)
        const shouldScroll =
            thread.messages.length > prevMsgCount.current ||
            (lastMsg.role === 'assistant' && isPending);

        if (shouldScroll) {
            messagesEndRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'end'
            });
        }

        prevMsgCount.current = thread.messages.length;
    }, [thread?.messages, isPending]);

    // Effect: Watch for new components in the latest message and switch view
    useEffect(() => {
        if (!thread?.messages?.length) return;

        const lastMessage = thread.messages[thread.messages.length - 1];
        if (lastMessage?.role === 'assistant' && lastMessage.renderedComponent) {
            // Trigger global view switch
            switchToComponent(lastMessage.id, lastMessage.renderedComponent);
        }
    }, [thread?.messages, switchToComponent]);

    // Clear input when status changes to pending (message sent success)
    useEffect(() => {
        if (isPending) {
            setValue('');
        }
    }, [isPending, setValue]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim() && !isPending) {
            submit();
        }
    };

    const handleSuggestion = (text: string) => {
        setValue(text);
        setTimeout(() => {
            submit();
        }, 100);
    };

    const handleReopen = (id: string, node: ReactNode) => {
        switchToComponent(id, node);
    };

    return (
        <>
            {/* Flying Bird Avatar (Floating Button) - Only show in component view, not hero */}
            {activeView === 'component' && (
                <motion.button
                    className={`${styles.chatButton} ${isChatOpen ? styles.active : ''}`}
                    onClick={() => {
                        const newState = !isChatOpen;
                        setChatOpen(newState);
                        if (newState) {
                            setIsComponentFullscreen(false); // Cleanly exit fullscreen when opening chat
                        }
                    }}
                    aria-label="Chat with Alchemy AI"
                    animate={{
                        y: [0, -10, 0], // Hovering animation
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    {isChatOpen ? (
                        <span className={styles.closeIcon}>✕</span>
                    ) : (
                        <div className={styles.birdAvatar}>
                            <span className={styles.birdIcon}>🐦‍🔥</span> {/* Phoenix/Bird */}
                            <span className={styles.birdGlow} />
                        </div>
                    )}
                </motion.button>
            )}

            {/* Notification badge - Only in component view */}
            {activeView === 'component' && !isChatOpen && !thread?.messages.length && (
                <motion.div
                    className={styles.nudge}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 }}
                >
                    <span>Psst! I can show you the elements...</span>
                </motion.div>
            )}

            {/* Chat Panel */}
            <AnimatePresence>
                {isChatOpen && (
                    <motion.div
                        className={`${styles.chatPanel} ${activeView === 'hero' ? styles.heroMode : ''}`}
                        initial={activeView === 'hero'
                            ? { opacity: 0, scale: 0.9, x: '-50%', y: '-40%' }
                            : { opacity: 0, scale: 0.1, y: 200, x: 100, rotate: 10 }
                        }
                        animate={activeView === 'hero'
                            ? { opacity: 1, scale: 1, x: '-50%', y: '-50%' }
                            : { opacity: 1, scale: 1, y: 0, x: 0, rotate: 0 }
                        }
                        exit={activeView === 'hero'
                            ? { opacity: 0, scale: 0.9, x: '-50%', y: '-40%' }
                            : { opacity: 0, scale: 0.1, y: 200, x: 100, rotate: 10 }
                        }
                        transition={{ type: "spring", stiffness: 200, damping: 25 }}
                    >
                        <div className={styles.wingsOverlay} />
                        <div className={styles.header}>
                            <div className={styles.headerInfo}>
                                <span className={styles.aiAvatar}>🐦‍🔥</span>
                                <div>
                                    <h3 className={styles.title}>Alchemy AI</h3>
                                    <span className={`${styles.status} ${isPending ? styles.thinking : ''}`}>
                                        {isPending ? '🔥 Igniting knowledge...' : '✨ Ready to fly'}
                                    </span>
                                </div>
                            </div>
                            {activeView === 'component' ? (
                                <button
                                    className={styles.backButton}
                                    onClick={switchToHero}
                                >
                                    🏠 Home
                                </button>
                            ) : (
                                <button
                                    className={styles.backButton}
                                    onClick={() => setChatOpen(false)}
                                    aria-label="Close chat"
                                >
                                    ✕ Close
                                </button>
                            )}
                        </div>

                        <div className={styles.messages}>
                            {(() => {
                                const visibleMessages = thread?.messages?.filter(m => m.role !== 'system') || [];
                                const hasVisibleMessages = visibleMessages.length > 0;

                                return (
                                    <>
                                        {!hasVisibleMessages && (
                                            <div className={styles.welcome}>
                                                <div className={styles.welcomeIcon}>🐦‍🔥</div>
                                                <h4 className={styles.welcomeTitle}>I am the Phoenix.</h4>
                                                <p className={styles.welcomeText}>
                                                    I can show you the building blocks of the universe. Ask me to:
                                                </p>
                                                <div className={styles.suggestions}>
                                                    <button className={styles.suggestionBtn} onClick={() => handleSuggestion('Show me the Periodic Table of Elements')}>
                                                        ⚛️ Show me the Periodic Table
                                                    </button>
                                                    <button className={styles.suggestionBtn} onClick={() => handleSuggestion('Help me balance a chemical equation')}>
                                                        ⚖️ Help me balance an equation
                                                    </button>
                                                    <button className={styles.suggestionBtn} onClick={() => handleSuggestion('Let me build a Water Molecule')}>
                                                        💧 Let me build a molecule
                                                    </button>
                                                    <button className={styles.suggestionBtn} onClick={() => handleSuggestion('Open the Reaction Lab to mix chemicals')}>
                                                        ⚗️ Open the Reaction Lab
                                                    </button>
                                                    <button className={styles.suggestionBtn} onClick={() => handleSuggestion('Show me how a Battery works')}>
                                                        🔋 Show me how a Battery works
                                                    </button>
                                                    <button className={styles.suggestionBtn} onClick={() => handleSuggestion('Show me DNA and Protein structures')}>
                                                        🧬 Show me DNA & Proteins
                                                    </button>
                                                </div>
                                            </div>
                                        )}

                                        {visibleMessages.map((message) => (
                                            <div
                                                key={message.id}
                                                className={`${styles.message} ${message.role === 'user' ? styles.user : styles.assistant}`}
                                            >
                                                {message.role === 'assistant' && (
                                                    <span className={styles.messageAvatar}>🐦‍🔥</span>
                                                )}
                                                <div className={styles.messageContent}>
                                                    <div className={styles.markdownContent}>
                                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                            {(() => {
                                                                const content = message.content;
                                                                if (!content) return '';
                                                                if (typeof content === 'string') return content;
                                                                if (Array.isArray(content)) {
                                                                    return content.map(c => c.type === 'text' ? c.text : '').join('\n');
                                                                }
                                                                if (typeof content === 'object') {
                                                                    return (content as any).text || '';
                                                                }
                                                                return String(content);
                                                            })()}
                                                        </ReactMarkdown>
                                                    </div>

                                                    {message.renderedComponent && (
                                                        <button
                                                            className={styles.reopenBtn}
                                                            onClick={() => handleReopen(message.id, message.renderedComponent)}
                                                        >
                                                            🔄 Open View
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                        {isPending && (
                                            <div className={`${styles.message} ${styles.assistant}`}>
                                                <span className={styles.messageAvatar}>🐦‍🔥</span>
                                                <div className={styles.messageContent}>
                                                    <span className={styles.typingDot}>.</span><span className={styles.typingDot}>.</span><span className={styles.typingDot}>.</span>
                                                </div>
                                            </div>
                                        )}
                                        <div ref={messagesEndRef} />
                                    </>
                                );
                            })()}
                        </div>

                        <form className={styles.inputArea} onSubmit={handleSubmit}>
                            <input
                                ref={inputRef}
                                type="text"
                                className={styles.input}
                                placeholder="Ask the Phoenix..."
                                value={value}
                                onChange={(e) => setValue(e.target.value)}
                                disabled={isPending}
                                onMouseEnter={() => inputRef.current?.focus()} // Hover to focus
                            />
                            <button
                                type="submit"
                                className={styles.sendBtn}
                                disabled={isPending || !value.trim()}
                            >
                                🚀
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
