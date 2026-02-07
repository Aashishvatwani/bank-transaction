'use client';

import { useState, useRef, useEffect, ReactNode } from 'react';
import { useTamboThread, useTamboThreadInput } from '@tambo-ai/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styles from './ChatInterface.module.css';
import ComponentDisplay from './ComponentDisplay';

export default function ChatInterface() {
    const [isOpen, setIsOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { thread } = useTamboThread();
    const { value, setValue, submit, isPending } = useTamboThreadInput();

    // Track the currently active interactive component
    const [activeComponent, setActiveComponent] = useState<{ id: string, node: ReactNode, title?: string } | null>(null);

    // Track previous message count to distinguish new messages from streaming updates
    const prevMsgCount = useRef(0);

    // Auto-scroll logic
    useEffect(() => {
        if (!messagesEndRef.current || !thread?.messages) return;

        const isNewMessage = thread.messages.length > prevMsgCount.current;
        prevMsgCount.current = thread.messages.length;

        // Use smooth scroll for new messages (appearance), but instant ('auto') for 
        // streaming updates to prevent stuttering/lag during text generation.
        messagesEndRef.current.scrollIntoView({
            behavior: isNewMessage ? 'smooth' : 'auto',
            block: 'end'
        });
    }, [thread?.messages]);

    // Effect: Watch for new components in the latest message
    useEffect(() => {
        if (!thread?.messages?.length) return;

        const lastMessage = thread.messages[thread.messages.length - 1];
        if (lastMessage?.role === 'assistant' && lastMessage.renderedComponent) {
            // Only update if it's a new component (by message ID)
            if (activeComponent?.id !== lastMessage.id) {
                setActiveComponent({
                    id: lastMessage.id,
                    node: lastMessage.renderedComponent,
                    title: 'Interactive Session' // Could extract tool name if available in metadata
                });
            }
        }
    }, [thread?.messages, activeComponent?.id]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value.trim() && !isPending) {
            submit();
        }
    };

    const handleSuggestion = (text: string) => {
        setValue(text);
        // Auto-submit after a brief delay
        setTimeout(() => {
            submit();
        }, 100);
    };

    // Re-open a component from history
    const handleReopen = (id: string, node: ReactNode) => {
        setActiveComponent({
            id,
            node,
            title: 'Interactive Session (History)'
        });
    };

    // Enhanced suggestions organized by category
    const suggestions = [
        { text: 'Show me the periodic table', icon: '⚛️' },
        { text: 'Balance H2 + O2 -> H2O', icon: '⚖️' },
        { text: 'Build a water molecule', icon: '💧' },
        { text: 'Show a chemical reaction', icon: '🧪' },
        { text: 'How do batteries work?', icon: '🔋' },
        { text: 'Explain DNA structure', icon: '🧬' },
        { text: 'What is the molecular weight of CO2?', icon: '⚗️' },
        { text: 'Tell me about Gold', icon: '🥇' },
        { text: 'Explain combustion reactions', icon: '🔥' },
        { text: 'Give me a chemistry fact', icon: '💡' },
    ];

    return (
        <>
            {/* Floating chat button */}
            <button
                className={`${styles.chatButton} ${isOpen ? styles.active : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Chat with Chemistry AI"
            >
                {isOpen ? (
                    <span className={styles.closeIcon}>✕</span>
                ) : (
                    <>
                        <span className={styles.chatIcon}>🧪</span>
                        <span className={styles.aiGlow} />
                    </>
                )}
            </button>

            {/* Notification badge for new users */}
            {!isOpen && !thread?.messages.length && (
                <div className={styles.nudge}>
                    <span>Ask me anything!</span>
                </div>
            )}

            {/* Chat panel */}
            <div className={`${styles.chatPanel} ${isOpen ? styles.open : ''} ${activeComponent ? styles.expanded : ''}`}>
                <div className={styles.header}>
                    <div className={styles.headerInfo}>
                        <span className={styles.aiAvatar}>⚗️</span>
                        <div>
                            <h3 className={styles.title}>Alchemy AI</h3>
                            <span className={`${styles.status} ${isPending ? styles.thinking : ''}`}>
                                {isPending ? '🔮 Conjuring response...' : '✨ Ready to assist'}
                            </span>
                        </div>
                    </div>
                    {activeComponent && (
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <button
                                className={styles.backButton}
                                onClick={() => setActiveComponent(null)}
                            >
                                ← Back to Chat
                            </button>
                            <div className={styles.activeLabel}>Lab Mode Active</div>
                        </div>
                    )}
                </div>

                <div className={styles.splitLayout}>
                    {/* Left Pane: Chat & Input */}
                    <div className={styles.leftPane}>
                        {/* Messages Area */}
                        <div className={styles.messages}>
                            {(!thread?.messages || thread.messages.length === 0) && !activeComponent && (
                                <div className={styles.welcome}>
                                    <div className={styles.welcomeIcon}>🧙‍♂️</div>
                                    <h4 className={styles.welcomeTitle}>Welcome to The Aetherium!</h4>
                                    <p className={styles.welcomeText}>
                                        I&apos;m Alchemy AI, your chemistry guide. Ask me about elements,
                                        molecules, or reactions!
                                    </p>
                                    <div className={styles.suggestions}>
                                        {suggestions.slice(0, 6).map((suggestion) => (
                                            <button
                                                key={suggestion.text}
                                                className={styles.suggestionBtn}
                                                onClick={() => handleSuggestion(suggestion.text)}
                                            >
                                                <span className={styles.suggestionIcon}>{suggestion.icon}</span>
                                                {suggestion.text}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {thread?.messages.map((message) => (
                                <div
                                    key={message.id}
                                    className={`${styles.message} ${message.role === 'user' ? styles.user : styles.assistant}`}
                                >
                                    {message.role === 'assistant' && (
                                        <span className={styles.messageAvatar}>⚗️</span>
                                    )}
                                    <div className={styles.messageContent}>
                                        {Array.isArray(message.content) ? (
                                            message.content.map((part, i) =>
                                                part.type === 'text' ? (
                                                    <div key={i} className={styles.markdownContent}>
                                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                            {part.text}
                                                        </ReactMarkdown>
                                                    </div>
                                                ) : null
                                            )
                                        ) : (
                                            <div className={styles.markdownContent}>
                                                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                    {String(message.content)}
                                                </ReactMarkdown>
                                            </div>
                                        )}

                                        {message.renderedComponent && (
                                            <div className={styles.componentHistoryItem}>
                                                {activeComponent?.id === message.id ? (
                                                    <span className={styles.activeIndicator}>👉 View on right</span>
                                                ) : (
                                                    <button
                                                        className={styles.reopenBtn}
                                                        onClick={() => handleReopen(message.id, message.renderedComponent)}
                                                    >
                                                        🔄 View in Lab
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {isPending && (
                                <div className={`${styles.message} ${styles.assistant}`}>
                                    <span className={styles.messageAvatar}>⚗️</span>
                                    <div className={styles.messageContent}>
                                        <div className={styles.typing}>
                                            <span></span><span></span><span></span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div>
                            {/* Quick actions restricted to just a few icons to save space */}
                            {thread?.messages && thread.messages.length > 0 && (
                                <div className={styles.quickActions}>
                                    {suggestions.slice(6, 10).map((suggestion) => (
                                        <button
                                            key={suggestion.text}
                                            className={styles.quickBtn}
                                            onClick={() => handleSuggestion(suggestion.text)}
                                            disabled={isPending}
                                        >
                                            {suggestion.icon}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <form className={styles.inputArea} onSubmit={handleSubmit}>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="Ask Alchemy AI..."
                                    value={value}
                                    onChange={(e) => setValue(e.target.value)}
                                    disabled={isPending}
                                />
                                <button
                                    type="submit"
                                    className={styles.sendBtn}
                                    disabled={isPending || !value.trim()}
                                >
                                    {isPending ? '⏳' : '✨'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Right Pane: Active Component (Only visible if expanded) */}
                    {activeComponent && (
                        <div className={styles.rightPane}>
                            <div className={styles.activeComponentContainer}>
                                <ComponentDisplay
                                    title={activeComponent.title}
                                    onClose={() => setActiveComponent(null)}
                                >
                                    {activeComponent.node}
                                </ComponentDisplay>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
