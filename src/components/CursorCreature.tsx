'use client';

import { useEffect, useState, useRef } from 'react';

export default function CursorCreature() {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
    const [isVisible, setIsVisible] = useState(false);
    const particleIdRef = useRef(0);

    useEffect(() => {
        let animationId: number;
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            targetX = e.clientX;
            targetY = e.clientY;
            setIsVisible(true);
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        const animate = () => {
            // Smooth following with easing
            currentX += (targetX - currentX) * 0.2;
            currentY += (targetY - currentY) * 0.2;

            setPosition({ x: currentX, y: currentY });

            // Add sparkle trail particles
            if (Math.random() > 0.6) {
                setTrail(prev => {
                    particleIdRef.current += 1;
                    const newTrail = [...prev, { x: currentX, y: currentY, id: particleIdRef.current }];
                    return newTrail.slice(-12);
                });
            }

            animationId = requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseleave', handleMouseLeave);
        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            cancelAnimationFrame(animationId);
        };
    }, []);

    // Remove old trail particles
    useEffect(() => {
        const interval = setInterval(() => {
            setTrail(prev => prev.slice(1));
        }, 80);
        return () => clearInterval(interval);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="cursor-container" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}>
            {/* Sparkle trail */}
            {trail.map((particle, index) => (
                <div
                    key={particle.id}
                    style={{
                        position: 'absolute',
                        left: particle.x + (index % 2 === 0 ? -5 : 5),
                        top: particle.y + (index % 3 === 0 ? -3 : 3),
                        width: '4px',
                        height: '4px',
                        background: '#fff',
                        borderRadius: '50%',
                        opacity: (index / trail.length) * 0.9,
                        boxShadow: `0 0 6px var(--accent), 0 0 12px var(--primary)`,
                        transform: 'translate(-50%, -50%)',
                        animation: 'sparkle-fade 0.5s ease-out forwards',
                    }}
                />
            ))}

            {/* Magic Wand */}
            <div
                style={{
                    position: 'absolute',
                    left: position.x,
                    top: position.y,
                    transform: 'translate(-2px, -2px) rotate(-45deg)',
                    transformOrigin: 'top left',
                }}
            >
                {/* Wand tip - glowing orb */}
                <div
                    style={{
                        position: 'absolute',
                        top: '-4px',
                        left: '-4px',
                        width: '10px',
                        height: '10px',
                        background: 'radial-gradient(circle, #fff 0%, var(--accent) 50%, var(--primary) 100%)',
                        borderRadius: '50%',
                        boxShadow: `
                            0 0 10px var(--accent),
                            0 0 20px var(--primary),
                            0 0 30px var(--glow),
                            0 0 40px var(--glow)
                        `,
                        animation: 'wand-glow 1s ease-in-out infinite',
                    }}
                />

                {/* Wand handle */}
                <div
                    style={{
                        width: '4px',
                        height: '40px',
                        background: 'linear-gradient(180deg, var(--accent) 0%, #8B4513 15%, #654321 50%, #3d2817 100%)',
                        borderRadius: '2px 2px 3px 3px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                    }}
                />

                {/* Wand grip rings */}
                <div
                    style={{
                        position: 'absolute',
                        top: '28px',
                        left: '-1px',
                        width: '6px',
                        height: '2px',
                        background: 'var(--primary)',
                        borderRadius: '1px',
                        opacity: 0.8,
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        top: '33px',
                        left: '-1px',
                        width: '6px',
                        height: '2px',
                        background: 'var(--accent)',
                        borderRadius: '1px',
                        opacity: 0.6,
                    }}
                />
            </div>

            {/* CSS Keyframes */}
            <style jsx global>{`
                @keyframes wand-glow {
                    0%, 100% {
                        transform: scale(1);
                        opacity: 1;
                    }
                    50% {
                        transform: scale(1.2);
                        opacity: 0.9;
                    }
                }
                @keyframes sparkle-fade {
                    0% {
                        transform: translate(-50%, -50%) scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(-50%, -50%) scale(0.3);
                        opacity: 0;
                    }
                }
            `}</style>
        </div>
    );
}

