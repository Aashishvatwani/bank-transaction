'use client';

import { useEffect, useState } from 'react';
import styles from './BiochemistryLab.module.css';

interface DNABase {
    id: number;
    type: 'A' | 'T' | 'G' | 'C';
    color: string;
}

export default function BiochemistryLab() {
    const [dnaSequence] = useState<DNABase[]>([
        { id: 1, type: 'A', color: '#ff6b6b' },
        { id: 2, type: 'T', color: '#4ecdc4' },
        { id: 3, type: 'G', color: '#ffe66d' },
        { id: 4, type: 'C', color: '#95e1d3' },
        { id: 5, type: 'A', color: '#ff6b6b' },
        { id: 6, type: 'G', color: '#ffe66d' },
        { id: 7, type: 'C', color: '#95e1d3' },
        { id: 8, type: 'T', color: '#4ecdc4' },
    ]);

    const [cells, setCells] = useState<{ id: number; x: number; y: number; size: number; delay: number }[]>([]);
    const [proteinFolded, setProteinFolded] = useState(false);

    useEffect(() => {
        const generated = [];
        for (let i = 0; i < 8; i++) {
            generated.push({
                id: i,
                x: 10 + Math.random() * 80,
                y: 10 + Math.random() * 80,
                size: 60 + Math.random() * 80,
                delay: Math.random() * 5,
            });
        }
        setCells(generated);
    }, []);

    // Auto-fold protein with animation cycle
    useEffect(() => {
        const interval = setInterval(() => {
            setProteinFolded(prev => !prev);
        }, 6000);
        return () => clearInterval(interval);
    }, []);

    // Amino acid colors for realistic protein
    const aminoColors = [
        '#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3',
        '#dda0dd', '#87ceeb', '#ffa07a', '#98fb98',
        '#deb887', '#f0e68c', '#e6e6fa', '#ffd700',
        '#ff69b4', '#00ced1', '#9370db', '#20b2aa'
    ];

    return (
        <section className={`section ${styles.bioLab}`}>
            <h2 className="section-title">Biochemistry Live Lab</h2>
            <p className="section-subtitle">
                Witness the dance of life at the molecular level
            </p>

            <div className={styles.labContainer}>
                {/* DNA Helix */}
                <div className={styles.dnaContainer}>
                    <div className={styles.dnaHelix}>
                        {dnaSequence.map((base, index) => (
                            <div
                                key={base.id}
                                className={styles.basePair}
                                style={{
                                    '--index': index,
                                    '--color': base.color,
                                } as React.CSSProperties}
                            >
                                <div className={styles.baseLeft}>
                                    <span className={styles.baseLabel}>{base.type}</span>
                                </div>
                                <div className={styles.connector} />
                                <div className={styles.baseRight}>
                                    <span className={styles.baseLabel}>
                                        {base.type === 'A' ? 'T' : base.type === 'T' ? 'A' : base.type === 'G' ? 'C' : 'G'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className={styles.label}>DNA Double Helix</p>
                </div>

                {/* Floating Cells */}
                <div className={styles.cellsContainer}>
                    {cells.map((cell) => (
                        <div
                            key={cell.id}
                            className={styles.cell}
                            style={{
                                left: `${cell.x}%`,
                                top: `${cell.y}%`,
                                width: `${cell.size}px`,
                                height: `${cell.size}px`,
                                animationDelay: `${cell.delay}s`,
                            }}
                        >
                            <div className={styles.cellMembrane} />
                            <div className={styles.nucleus} />
                            <div className={styles.organelles}>
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={styles.organelle}
                                        style={{
                                            left: `${20 + Math.random() * 60}%`,
                                            top: `${20 + Math.random() * 60}%`,
                                            animationDelay: `${Math.random() * 2}s`,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                    <p className={styles.label}>Living Cells</p>
                </div>

                {/* Protein Folding - Enhanced */}
                <div className={styles.proteinContainer}>
                    <div className={`${styles.proteinChain} ${proteinFolded ? styles.folded : ''}`}>
                        {/* Alpha helix backbone */}
                        <div className={styles.helixBackbone}>
                            {[...Array(24)].map((_, i) => (
                                <div
                                    key={i}
                                    className={styles.helixSegment}
                                    style={{
                                        '--segment-index': i,
                                        '--segment-color': aminoColors[i % aminoColors.length],
                                    } as React.CSSProperties}
                                />
                            ))}
                        </div>

                        {/* Amino acids */}
                        {[...Array(16)].map((_, i) => (
                            <div
                                key={i}
                                className={styles.aminoAcid}
                                style={{
                                    '--delay': `${i * 0.15}s`,
                                    '--amino-index': i,
                                    '--amino-color': aminoColors[i % aminoColors.length],
                                } as React.CSSProperties}
                            >
                                <div className={styles.aminoCore} />
                                <div className={styles.aminoBond} />
                            </div>
                        ))}

                        {/* Hydrogen bonds (folding connections) */}
                        {proteinFolded && (
                            <div className={styles.hydrogenBonds}>
                                {[...Array(6)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={styles.hBond}
                                        style={{
                                            '--bond-index': i,
                                        } as React.CSSProperties}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                    <p className={styles.label}>
                        {proteinFolded ? 'Protein Folded (3D Structure)' : 'Protein Folding...'}
                    </p>
                </div>
            </div>
        </section>
    );
}
