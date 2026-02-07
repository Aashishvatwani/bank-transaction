'use client';

import { useState, useRef } from 'react';
import styles from './MoleculeBuilder.module.css';

interface Atom {
    id: number;
    symbol: string;
    color: string;
    x: number;
    y: number;
    bonds: number[];
}

const ATOM_PALETTE = [
    { symbol: 'H', color: '#ffffff', name: 'Hydrogen', maxBonds: 1 },
    { symbol: 'C', color: '#333333', name: 'Carbon', maxBonds: 4 },
    { symbol: 'O', color: '#ff4444', name: 'Oxygen', maxBonds: 2 },
    { symbol: 'N', color: '#3344ff', name: 'Nitrogen', maxBonds: 3 },
    { symbol: 'S', color: '#ffff00', name: 'Sulfur', maxBonds: 2 },
    { symbol: 'Cl', color: '#00ff00', name: 'Chlorine', maxBonds: 1 },
];

const PRESETS = [
    {
        name: 'Water (H₂O)', atoms: [
            { symbol: 'O', x: 50, y: 50 },
            { symbol: 'H', x: 25, y: 35 },
            { symbol: 'H', x: 75, y: 35 },
        ], bonds: [[0, 1], [0, 2]]
    },
    {
        name: 'Methane (CH₄)', atoms: [
            { symbol: 'C', x: 50, y: 50 },
            { symbol: 'H', x: 50, y: 20 },
            { symbol: 'H', x: 50, y: 80 },
            { symbol: 'H', x: 20, y: 50 },
            { symbol: 'H', x: 80, y: 50 },
        ], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]]
    },
    {
        name: 'Carbon Dioxide (CO₂)', atoms: [
            { symbol: 'C', x: 50, y: 50 },
            { symbol: 'O', x: 20, y: 50 },
            { symbol: 'O', x: 80, y: 50 },
        ], bonds: [[0, 1], [0, 2]]
    },
    {
        name: 'Ammonia (NH₃)', atoms: [
            { symbol: 'N', x: 50, y: 50 },
            { symbol: 'H', x: 25, y: 70 },
            { symbol: 'H', x: 75, y: 70 },
            { symbol: 'H', x: 50, y: 25 },
        ], bonds: [[0, 1], [0, 2], [0, 3]]
    },
];

export default function MoleculeBuilder() {
    const [atoms, setAtoms] = useState<Atom[]>([]);
    const [bonds, setBonds] = useState<[number, number][]>([]);
    const [selectedAtom, setSelectedAtom] = useState<number | null>(null);
    const [draggingAtom, setDraggingAtom] = useState<number | null>(null);
    const canvasRef = useRef<HTMLDivElement>(null);
    const atomIdRef = useRef(0);

    const addAtom = (symbol: string, color: string) => {
        const id = atomIdRef.current++;
        const newAtom: Atom = {
            id,
            symbol,
            color,
            x: 30 + Math.random() * 40,
            y: 30 + Math.random() * 40,
            bonds: [],
        };
        setAtoms([...atoms, newAtom]);
    };

    const handleAtomClick = (atomId: number) => {
        if (selectedAtom === null) {
            setSelectedAtom(atomId);
        } else if (selectedAtom !== atomId) {
            // Create bond
            const bondExists = bonds.some(
                ([a, b]) => (a === selectedAtom && b === atomId) || (a === atomId && b === selectedAtom)
            );
            if (!bondExists) {
                setBonds([...bonds, [selectedAtom, atomId]]);
            }
            setSelectedAtom(null);
        } else {
            setSelectedAtom(null);
        }
    };

    const handleMouseDown = (atomId: number, e: React.MouseEvent) => {
        e.preventDefault();
        setDraggingAtom(atomId);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (draggingAtom === null || !canvasRef.current) return;

        const rect = canvasRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        setAtoms(atoms.map(atom =>
            atom.id === draggingAtom
                ? { ...atom, x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) }
                : atom
        ));
    };

    const handleMouseUp = () => {
        setDraggingAtom(null);
    };

    const loadPreset = (preset: typeof PRESETS[0]) => {
        atomIdRef.current = 0;
        const newAtoms = preset.atoms.map((a, i) => {
            const paletteAtom = ATOM_PALETTE.find(p => p.symbol === a.symbol)!;
            return {
                id: i,
                symbol: a.symbol,
                color: paletteAtom.color,
                x: a.x,
                y: a.y,
                bonds: [],
            };
        });
        atomIdRef.current = preset.atoms.length;
        setAtoms(newAtoms);
        setBonds(preset.bonds as [number, number][]);
        setSelectedAtom(null);
    };

    const clearCanvas = () => {
        setAtoms([]);
        setBonds([]);
        setSelectedAtom(null);
        atomIdRef.current = 0;
    };

    // Calculate bond angle between two atoms
    const getBondAngle = (atom1: Atom, atom2: Atom) => {
        const dx = atom2.x - atom1.x;
        const dy = atom2.y - atom1.y;
        return Math.atan2(dy, dx) * (180 / Math.PI);
    };

    // Calculate bond length
    const getBondLength = (atom1: Atom, atom2: Atom) => {
        const dx = atom2.x - atom1.x;
        const dy = atom2.y - atom1.y;
        return Math.sqrt(dx * dx + dy * dy);
    };

    return (
        <section className={`section ${styles.builder}`}>
            <h2 className="section-title">Interactive Molecule Builder</h2>
            <p className="section-subtitle">
                Drag and drop atoms to build molecules. Click two atoms to create a bond.
            </p>

            <div className={styles.container}>
                {/* Atom palette */}
                <div className={styles.palette}>
                    <h3 className={styles.paletteTitle}>Atoms</h3>
                    <div className={styles.atomList}>
                        {ATOM_PALETTE.map((atom) => (
                            <button
                                key={atom.symbol}
                                className={styles.paletteAtom}
                                onClick={() => addAtom(atom.symbol, atom.color)}
                                style={{ '--atom-color': atom.color } as React.CSSProperties}
                            >
                                <span className={styles.atomSymbol}>{atom.symbol}</span>
                                <span className={styles.atomName}>{atom.name}</span>
                            </button>
                        ))}
                    </div>

                    <div className={styles.presets}>
                        <h4 className={styles.presetsTitle}>Presets</h4>
                        {PRESETS.map((preset) => (
                            <button
                                key={preset.name}
                                className={styles.presetBtn}
                                onClick={() => loadPreset(preset)}
                            >
                                {preset.name}
                            </button>
                        ))}
                    </div>

                    <button className={styles.clearBtn} onClick={clearCanvas}>
                        🗑️ Clear All
                    </button>
                </div>

                {/* Canvas */}
                <div
                    ref={canvasRef}
                    className={styles.canvas}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                >
                    {/* Bonds */}
                    <svg className={styles.bondsSvg}>
                        {bonds.map(([a, b], i) => {
                            const atom1 = atoms.find(atom => atom.id === a);
                            const atom2 = atoms.find(atom => atom.id === b);
                            if (!atom1 || !atom2) return null;

                            return (
                                <line
                                    key={i}
                                    x1={`${atom1.x}%`}
                                    y1={`${atom1.y}%`}
                                    x2={`${atom2.x}%`}
                                    y2={`${atom2.y}%`}
                                    className={styles.bond}
                                />
                            );
                        })}
                    </svg>

                    {/* Atoms */}
                    {atoms.map((atom) => (
                        <div
                            key={atom.id}
                            className={`${styles.atom} ${selectedAtom === atom.id ? styles.selected : ''} ${draggingAtom === atom.id ? styles.dragging : ''}`}
                            style={{
                                left: `${atom.x}%`,
                                top: `${atom.y}%`,
                                '--atom-color': atom.color,
                            } as React.CSSProperties}
                            onClick={() => handleAtomClick(atom.id)}
                            onMouseDown={(e) => handleMouseDown(atom.id, e)}
                        >
                            {atom.symbol}
                        </div>
                    ))}

                    {/* Empty state */}
                    {atoms.length === 0 && (
                        <div className={styles.emptyState}>
                            <p>Click atoms from the palette to add them here</p>
                            <p>Or try a preset molecule!</p>
                        </div>
                    )}
                </div>

                {/* Info panel */}
                {atoms.length > 0 && (
                    <div className={styles.infoPanel}>
                        <h4 className={styles.infoTitle}>Molecule Info</h4>
                        <div className={styles.infoRow}>
                            <span>Atoms:</span>
                            <span>{atoms.length}</span>
                        </div>
                        <div className={styles.infoRow}>
                            <span>Bonds:</span>
                            <span>{bonds.length}</span>
                        </div>
                        {bonds.length > 0 && (
                            <div className={styles.bondInfo}>
                                <h5>Bond Details</h5>
                                {bonds.slice(0, 4).map(([a, b], i) => {
                                    const atom1 = atoms.find(atom => atom.id === a);
                                    const atom2 = atoms.find(atom => atom.id === b);
                                    if (!atom1 || !atom2) return null;
                                    return (
                                        <div key={i} className={styles.bondDetail}>
                                            <span>{atom1.symbol}-{atom2.symbol}</span>
                                            <span>{(getBondLength(atom1, atom2) * 1.5).toFixed(0)} pm</span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
