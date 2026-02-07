'use client';

import styles from './ChemistryPosts.module.css';

const posts = [
    {
        id: 1,
        title: 'The Quantum Nature of Chemical Bonds',
        category: 'Quantum Chemistry',
        excerpt: 'Exploring how quantum mechanics governs molecular interactions at the subatomic level.',
        icon: '⚛️',
        color: '#9d4edd',
    },
    {
        id: 2,
        title: 'Catalysis: Speeding Up Nature',
        category: 'Reaction Kinetics',
        excerpt: 'Understanding how catalysts lower activation energy and transform industrial chemistry.',
        icon: '⚗️',
        color: '#00b4d8',
    },
    {
        id: 3,
        title: 'Molecular Chirality in Pharmaceuticals',
        category: 'Stereochemistry',
        excerpt: 'Why mirror-image molecules can have drastically different effects on the human body.',
        icon: '💊',
        color: '#2dc653',
    },
    {
        id: 4,
        title: 'Supramolecular Assembly',
        category: 'Supramolecular Chemistry',
        excerpt: 'How molecules self-organize into complex structures beyond traditional covalent bonds.',
        icon: '🔬',
        color: '#ff4d00',
    },
    {
        id: 5,
        title: 'Green Chemistry Revolution',
        category: 'Sustainable Chemistry',
        excerpt: 'Designing chemical products and processes that reduce environmental impact.',
        icon: '🌱',
        color: '#80ed99',
    },
    {
        id: 6,
        title: 'Nanoscale Chemistry',
        category: 'Nanochemistry',
        excerpt: 'Manipulating matter at the atomic scale to create revolutionary new materials.',
        icon: '✨',
        color: '#c77dff',
    },
];

export default function ChemistryPosts() {
    return (
        <section className={`section ${styles.posts}`}>
            <h2 className="section-title">Chemistry Knowledge Hub</h2>
            <p className="section-subtitle">
                Discover the latest breakthroughs and fundamental concepts in chemistry
            </p>

            <div className={styles.grid}>
                {posts.map((post, index) => (
                    <article
                        key={post.id}
                        className={styles.card}
                        style={{
                            '--card-color': post.color,
                            '--delay': `${index * 0.1}s`
                        } as React.CSSProperties}
                    >
                        <div className={styles.cardGlow} />
                        <div className={styles.cardContent}>
                            <div className={styles.cardHeader}>
                                <span className={styles.icon}>{post.icon}</span>
                                <span className={styles.category}>{post.category}</span>
                            </div>
                            <h3 className={styles.title}>{post.title}</h3>
                            <p className={styles.excerpt}>{post.excerpt}</p>
                            <button className={styles.readMore}>
                                Explore Article
                                <span className={styles.arrow}>→</span>
                            </button>
                        </div>

                        {/* Holographic effect */}
                        <div className={styles.holographic} />
                    </article>
                ))}
            </div>
        </section>
    );
}
