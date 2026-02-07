'use client';

import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            {/* Portal effect */}
            <div className={styles.portal}>
                <div className={styles.portalRing} />
                <div className={styles.portalRing} style={{ animationDelay: '-1s' }} />
                <div className={styles.portalRing} style={{ animationDelay: '-2s' }} />
                <div className={styles.portalCore} />
            </div>

            <div className={styles.content}>
                <div className={styles.brand}>
                    <h2 className={styles.logo}>THE AETHERIUM</h2>
                    <p className={styles.tagline}>Where Science Becomes Magic</p>
                </div>

                <nav className={styles.nav}>
                    <div className={styles.navGroup}>
                        <h3>Explore</h3>
                        <a href="#hero">Elements</a>
                        <a href="#lab">Reaction Lab</a>
                        <a href="#gallery">Periodic Table</a>
                    </div>
                    <div className={styles.navGroup}>
                        <h3>Learn</h3>
                        <a href="#posts">Articles</a>
                        <a href="#bio">Biochemistry</a>
                        <a href="#battery">Energy Systems</a>
                    </div>
                    <div className={styles.navGroup}>
                        <h3>Connect</h3>
                        <a href="#">GitHub</a>
                        <a href="#">Twitter</a>
                        <a href="#">Discord</a>
                    </div>
                </nav>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © 2024 The Aetherium. Digital Alchemy in Progress.
                    </p>
                    <div className={styles.molecules}>
                        {['H₂O', 'CO₂', 'O₂', 'NaCl'].map((molecule, i) => (
                            <span
                                key={molecule}
                                className={styles.molecule}
                                style={{ animationDelay: `${i * 0.5}s` }}
                            >
                                {molecule}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating particles */}
            <div className={styles.particles}>
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className={styles.particle}
                        style={{
                            left: `${Math.random() * 100}%`,
                            bottom: '0',
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${5 + Math.random() * 5}s`,
                        }}
                    />
                ))}
            </div>
        </footer>
    );
}
