'use client';

import { useState, useEffect, useRef } from 'react';
import { ElementType, elementThemes, periodicElements } from '@/lib/elements';
import styles from './Hero.module.css';
import { useView } from '@/context/ViewContext';

export default function Hero() {
    const { setChatOpen } = useView();
    const [activeElement, setActiveElement] = useState<ElementType>('electric');
    const [effectParticles, setEffectParticles] = useState<{ id: number; x: number; y: number; size: number }[]>([]);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const theme = elementThemes[activeElement];

    // Typing effect state
    const [displayedTitle, setDisplayedTitle] = useState('');
    const [displayedSubtitle, setDisplayedSubtitle] = useState('');
    const [showCursor, setShowCursor] = useState(true);
    const [typingComplete, setTypingComplete] = useState(false);
    const titleText = 'AETHERIUM';
    const subtitleText = 'Enter the sanctuary of molecular magic. Where science transcends reality and chemistry becomes art.';

    // Typing effect
    useEffect(() => {
        let titleIndex = 0;
        let subtitleIndex = 0;
        let titleComplete = false;

        const typeTitle = () => {
            if (titleIndex <= titleText.length) {
                setDisplayedTitle(titleText.slice(0, titleIndex));
                titleIndex++;
                setTimeout(typeTitle, 100 + Math.random() * 50);
            } else {
                titleComplete = true;
                typeSubtitle();
            }
        };

        const typeSubtitle = () => {
            if (subtitleIndex <= subtitleText.length) {
                setDisplayedSubtitle(subtitleText.slice(0, subtitleIndex));
                subtitleIndex++;
                setTimeout(typeSubtitle, 20 + Math.random() * 15);
            } else {
                setTypingComplete(true);
            }
        };

        // Start typing after small delay
        const startDelay = setTimeout(() => {
            typeTitle();
        }, 800);

        // Cursor blinking
        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 530);

        return () => {
            clearTimeout(startDelay);
            clearInterval(cursorInterval);
        };
    }, []);

    const floatingElements = periodicElements.slice(0, 8);

    // Generate element-specific effect particles on element change
    const handleElementChange = (element: ElementType) => {
        setIsTransitioning(true);
        setActiveElement(element);

        // Generate burst of particles
        const particles = [];
        for (let i = 0; i < 40; i++) {
            particles.push({
                id: i,
                x: 50 + (Math.random() - 0.5) * 30,
                y: 50 + (Math.random() - 0.5) * 30,
                size: 5 + Math.random() * 15,
            });
        }
        setEffectParticles(particles);

        setTimeout(() => {
            setIsTransitioning(false);
            setEffectParticles([]);
        }, 1500);
    };

    // Continuous element-specific ambient effects
    const [ambientParticles, setAmbientParticles] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

    useEffect(() => {
        const particles = [];
        for (let i = 0; i < 20; i++) {
            particles.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                delay: Math.random() * 5,
            });
        }
        setAmbientParticles(particles);
    }, [activeElement]);

    return (
        <section
            className={`section ${styles.hero}`}
            data-element={activeElement}
            style={{
                background: theme.backgroundGradient,
            }}
        >
            {/* Element-specific effects layer */}
            <div className={`${styles.elementEffects} ${styles[activeElement]}`}>
                {/* Fire flames */}
                {activeElement === 'fire' && (
                    <div className={styles.fireContainer}>
                        {[...Array(12)].map((_, i) => (
                            <div
                                key={i}
                                className={styles.flame}
                                style={{
                                    left: `${5 + i * 8}%`,
                                    animationDelay: `${i * 0.1}s`,
                                    height: `${100 + Math.random() * 150}px`,
                                }}
                            />
                        ))}
                        <div className={styles.fireGlow} />
                    </div>
                )}

                {/* Water droplets and waves */}
                {activeElement === 'water' && (
                    <div className={styles.waterContainer}>
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className={styles.droplet}
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 3}s`,
                                    animationDuration: `${2 + Math.random() * 2}s`,
                                }}
                            />
                        ))}
                        <div className={styles.waterWave} />
                        <div className={styles.waterWave} style={{ animationDelay: '-2s' }} />
                    </div>
                )}

                {/* Earth leaves and particles */}
                {activeElement === 'earth' && (
                    <div className={styles.earthContainer}>
                        {[...Array(15)].map((_, i) => (
                            <div
                                key={i}
                                className={styles.leaf}
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 5}s`,
                                    fontSize: `${16 + Math.random() * 16}px`,
                                }}
                            >
                                🍃
                            </div>
                        ))}
                        <div className={styles.earthGlow} />
                    </div>
                )}

                {/* Electric lightning */}
                {activeElement === 'electric' && (
                    <div className={styles.electricContainer}>
                        {[...Array(8)].map((_, i) => (
                            <div
                                key={i}
                                className={styles.lightning}
                                style={{
                                    left: `${10 + i * 12}%`,
                                    animationDelay: `${Math.random() * 3}s`,
                                }}
                            />
                        ))}
                        <div className={styles.electricArc} />
                    </div>
                )}
            </div>

            {/* Transition burst effect */}
            {isTransitioning && (
                <div className={styles.transitionBurst}>
                    {effectParticles.map((p) => (
                        <div
                            key={p.id}
                            className={styles.burstParticle}
                            style={{
                                left: `${p.x}%`,
                                top: `${p.y}%`,
                                width: `${p.size}px`,
                                height: `${p.size}px`,
                                background: theme.primaryColor,
                                boxShadow: `0 0 ${p.size * 2}px ${theme.glowColor}`,
                            }}
                        />
                    ))}
                </div>
            )}

            {/* Dynamic background particles */}
            <div className={styles.particleField}>
                {ambientParticles.map((p) => (
                    <div
                        key={p.id}
                        className={styles.bgParticle}
                        style={{
                            left: `${p.x}%`,
                            top: `${p.y}%`,
                            width: `${4 + Math.random() * 8}px`,
                            height: `${4 + Math.random() * 8}px`,
                            background: theme.particleColors[p.id % theme.particleColors.length],
                            animationDelay: `${p.delay}s`,
                            animationDuration: `${3 + Math.random() * 4}s`,
                        }}
                    />
                ))}
            </div>

            {/* Floating periodic elements */}
            <div className={styles.floatingElements}>
                {floatingElements.map((element, index) => (
                    <div
                        key={element.symbol}
                        className={styles.floatingElement}
                        style={{
                            left: `${10 + (index % 4) * 25}%`,
                            top: `${20 + Math.floor(index / 4) * 40}%`,
                            animationDelay: `${index * 0.5}s`,
                            borderColor: element.color,
                            boxShadow: `0 0 30px ${element.color}40, inset 0 0 20px ${element.color}20`,
                        }}
                    >
                        <span className={styles.atomicNumber}>{element.atomicNumber}</span>
                        <span className={styles.symbol} style={{ color: element.color }}>{element.symbol}</span>
                        <span className={styles.elementName}>{element.name}</span>
                    </div>
                ))}
            </div>

            {/* Main content */}
            <div className={styles.content}>
                <div className={styles.badge}>
                    <span className={styles.badgeGlow} style={{ background: theme.primaryColor }} />
                    ⚗️ Digital Alchemy Laboratory
                </div>

                <h1 className={styles.title}>
                    THE <span className={`glow-text ${styles.typingText}`} style={{ color: theme.primaryColor }}>
                        {displayedTitle}
                        <span className={`${styles.cursor} ${showCursor && !typingComplete ? styles.visible : ''}`}>|</span>
                    </span>
                </h1>

                <p className={styles.subtitle}>
                    {displayedSubtitle}
                    {!typingComplete && displayedTitle.length === titleText.length && (
                        <span className={`${styles.cursor} ${showCursor ? styles.visible : ''}`}>|</span>
                    )}
                </p>

                {/* Element selector */}
                <div className={styles.elementSelector}>
                    {(Object.keys(elementThemes) as ElementType[]).map((element) => (
                        <button
                            key={element}
                            className={`${styles.elementBtn} ${activeElement === element ? styles.active : ''}`}
                            onClick={() => handleElementChange(element)}
                            style={{
                                '--btn-color': elementThemes[element].primaryColor,
                                '--btn-glow': elementThemes[element].glowColor,
                            } as React.CSSProperties}
                        >
                            <span className={styles.elementIcon}>{elementThemes[element].icon}</span>
                            <span className={styles.elementLabel}>{elementThemes[element].name}</span>
                        </button>
                    ))}
                </div>

                <div
                    className={styles.heroBirdContainer}
                    onClick={() => setChatOpen(true)}
                >
                    <span className={styles.heroBirdIcon}>🐦‍🔥</span>
                    <p className={styles.birdLabel}>Start Your Journey</p>
                </div>
            </div>

            {/* Bioluminescent fog effect */}
            <div
                className={styles.bioFog}
                style={{
                    background: `radial-gradient(ellipse at 50% 100%, ${theme.glowColor} 0%, transparent 60%)`
                }}
            />

            {/* Scroll indicator */}
            <div className={styles.scrollIndicator}>
                <div className={styles.scrollMouse}>
                    <div className={styles.scrollWheel} style={{ background: theme.primaryColor }} />
                </div>
                <span>Scroll to explore</span>
            </div>
        </section>
    );
}
