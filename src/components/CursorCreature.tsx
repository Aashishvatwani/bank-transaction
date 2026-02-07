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
            currentX += (targetX - currentX) * 0.15;
            currentY += (targetY - currentY) * 0.15;

            setPosition({ x: currentX, y: currentY });

            // Add trail particles occasionally
            if (Math.random() > 0.7) {
                setTrail(prev => {
                    particleIdRef.current += 1;
                    const newTrail = [...prev, { x: currentX, y: currentY, id: particleIdRef.current }];
                    return newTrail.slice(-15); // Keep last 15 particles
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
        }, 100);
        return () => clearInterval(interval);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="cursor-container" style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}>
            {/* Trail particles */}
            {trail.map((particle, index) => (
                <div
                    key={particle.id}
                    className="trail-particle"
                    style={{
                        position: 'absolute',
                        left: particle.x,
                        top: particle.y,
                        width: `${4 + index * 0.5}px`,
                        height: `${4 + index * 0.5}px`,
                        borderRadius: '50%',
                        background: `var(--accent)`,
                        opacity: index / trail.length * 0.8,
                        boxShadow: `0 0 ${5 + index}px var(--primary), 0 0 ${10 + index * 2}px var(--glow)`,
                        transform: 'translate(-50%, -50%)',
                        transition: 'opacity 0.3s ease',
                    }}
                />
            ))}

            {/* Main cursor creature */}
            <div
                className="cursor-creature"
                style={{
                    position: 'absolute',
                    left: position.x,
                    top: position.y,
                    transform: 'translate(-50%, -50%)',
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                }}
            >
                {/* Body */}
                <div
                    style={{
                        width: '12px',
                        height: '16px',
                        background: 'linear-gradient(180deg, var(--accent) 0%, var(--primary) 100%)',
                        borderRadius: '50% 50% 40% 40%',
                        position: 'relative',
                        boxShadow: '0 0 15px var(--primary), 0 0 30px var(--glow)',
                        animation: 'cursor-glow 1.5s ease-in-out infinite',
                    }}
                >
                    {/* Wings */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '2px',
                            left: '-8px',
                            width: '10px',
                            height: '6px',
                            background: 'linear-gradient(90deg, transparent, var(--accent))',
                            borderRadius: '50%',
                            opacity: 0.7,
                            animation: 'wing-flutter 0.1s ease-in-out infinite',
                            transformOrigin: 'right center',
                        }}
                    />
                    <div
                        style={{
                            position: 'absolute',
                            top: '2px',
                            right: '-8px',
                            width: '10px',
                            height: '6px',
                            background: 'linear-gradient(-90deg, transparent, var(--accent))',
                            borderRadius: '50%',
                            opacity: 0.7,
                            animation: 'wing-flutter 0.1s ease-in-out infinite',
                            transformOrigin: 'left center',
                            animationDelay: '0.05s',
                        }}
                    />
                    {/* Eyes */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '3px',
                            left: '2px',
                            width: '3px',
                            height: '3px',
                            background: '#fff',
                            borderRadius: '50%',
                            boxShadow: '0 0 5px #fff',
                        }}
                    />
                    <div
                        style={{
                            position: 'absolute',
                            top: '3px',
                            right: '2px',
                            width: '3px',
                            height: '3px',
                            background: '#fff',
                            borderRadius: '50%',
                            boxShadow: '0 0 5px #fff',
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
