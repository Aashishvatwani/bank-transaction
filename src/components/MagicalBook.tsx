'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './MagicalBook.module.css';

interface Feature {
    icon: string;
    label: string;
    description: string;
    command: string;
}

interface MagicalBookProps {
    onFeatureSelect: (command: string) => void;
}

const features: Feature[] = [
    {
        icon: '⚛️',
        label: 'Periodic Table',
        description: 'Explore the building blocks of the universe in an enchanted gallery of elements.',
        command: 'Show me the Periodic Table of Elements'
    },
    {
        icon: '⚖️',
        label: 'Balance Equations',
        description: 'Master the ancient art of chemical equilibrium with mystical scales.',
        command: 'Help me balance a chemical equation'
    },
    {
        icon: '💧',
        label: 'Build Molecules',
        description: 'Conjure molecular structures from the ethereal bonds of atoms.',
        command: 'Let me build a Water Molecule'
    },
    {
        icon: '⚗️',
        label: 'Reaction Lab',
        description: 'Brew potions and witness the transformative magic of chemistry.',
        command: 'Open the Reaction Lab to mix chemicals'
    },
    {
        icon: '🔋',
        label: 'Battery Lab',
        description: 'Harness the lightning within electrochemical cells.',
        command: 'Show me how a Battery works'
    },
    {
        icon: '🧬',
        label: 'DNA & Proteins',
        description: 'Unravel the sacred scrolls of life itself.',
        command: 'Show me DNA and Protein structures'
    }
];

export default function MagicalBook({ onFeatureSelect }: MagicalBookProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const [direction, setDirection] = useState(1);

    const handleOpen = () => {
        setIsOpen(true);
    };

    const handleClose = () => {
        setIsOpen(false);
        setCurrentIndex(0);
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
            setDirection(-1);
            setCurrentIndex(prev => prev - 1);
        }
    };

    const handleNext = () => {
        if (currentIndex < features.length - 1) {
            setDirection(1);
            setCurrentIndex(prev => prev + 1);
        }
    };

    const handleSelectFeature = (index: number) => {
        onFeatureSelect(features[index].command);
    };

    // Realistic page flip - rotates from left edge like real book pages
    const pageVariants = {
        enter: (dir: number) => ({
            rotateY: dir > 0 ? 90 : -30,
            opacity: 0.3,
            z: -50,
        }),
        center: {
            rotateY: 0,
            opacity: 1,
            z: 0,
        },
        exit: (dir: number) => ({
            rotateY: dir > 0 ? -90 : 30,
            opacity: 0.3,
            z: -50,
        }),
    };

    return (
        <div className={styles.bookContainer}>
            {/* 3D Book wrapper */}
            <div className={styles.bookWrapper}>
                {/* SPINE - always visible */}
                <div className={styles.bookSpine} />

                {/* BACK COVER - always visible behind */}
                <div className={styles.backCover} />

                {/* FRONT COVER - animates open */}
                <motion.div
                    className={styles.frontCover}
                    animate={{
                        rotateY: isOpen ? -160 : 0,
                    }}
                    transition={{
                        duration: 0.8,
                        ease: [0.4, 0, 0.2, 1],
                    }}
                    onClick={!isOpen ? handleOpen : undefined}
                    style={{ cursor: !isOpen ? 'pointer' : 'default' }}
                >
                    {/* Particles */}
                    <div className={styles.particles}>
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className={styles.particle} />
                        ))}
                    </div>

                    {/* Cover content */}
                    <div className={styles.coverContent}>
                        <div className={`${styles.cornerOrnament} ${styles.topLeft}`} />
                        <div className={`${styles.cornerOrnament} ${styles.topRight}`} />
                        <div className={`${styles.cornerOrnament} ${styles.bottomLeft}`} />
                        <div className={`${styles.cornerOrnament} ${styles.bottomRight}`} />

                        <h2 className={styles.coverTitle}>ALCHEMY</h2>
                        <span className={styles.coverSubtitle}>✦ GRIMOIRE ✦</span>
                        <div className={styles.coverEmblem}>🐦‍🔥</div>
                    </div>

                    {/* Cover back (visible when opened) */}
                    <div className={styles.coverBack} />
                </motion.div>

                {/* PAGES - visible when book is open */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className={styles.pagesContainer}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: 0.3, duration: 0.3 }}
                        >
                            <AnimatePresence mode="wait" custom={direction}>
                                <motion.div
                                    key={currentIndex}
                                    custom={direction}
                                    variants={pageVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{
                                        duration: 0.6,
                                        ease: [0.25, 0.1, 0.25, 1],
                                    }}
                                    className={styles.singlePage}
                                    onClick={() => handleSelectFeature(currentIndex)}
                                    style={{
                                        transformOrigin: 'left center',
                                        transformStyle: 'preserve-3d',
                                    }}
                                >
                                    <span className={styles.pageIcon}>{features[currentIndex].icon}</span>
                                    <h3 className={styles.pageTitle}>{features[currentIndex].label}</h3>
                                    <p className={styles.pageDescription}>{features[currentIndex].description}</p>
                                    <div className={styles.pageDecoration}>
                                        <span />
                                        <span />
                                        <span />
                                    </div>
                                    <span className={styles.pageNumber}>Page {currentIndex + 1}</span>
                                    <span className={styles.clickHint}>Click to activate</span>

                                    {/* Page back with bird logo - visible during flip */}
                                    <div className={styles.pageBack}>
                                        <span className={styles.pageBackLogo}>🐦‍🔥</span>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Navigation hint when closed */}
            {!isOpen && (
                <motion.span
                    className={styles.navHint}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Click to open the grimoire
                </motion.span>
            )}

            {/* Controls when open */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className={styles.controlsContainer}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ delay: 0.5 }}
                    >
                        <div className={styles.navArrows}>
                            <button
                                className={styles.navArrow}
                                onClick={handlePrev}
                                disabled={currentIndex === 0}
                            >
                                ◀ Prev
                            </button>
                            <span className={styles.pageIndicator}>
                                {currentIndex + 1} / {features.length}
                            </span>
                            <button
                                className={styles.navArrow}
                                onClick={handleNext}
                                disabled={currentIndex === features.length - 1}
                            >
                                Next ▶
                            </button>
                        </div>

                        <button className={styles.closeButton} onClick={handleClose}>
                            ✕ Close Grimoire
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
