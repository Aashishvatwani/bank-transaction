'use client';

import { useState, useEffect } from 'react';
import styles from './LoadingScreen.module.css';

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [statusText, setStatusText] = useState('Initializing');

    useEffect(() => {
        const statusMessages = [
            'Initializing',
            'Loading elements',
            'Balancing equations',
            'Synthesizing compounds',
            'Calibrating instruments',
            'Ready'
        ];

        let currentProgress = 0;
        const interval = setInterval(() => {
            currentProgress += Math.random() * 15 + 5;
            if (currentProgress >= 100) {
                currentProgress = 100;
                setProgress(100);
                setStatusText('Ready');

                setTimeout(() => {
                    setIsLoading(false);
                }, 500);

                clearInterval(interval);
            } else {
                setProgress(currentProgress);
                const statusIndex = Math.min(
                    Math.floor((currentProgress / 100) * (statusMessages.length - 1)),
                    statusMessages.length - 2
                );
                setStatusText(statusMessages[statusIndex]);
            }
        }, 200);

        return () => clearInterval(interval);
    }, []);

    if (!isLoading) return null;

    return (
        <div className={styles.loadingScreen}>
            {/* Background particles */}
            <div className={styles.particles}>
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className={styles.particle}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            animationDuration: `${3 + Math.random() * 2}s`,
                        }}
                    />
                ))}
            </div>

            {/* Main loader container */}
            <div className={styles.loaderContainer}>
                {/* Bubbling beaker */}
                <div className={styles.beaker}>
                    <div className={styles.beakerBody}>
                        <div className={styles.liquid}>
                            {/* Bubbles */}
                            {[...Array(8)].map((_, i) => (
                                <div
                                    key={i}
                                    className={styles.bubble}
                                    style={{
                                        left: `${15 + Math.random() * 70}%`,
                                        animationDelay: `${Math.random() * 2}s`,
                                        animationDuration: `${1 + Math.random() * 1.5}s`,
                                        width: `${6 + Math.random() * 10}px`,
                                        height: `${6 + Math.random() * 10}px`,
                                    }}
                                />
                            ))}
                        </div>
                        <div className={styles.beakerGlow} />
                    </div>
                    <div className={styles.beakerNeck} />

                    {/* Vapor rising */}
                    <div className={styles.vaporContainer}>
                        {[...Array(6)].map((_, i) => (
                            <div
                                key={i}
                                className={styles.vapor}
                                style={{
                                    left: `${20 + Math.random() * 60}%`,
                                    animationDelay: `${Math.random() * 2}s`,
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Atom spinner */}
                <div className={styles.atomLoader}>
                    <div className={styles.nucleus} />
                    <div className={styles.orbit} style={{ animationDuration: '1.5s' }}>
                        <div className={styles.electron} />
                    </div>
                    <div className={styles.orbit} style={{ animationDuration: '2s', transform: 'rotateX(60deg) rotateY(20deg)' }}>
                        <div className={styles.electron} />
                    </div>
                    <div className={styles.orbit} style={{ animationDuration: '2.5s', transform: 'rotateX(-20deg) rotateY(45deg)' }}>
                        <div className={styles.electron} />
                    </div>
                </div>

                {/* Text with dots animation */}
                <div className={styles.textContainer}>
                    <span className={styles.synthesizing}>
                        {statusText}
                        <span className={styles.dots}>
                            <span>.</span><span>.</span><span>.</span>
                        </span>
                    </span>
                </div>

                {/* Progress bar */}
                <div className={styles.progressBar}>
                    <div
                        className={styles.progressFill}
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <span className={styles.progressText}>{Math.round(progress)}%</span>
            </div>
        </div>
    );
}
