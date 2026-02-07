'use client';

import { useState, ReactNode } from 'react';
import styles from './ComponentDisplay.module.css';

interface ComponentDisplayProps {
    children: ReactNode;
    title?: string;
    onClose?: () => void;
}

export default function ComponentDisplay({ children, title = 'Interactive Component', onClose }: ComponentDisplayProps) {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);

    if (!children) return null;

    return (
        <div className={`${styles.componentWrapper} ${isFullscreen ? styles.fullscreen : ''} ${isMinimized ? styles.minimized : ''}`}>
            {/* Header / Controls */}
            <div className={styles.header} onClick={() => isMinimized && setIsMinimized(false)}>
                <div className={styles.titleArea}>
                    <span className={styles.icon}>✨</span>
                    <span className={styles.title}>{title}</span>
                </div>
                <div className={styles.controls}>
                    <button
                        className={styles.controlBtn}
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsMinimized(!isMinimized);
                        }}
                        title={isMinimized ? "Expand" : "Minimize"}
                    >
                        {isMinimized ? '🔼' : '🔽'}
                    </button>

                    <button
                        className={styles.controlBtn}
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsFullscreen(!isFullscreen);
                            setIsMinimized(false);
                        }}
                        title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                    >
                        {isFullscreen ? '↙️' : '↗️'}
                    </button>

                    {onClose && (
                        <button
                            className={styles.controlBtn}
                            onClick={(e) => {
                                e.stopPropagation();
                                onClose();
                            }}
                            title="Close"
                        >
                            ✕
                        </button>
                    )}
                </div>
            </div>

            {/* Content Area */}
            {!isMinimized && (
                <div className={styles.content}>
                    {children}
                </div>
            )}
        </div>
    );
}
