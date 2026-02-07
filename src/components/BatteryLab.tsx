'use client';

import { useEffect, useState } from 'react';
import styles from './BatteryLab.module.css';

export default function BatteryLab() {
    const [electrons, setElectrons] = useState<{ id: number; lane: number; delay: number }[]>([]);
    const [chargeLevel, setChargeLevel] = useState(0);
    const [isCharging, setIsCharging] = useState(true);
    const [isPowerSurge, setIsPowerSurge] = useState(false);
    const [sparks, setSparks] = useState<{ id: number; x: number; y: number }[]>([]);

    useEffect(() => {
        const generated = [];
        for (let i = 0; i < 20; i++) {
            generated.push({
                id: i,
                lane: Math.floor(Math.random() * 5),
                delay: Math.random() * 5,
            });
        }
        setElectrons(generated);
    }, []);

    // Animate charge level when charging
    useEffect(() => {
        if (!isCharging) return;

        const interval = setInterval(() => {
            setChargeLevel(prev => {
                if (prev >= 100) {
                    setIsCharging(false);
                    return 100;
                }
                return prev + 1;
            });
        }, 50);

        return () => clearInterval(interval);
    }, [isCharging]);

    // Trigger power surge effect
    const handlePowerSurge = () => {
        setIsPowerSurge(true);

        // Generate sparks
        const newSparks = [];
        for (let i = 0; i < 20; i++) {
            newSparks.push({
                id: i,
                x: 30 + Math.random() * 40,
                y: 30 + Math.random() * 40,
            });
        }
        setSparks(newSparks);

        setTimeout(() => {
            setIsPowerSurge(false);
            setSparks([]);
        }, 1500);
    };

    // Trigger discharge
    const handleDischarge = () => {
        setIsCharging(false);
        const dischargeInterval = setInterval(() => {
            setChargeLevel(prev => {
                if (prev <= 0) {
                    clearInterval(dischargeInterval);
                    return 0;
                }
                return prev - 2;
            });
        }, 30);
    };

    // Start charging
    const handleCharge = () => {
        if (!isCharging) {
            setIsCharging(true);
        }
    };

    return (
        <section className={`section ${styles.batteryLab} ${isPowerSurge ? styles.powerSurge : ''}`}>
            <h2 className="section-title">Battery Energy Lab</h2>
            <p className="section-subtitle">
                Visualize the flow of electrons and electrochemical energy transfer
            </p>

            <div className={styles.labContainer}>
                {/* Main battery visualization */}
                <div className={styles.batteryContainer}>
                    <div className={styles.battery}>
                        {/* Battery housing */}
                        <div className={`${styles.batteryTerminal} ${isPowerSurge ? styles.terminalActive : ''}`}>+</div>
                        <div className={`${styles.batteryCasing} ${isPowerSurge ? styles.surging : ''}`}>
                            {/* Energy cells */}
                            <div className={styles.cells}>
                                {[...Array(4)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`${styles.cell} ${isPowerSurge ? styles.cellSurge : ''}`}
                                        style={{
                                            '--cell-fill': `${Math.min(100, Math.max(0, (chargeLevel - i * 25) * 4))}%`,
                                        } as React.CSSProperties}
                                    >
                                        <div className={styles.cellFill} />
                                        <div className={styles.cellGlow} />
                                    </div>
                                ))}
                            </div>

                            {/* Internal electron flow */}
                            <div className={styles.electronFlow}>
                                {electrons.slice(0, 10).map((electron) => (
                                    <div
                                        key={electron.id}
                                        className={`${styles.internalElectron} ${isPowerSurge ? styles.fastElectron : ''}`}
                                        style={{
                                            top: `${20 + electron.lane * 15}%`,
                                            animationDelay: `${electron.delay}s`,
                                        }}
                                    />
                                ))}
                            </div>

                            {/* Power surge sparks */}
                            {isPowerSurge && sparks.map(spark => (
                                <div
                                    key={spark.id}
                                    className={styles.spark}
                                    style={{
                                        left: `${spark.x}%`,
                                        top: `${spark.y}%`,
                                    }}
                                />
                            ))}
                        </div>
                        <div className={`${styles.batteryTerminal} ${isPowerSurge ? styles.terminalActive : ''}`}>−</div>
                    </div>

                    {/* Charge indicator */}
                    <div className={styles.chargeIndicator}>
                        <div className={styles.chargeBar}>
                            <div
                                className={`${styles.chargeFill} ${isPowerSurge ? styles.surgeFill : ''}`}
                                style={{ width: `${chargeLevel}%` }}
                            />
                        </div>
                        <span className={styles.chargePercent}>{chargeLevel}%</span>
                    </div>

                    {/* Control buttons */}
                    <div className={styles.controls}>
                        <button
                            className={`${styles.controlBtn} ${styles.chargeBtn}`}
                            onClick={handleCharge}
                            disabled={isCharging}
                        >
                            ⚡ Charge
                        </button>
                        <button
                            className={`${styles.controlBtn} ${styles.surgeBtn}`}
                            onClick={handlePowerSurge}
                            disabled={isPowerSurge}
                        >
                            💥 Power Surge
                        </button>
                        <button
                            className={`${styles.controlBtn} ${styles.dischargeBtn}`}
                            onClick={handleDischarge}
                        >
                            🔋 Discharge
                        </button>
                    </div>
                </div>

                {/* Circuit visualization */}
                <div className={`${styles.circuitContainer} ${isPowerSurge ? styles.circuitSurge : ''}`}>
                    <div className={styles.circuit}>
                        <div className={styles.wire + ' ' + styles.wireTop} />
                        <div className={styles.wire + ' ' + styles.wireBottom} />

                        {/* Electron particles flowing through circuit */}
                        <div className={styles.electronStream}>
                            {electrons.map((electron) => (
                                <div
                                    key={electron.id}
                                    className={`${styles.electron} ${isPowerSurge ? styles.fastElectron : ''}`}
                                    style={{
                                        top: `${45 + electron.lane * 2}%`,
                                        animationDelay: `${electron.delay}s`,
                                    }}
                                />
                            ))}
                        </div>

                        {/* Light bulb */}
                        <div className={`${styles.bulb} ${isPowerSurge ? styles.bulbSurge : ''}`}>
                            <div className={`${styles.bulbGlass} ${chargeLevel > 50 ? styles.bulbOn : ''}`}>
                                <div className={styles.filament} />
                            </div>
                            <div className={styles.bulbBase} />
                        </div>
                    </div>
                </div>

                {/* Ion movement visualization */}
                <div className={styles.ionContainer}>
                    <h3 className={styles.ionTitle}>Ion Exchange</h3>
                    <div className={styles.ionChambers}>
                        <div className={styles.chamber}>
                            <span className={styles.chamberLabel}>Anode</span>
                            <div className={styles.ions}>
                                {[...Array(6)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`${styles.ion} ${styles.ionPositive} ${isPowerSurge ? styles.ionSurge : ''}`}
                                        style={{ animationDelay: `${i * 0.3}s` }}
                                    >
                                        Li⁺
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className={styles.separator}>
                            <span>Electrolyte</span>
                        </div>
                        <div className={styles.chamber}>
                            <span className={styles.chamberLabel}>Cathode</span>
                            <div className={styles.ions}>
                                {[...Array(6)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`${styles.ion} ${styles.ionNegative} ${isPowerSurge ? styles.ionSurge : ''}`}
                                        style={{ animationDelay: `${i * 0.3 + 0.15}s` }}
                                    >
                                        e⁻
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
