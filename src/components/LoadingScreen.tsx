'use client';

import { useState, useEffect, useMemo } from 'react';
import styles from './LoadingScreen.module.css';

// Pre-generate particle positions to avoid hydration mismatch
function generateParticlePositions(count: number) {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        left: (i * 17 + 5) % 100,  // Deterministic spread
        top: (i * 23 + 10) % 100,
        delay: (i * 0.15) % 3,
        duration: 3 + (i * 0.1) % 2,
    }));
}

function generateBubblePositions(count: number) {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        left: 15 + (i * 9) % 70,
        delay: (i * 0.25) % 2,
        duration: 1 + (i * 0.2) % 1.5,
        size: 6 + (i * 1.3) % 10,
    }));
}

function generateVaporPositions(count: number) {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        left: 20 + (i * 10) % 60,
        delay: (i * 0.33) % 2,
    }));
}

// Static positions - same on server and client
const PARTICLE_POSITIONS = generateParticlePositions(20);
const BUBBLE_POSITIONS = generateBubblePositions(8);
const VAPOR_POSITIONS = generateVaporPositions(6);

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
            currentProgress += 10 + Math.random() * 10; // Random only in useEffect (client-side)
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
            {/* Background particles - using static positions */}
            <div className={styles.particles}>
                {PARTICLE_POSITIONS.map((p) => (
                    <div
                        key={p.id}
                        className={styles.particle}
                        style={{
                            left: `${p.left}%`,
                            top: `${p.top}%`,
                            animationDelay: `${p.delay}s`,
                            animationDuration: `${p.duration}s`,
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
                            {/* Bubbles - using static positions */}
                            {BUBBLE_POSITIONS.map((b) => (
                                <div
                                    key={b.id}
                                    className={styles.bubble}
                                    style={{
                                        left: `${b.left}%`,
                                        animationDelay: `${b.delay}s`,
                                        animationDuration: `${b.duration}s`,
                                        width: `${b.size}px`,
                                        height: `${b.size}px`,
                                    }}
                                />
                            ))}
                        </div>
                        <div className={styles.beakerGlow} />
                    </div>
                    <div className={styles.beakerNeck} />

                    {/* Vapor rising - using static positions */}
                    <div className={styles.vaporContainer}>
                        {VAPOR_POSITIONS.map((v) => (
                            <div
                                key={v.id}
                                className={styles.vapor}
                                style={{
                                    left: `${v.left}%`,
                                    animationDelay: `${v.delay}s`,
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

