'use client';

import { useEffect, useState } from 'react';

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    duration: number;
    delay: number;
}

export default function AtmosphereOverlay() {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        // Generate random particles
        const generated: Particle[] = [];
        for (let i = 0; i < 50; i++) {
            generated.push({
                id: i,
                x: Math.random() * 100,
                y: Math.random() * 100,
                size: 2 + Math.random() * 4,
                duration: 8 + Math.random() * 12,
                delay: Math.random() * 10,
            });
        }
        setParticles(generated);
    }, []);

    return (
        <div className="atmosphere">
            {/* Fog layers */}
            <div className="fog-layer" style={{ top: '-50%', left: '-50%' }} />
            <div className="fog-layer" style={{ bottom: '-50%', right: '-50%' }} />

            {/* God rays */}
            <div className="god-rays" />

            {/* Floating particles */}
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="particle"
                    style={{
                        left: `${particle.x}%`,
                        bottom: '-10px',
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        animationDuration: `${particle.duration}s`,
                        animationDelay: `${particle.delay}s`,
                    }}
                />
            ))}

            {/* Dust particles (smaller, more numerous) */}
            <div className="dust-container" style={{
                position: 'absolute',
                inset: 0,
                background: `
          radial-gradient(1px 1px at 10% 20%, rgba(255,255,255,0.3), transparent),
          radial-gradient(1px 1px at 30% 50%, rgba(255,255,255,0.2), transparent),
          radial-gradient(1.5px 1.5px at 50% 30%, rgba(255,255,255,0.3), transparent),
          radial-gradient(1px 1px at 70% 60%, rgba(255,255,255,0.2), transparent),
          radial-gradient(1px 1px at 90% 40%, rgba(255,255,255,0.3), transparent),
          radial-gradient(1.5px 1.5px at 20% 80%, rgba(255,255,255,0.2), transparent),
          radial-gradient(1px 1px at 60% 90%, rgba(255,255,255,0.3), transparent),
          radial-gradient(1px 1px at 80% 10%, rgba(255,255,255,0.2), transparent)
        `,
                animation: 'fog-drift 30s ease-in-out infinite',
            }} />
        </div>
    );
}
