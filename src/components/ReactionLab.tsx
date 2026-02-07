'use client';

import { useState, useRef } from 'react';
import { reactions } from '@/lib/elements';
import styles from './ReactionLab.module.css';

export default function ReactionLab() {
    const [activeReaction, setActiveReaction] = useState(0);
    const [isReacting, setIsReacting] = useState(false);
    const [explosionParticles, setExplosionParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);
    const particleIdRef = useRef(0);

    const handleMix = () => {
        setIsReacting(true);

        // Generate explosion particles after reaction starts
        setTimeout(() => {
            const particles = [];
            for (let i = 0; i < 30; i++) {
                particleIdRef.current += 1;
                particles.push({
                    id: particleIdRef.current,
                    x: 45 + Math.random() * 10,
                    y: 30 + Math.random() * 10,
                    size: 5 + Math.random() * 15,
                    delay: Math.random() * 0.5,
                });
            }
            setExplosionParticles(particles);
        }, 1000);

        setTimeout(() => {
            setIsReacting(false);
            setExplosionParticles([]);
        }, 4000);
    };

    const reaction = reactions[activeReaction];

    return (
        <section className={`section ${styles.lab} ${isReacting ? styles.labActive : ''}`}>
            <h2 className="section-title">Interactive Reaction Lab</h2>
            <p className="section-subtitle">
                Mix chemicals and witness magical molecular transformations
            </p>

            <div className={styles.labContainer}>
                {/* Apparatus area - contains all lab equipment */}
                <div className={styles.apparatusArea}>
                    {/* 3D Background explosion effect */}
                    {isReacting && (
                        <div className={styles.explosionLayer}>
                            {explosionParticles.map((p) => (
                                <div
                                    key={p.id}
                                    className={styles.explosionParticle}
                                    style={{
                                        left: `${p.x}%`,
                                        top: `${p.y}%`,
                                        width: `${p.size}px`,
                                        height: `${p.size}px`,
                                        background: reaction.vaporColor,
                                        animationDelay: `${p.delay}s`,
                                    }}
                                />
                            ))}
                            <div className={styles.shockwave} style={{ borderColor: reaction.color }} />
                            <div className={styles.glowBurst} style={{ background: reaction.vaporColor }} />
                        </div>
                    )}

                    {/* 3D Lab bench */}
                    <div className={styles.labBench}>
                        <div className={styles.benchSurface} />
                        <div className={styles.benchFront} />
                    </div>

                    {/* Test tubes - Left */}
                    <div className={`${styles.tubeWrapper} ${styles.tubeLeft}`}>
                        <div
                            className={`${styles.testTube} ${isReacting ? styles.pouring : ''}`}
                            style={{
                                '--tube-color': reaction.color,
                                '--pour-delay': '0s',
                                '--pour-angle': '50deg',
                            } as React.CSSProperties}
                        >
                            <div className={styles.liquid} style={{ background: reaction.color }}>
                                {[...Array(4)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={styles.bubble}
                                        style={{
                                            left: `${20 + Math.random() * 60}%`,
                                            animationDelay: `${Math.random() * 2}s`,
                                            width: `${3 + Math.random() * 5}px`,
                                            height: `${3 + Math.random() * 5}px`,
                                        }}
                                    />
                                ))}
                            </div>
                            <div className={styles.tubeReflection} />
                            {isReacting && (
                                <div className={styles.pourStream} style={{ background: reaction.color }} />
                            )}
                        </div>
                        <span className={styles.tubeLabel} style={{ color: reaction.color }}>
                            {reaction.reactants[0]}
                        </span>
                    </div>

                    {/* Test tubes - Right */}
                    <div className={`${styles.tubeWrapper} ${styles.tubeRight}`}>
                        <div
                            className={`${styles.testTube} ${isReacting ? styles.pouring : ''}`}
                            style={{
                                '--tube-color': reaction.color,
                                '--pour-delay': '0.3s',
                                '--pour-angle': '-50deg',
                            } as React.CSSProperties}
                        >
                            <div className={styles.liquid} style={{ background: reaction.color }}>
                                {[...Array(4)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={styles.bubble}
                                        style={{
                                            left: `${20 + Math.random() * 60}%`,
                                            animationDelay: `${Math.random() * 2}s`,
                                            width: `${3 + Math.random() * 5}px`,
                                            height: `${3 + Math.random() * 5}px`,
                                        }}
                                    />
                                ))}
                            </div>
                            <div className={styles.tubeReflection} />
                            {isReacting && (
                                <div className={styles.pourStream} style={{ background: reaction.color }} />
                            )}
                        </div>
                        <span className={styles.tubeLabel} style={{ color: reaction.color }}>
                            {reaction.reactants[1] || reaction.reactants[0]}
                        </span>
                    </div>

                    {/* Central mixing beaker */}
                    <div className={styles.beakerWrapper}>
                        <div className={`${styles.beaker} ${isReacting ? styles.active : ''}`}>
                            <div
                                className={styles.beakerLiquid}
                                style={{
                                    background: isReacting
                                        ? `linear-gradient(180deg, ${reaction.color} 0%, ${reaction.vaporColor} 100%)`
                                        : 'transparent'
                                }}
                            />

                            {/* Vapor effect */}
                            {isReacting && (
                                <div className={styles.vaporContainer}>
                                    {[...Array(12)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={styles.vapor}
                                            style={{
                                                left: `${10 + Math.random() * 80}%`,
                                                animationDelay: `${Math.random() * 2}s`,
                                                background: reaction.vaporColor,
                                                animationDuration: `${2 + Math.random() * 1.5}s`,
                                            }}
                                        />
                                    ))}
                                </div>
                            )}

                            {/* Reaction glow */}
                            {isReacting && (
                                <div className={styles.reactionGlow} style={{ background: reaction.color }} />
                            )}

                            <div className={styles.beakerReflection} />
                        </div>
                        <span className={styles.productLabel}>
                            {isReacting ? reaction.product : '?'}
                        </span>
                    </div>

                    {/* Burner */}
                    <div className={styles.burner}>
                        <div className={`${styles.flame} ${isReacting ? styles.flameActive : ''}`}>
                            <div className={styles.flameInner} />
                            <div className={styles.flameOuter} />
                        </div>
                        <div className={styles.burnerBase} />
                    </div>
                </div>

                {/* Controls - outside apparatus area */}
                <div className={styles.controls}>
                    <div className={styles.reactionSelector}>
                        {reactions.map((r, index) => (
                            <button
                                key={index}
                                className={`${styles.reactionBtn} ${activeReaction === index ? styles.active : ''}`}
                                onClick={() => setActiveReaction(index)}
                                style={{ '--color': r.color } as React.CSSProperties}
                            >
                                {r.name}
                            </button>
                        ))}
                    </div>

                    <button
                        className={`glow-btn ${styles.mixBtn}`}
                        onClick={handleMix}
                        disabled={isReacting}
                    >
                        {isReacting ? '⚗️ Reacting...' : '🧪 Mix Chemicals'}
                    </button>
                </div>
            </div>
        </section>
    );
}
