'use client';

import { useState, useEffect, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import styles from './ComponentDisplay.module.css';
import { useView } from '@/context/ViewContext';

interface ComponentDisplayProps {
    children: ReactNode;
    title?: string;
    onClose?: () => void;
}

export default function ComponentDisplay({ children, title = 'Interactive Laboratory', onClose }: ComponentDisplayProps) {
    const { isComponentFullscreen, setIsComponentFullscreen, setChatOpen } = useView();
    const [isMinimized, setIsMinimized] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleFullscreenToggle = () => {
        const newFullscreenState = !isComponentFullscreen;
        setIsComponentFullscreen(newFullscreenState);

        if (newFullscreenState) {
            // Enter Fullscreen: Close Chat
            setChatOpen(false);
            setIsMinimized(false);
        }
    };

    if (!children) return null;

    const content = (
        <div className={`${styles.componentWrapper} ${isComponentFullscreen ? styles.fullscreen : ''} ${isMinimized ? styles.minimized : ''}`}>
            {/* Header / Controls */}
            <div className={styles.header}>
                <div className={styles.titleArea}>
                    <span className={styles.icon}>✨</span>
                    <span className={styles.title}>{title}</span>
                </div>
                <div className={styles.controls}>
                    <button
                        className={styles.controlBtn}
                        onClick={handleFullscreenToggle}
                        title={isComponentFullscreen ? "Minimize View" : "Maximize View"}
                    >
                        {isComponentFullscreen ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                            </svg>
                        )}
                    </button>

                    {onClose && (
                        <button
                            className={styles.closeBtn}
                            onClick={onClose}
                            title="Close View"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {/* Content Area */}
            <div className={styles.content}>
                {children}
            </div>
        </div>
    );

    // Use Portal for true fullscreen to break out of layout constraints
    if (isComponentFullscreen && mounted) {
        return createPortal(content, document.body);
    }

    return content;
}
