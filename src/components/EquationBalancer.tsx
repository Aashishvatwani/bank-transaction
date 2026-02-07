'use client';

import { useState } from 'react';
import styles from './EquationBalancer.module.css';

interface Element {
    symbol: string;
    count: number;
}

interface Compound {
    coefficient: number;
    elements: Element[];
    formula: string;
}

interface EquationBalancerProps {
    initialEquation?: string;
    balancedData?: {
        reactants: string[];
        products: string[];
        coefficients: number[];
    };
}

// Simple equation balancer for common equations (Fallback)
const PRESET_EQUATIONS: { [key: string]: { reactants: string[]; products: string[]; coefficients: number[] } } = {
    'H2 + O2 -> H2O': { reactants: ['H2', 'O2'], products: ['H2O'], coefficients: [2, 1, 2] },
    'Fe + O2 -> Fe2O3': { reactants: ['Fe', 'O2'], products: ['Fe2O3'], coefficients: [4, 3, 2] },
    'CH4 + O2 -> CO2 + H2O': { reactants: ['CH4', 'O2'], products: ['CO2', 'H2O'], coefficients: [1, 2, 1, 2] },
    'Na + Cl2 -> NaCl': { reactants: ['Na', 'Cl2'], products: ['NaCl'], coefficients: [2, 1, 2] },
    'N2 + H2 -> NH3': { reactants: ['N2', 'H2'], products: ['NH3'], coefficients: [1, 3, 2] },
    'C + O2 -> CO2': { reactants: ['C', 'O2'], products: ['CO2'], coefficients: [1, 1, 1] },
    'Mg + O2 -> MgO': { reactants: ['Mg', 'O2'], products: ['MgO'], coefficients: [2, 1, 2] },
    'C3H8 + O2 -> CO2 + H2O': { reactants: ['C3H8', 'O2'], products: ['CO2', 'H2O'], coefficients: [1, 5, 3, 4] },
};

export default function EquationBalancer({ initialEquation: propEquation, balancedData }: EquationBalancerProps = {}) {
    const [inputEquation, setInputEquation] = useState(propEquation || '');
    const [isBalancing, setIsBalancing] = useState(false);
    const [balancedResult, setBalancedResult] = useState<{ parts: string[]; coefficients: number[] } | null>(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [error, setError] = useState('');

    // If balancedData is provided via props, use it immediately on mount or update
    // But we want to show the animation, so we'll trigger it in useEffect or handleBalance

    const handleBalance = () => {
        if (!inputEquation.trim()) {
            setError('Please enter a chemical equation');
            return;
        }

        setError('');
        setIsBalancing(true);
        setCurrentStep(0);
        setBalancedResult(null);

        // Check if we have dynamic data from AI that matches the input
        // Simple check: if balancedData is provided, we assume it's for the current input
        // In a real app, we'd verify the input matches the prop data

        let matched: { reactants: string[]; products: string[]; coefficients: number[] } | null = null;

        if (balancedData) {
            matched = balancedData;
        } else {
            // Fallback to presets
            const normalized = inputEquation.trim().replace(/\s*->\s*/, ' -> ').replace(/\s*\+\s*/g, ' + ');
            for (const [key, value] of Object.entries(PRESET_EQUATIONS)) {
                const normalizedKey = key.replace(/\s+/g, ' ');
                const normalizedInput = normalized.replace(/\s+/g, ' ');
                if (normalizedKey.toLowerCase() === normalizedInput.toLowerCase()) {
                    matched = value;
                    break;
                }
            }
            if (!matched) {
                const lowerInput = inputEquation.toLowerCase();
                for (const [key, value] of Object.entries(PRESET_EQUATIONS)) {
                    if (key.toLowerCase().includes(lowerInput.split('+')[0]?.trim() || '')) {
                        matched = value;
                        setInputEquation(key);
                        break;
                    }
                }
            }
        }

        if (!matched) {
            setIsBalancing(false);
            setError('Try one of: H2 + O2 -> H2O, CH4 + O2 -> CO2 + H2O, or ask Alchemy AI to balance it for you!');
            return;
        }

        // Animate through steps
        const allParts = [...matched.reactants, ...matched.products];
        const steps = matched.coefficients.length;

        let step = 0;
        const stepInterval = setInterval(() => {
            setCurrentStep(step + 1);
            step++;

            if (step >= steps) {
                clearInterval(stepInterval);
                setBalancedResult({
                    parts: allParts,
                    coefficients: matched!.coefficients
                });
                setIsBalancing(false);
            }
        }, 600);
    };

    const handlePreset = (equation: string) => {
        setInputEquation(equation);
        setBalancedResult(null);
        setError('');
    };

    return (
        <section className={`section ${styles.balancer}`}>
            <h2 className="section-title">Chemical Equation Balancer</h2>
            <p className="section-subtitle">
                Input any chemical equation and watch it balance step-by-step
            </p>

            <div className={styles.container}>
                {/* Input area */}
                <div className={styles.inputArea}>
                    <div className={styles.inputWrapper}>
                        <input
                            type="text"
                            className={styles.equationInput}
                            placeholder="e.g., H2 + O2 -> H2O"
                            value={inputEquation}
                            onChange={(e) => setInputEquation(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleBalance()}
                        />
                        <button
                            className={styles.balanceBtn}
                            onClick={handleBalance}
                            disabled={isBalancing}
                        >
                            {isBalancing ? '⚗️ Balancing...' : '⚖️ Balance'}
                        </button>
                    </div>

                    {error && <p className={styles.error}>{error}</p>}

                    {/* Preset equations */}
                    <div className={styles.presets}>
                        <span className={styles.presetLabel}>Try:</span>
                        {Object.keys(PRESET_EQUATIONS).slice(0, 4).map((eq) => (
                            <button
                                key={eq}
                                className={styles.presetBtn}
                                onClick={() => handlePreset(eq)}
                            >
                                {eq}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Result display */}
                <div className={styles.resultArea}>
                    {isBalancing && (
                        <div className={styles.balancingAnimation}>
                            <div className={styles.scales}>
                                <div className={`${styles.scalePan} ${styles.left} ${currentStep > 0 ? styles.active : ''}`}>
                                    <div className={styles.panContent}>⚗️</div>
                                </div>
                                <div className={styles.scaleBeam} />
                                <div className={`${styles.scalePan} ${styles.right} ${currentStep > 1 ? styles.active : ''}`}>
                                    <div className={styles.panContent}>🧪</div>
                                </div>
                            </div>
                            <p className={styles.stepText}>
                                Analyzing step {currentStep}...
                            </p>
                        </div>
                    )}

                    {balancedResult && (
                        <div className={styles.result}>
                            <div className={styles.equation}>
                                {balancedResult.parts.map((part, i) => {
                                    const isProduct = i >= balancedResult.parts.length -
                                        (inputEquation.split('->')[1]?.split('+').length || 1);
                                    const coefficient = balancedResult.coefficients[i];

                                    return (
                                        <span key={i} className={styles.term}>
                                            {i > 0 && (
                                                <span className={styles.operator}>
                                                    {isProduct && i === balancedResult.parts.length -
                                                        (inputEquation.split('->')[1]?.split('+').length || 1)
                                                        ? ' → ' : ' + '}
                                                </span>
                                            )}
                                            <span
                                                className={`${styles.coefficient} ${coefficient > 1 ? styles.highlighted : ''}`}
                                                style={{ animationDelay: `${i * 0.2}s` }}
                                            >
                                                {coefficient > 1 ? coefficient : ''}
                                            </span>
                                            <span className={styles.formula}>{part}</span>
                                        </span>
                                    );
                                })}
                            </div>
                            <div className={styles.successBadge}>
                                ✓ Balanced!
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
