'use client';

import { useState } from 'react';
import { periodicElements, Element } from '@/lib/elements';
import styles from './PeriodicGallery.module.css';

export default function PeriodicGallery({ mode = 'explore', targetElementId }: { mode?: 'explore' | 'game', targetElementId?: number }) {
    const [gameMode, setGameMode] = useState<'explore' | 'game'>(mode);
    const [selectedElement, setSelectedElement] = useState<Element | null>(null);
    const [target, setTarget] = useState<Element | null>(
        targetElementId ? periodicElements.find(e => e.atomicNumber === targetElementId) || null : null
    );
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

    // Start a new round
    const startRound = () => {
        const randomElement = periodicElements[Math.floor(Math.random() * periodicElements.length)];
        setTarget(randomElement);
        setFeedback(null);
        setGameMode('game');
    };

    const handleElementClick = (element: Element) => {
        if (gameMode === 'explore') {
            setSelectedElement(element);
            return;
        }

        if (!target) return;

        if (element.atomicNumber === target.atomicNumber) {
            // Correct!
            setScore(s => s + 100 + (streak * 10));
            setStreak(s => s + 1);
            setFeedback('correct');
            //confetti?
            setTimeout(() => {
                startRound();
            }, 1500);
        } else {
            // Wrong
            setStreak(0);
            setFeedback('wrong');
            setTimeout(() => setFeedback(null), 1000);
        }
    };

    return (
        <section className={`section ${styles.gallery}`}>
            <h2 className="section-title">
                {gameMode === 'game' ? '🕵️‍♂️ Element Hunt' : 'Periodic Elements Gallery'}
            </h2>
            <p className="section-subtitle">
                {gameMode === 'game'
                    ? `Find: ${target?.name} (${target?.category})`
                    : 'Explore atomic structures in holographic glass containers'}
            </p>

            {gameMode === 'game' && (
                <div className={styles.gameStats}>
                    <div className={styles.scoreBoard}>
                        <span>Score: {score}</span>
                        <span>Streak: 🔥 {streak}</span>
                    </div>
                    {feedback === 'correct' && <div className={styles.feedbackSuccess}>🎉 Correct! +{100 + (streak * 10)}</div>}
                    {feedback === 'wrong' && <div className={styles.feedbackError}>❌ Try Again!</div>}
                </div>
            )}

            {gameMode === 'explore' && (
                <button className={styles.playBtn} onClick={startRound}>Make it a Game! 🎮</button>
            )}

            <div className={styles.container}>
                {/* Element grid */}
                <div className={styles.elementGrid}>
                    {periodicElements.map((element) => (
                        <div
                            key={element.symbol}
                            className={`${styles.elementCube} ${selectedElement?.symbol === element.symbol ? styles.selected : ''} ${gameMode === 'game' && feedback === 'wrong' && selectedElement?.symbol === element.symbol ? styles.shake : ''}`}
                            onClick={() => handleElementClick(element)}
                            style={{ '--element-color': element.color } as React.CSSProperties}
                        >
                            {/* Glass cube effect */}
                            <div className={styles.cubeInner}>
                                <div className={styles.cubeTop} />
                                <div className={styles.cubeFront}>
                                    <span className={styles.atomicNum}>{element.atomicNumber}</span>
                                    <span className={styles.symbol}>{element.symbol}</span>
                                    <span className={styles.name}>{element.name}</span>

                                    {/* Atomic structure visualization */}
                                    <div className={styles.atomicStructure}>
                                        <div className={styles.nucleus} />
                                        <div className={styles.orbit}>
                                            <div className={styles.electron} />
                                        </div>
                                        <div className={styles.orbit} style={{ width: '50px', height: '50px', animationDuration: '3s' }}>
                                            <div className={styles.electron} />
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.cubeRight} />
                            </div>

                            {/* Glow effect */}
                            <div className={styles.cubeGlow} />
                        </div>
                    ))}
                </div>

                {/* Element detail panel */}
                {selectedElement && (
                    <div className={styles.detailPanel}>
                        <button className={styles.closeBtn} onClick={() => setSelectedElement(null)}>×</button>
                        <div
                            className={styles.detailHeader}
                            style={{ '--element-color': selectedElement.color } as React.CSSProperties}
                        >
                            <span className={styles.detailNumber}>{selectedElement.atomicNumber}</span>
                            <span className={styles.detailSymbol}>{selectedElement.symbol}</span>
                        </div>
                        <h3 className={styles.detailName}>{selectedElement.name}</h3>
                        <div className={styles.detailInfo}>
                            <div className={styles.infoRow}>
                                <span>Category</span>
                                <span>{selectedElement.category}</span>
                            </div>
                            <div className={styles.infoRow}>
                                <span>Atomic Number</span>
                                <span>{selectedElement.atomicNumber}</span>
                            </div>
                        </div>

                        {/* Animated atomic model */}
                        <div className={styles.atomModel}>
                            <div className={styles.modelNucleus} style={{ background: selectedElement.color }} />
                            {[...Array(3)].map((_, i) => (
                                <div
                                    key={i}
                                    className={styles.modelOrbit}
                                    style={{
                                        width: `${60 + i * 30}px`,
                                        height: `${60 + i * 30}px`,
                                        animationDuration: `${2 + i}s`,
                                        borderColor: `${selectedElement.color}40`,
                                    }}
                                >
                                    <div className={styles.modelElectron} style={{ background: selectedElement.color }} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
