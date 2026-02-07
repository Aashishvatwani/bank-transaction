'use client';

import { useEffect } from 'react';

export default function ScrollEffects() {
    useEffect(() => {
        // Super lightweight - just add CSS for smooth scrolling
        const style = document.createElement('style');
        style.id = 'scroll-effects-style';
        style.textContent = `
      /* Ultra smooth native scrolling */
      html {
        scroll-behavior: smooth;
      }
      
      /* Subtle fade-in for sections as they enter viewport */
      .section {
        opacity: 1;
        transition: opacity 0.3s ease;
      }
    `;
        document.head.appendChild(style);

        return () => {
            const existingStyle = document.getElementById('scroll-effects-style');
            if (existingStyle) existingStyle.remove();
        };
    }, []);

    return null;
}
