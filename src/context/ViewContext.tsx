'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

type ViewMode = 'hero' | 'component';

interface ViewContextType {
    activeView: ViewMode;
    activeComponent: ReactNode | null;
    activeComponentId: string | null;
    switchToHero: () => void;
    switchToComponent: (id: string, component: ReactNode) => void;
    isTransitioning: boolean;
    isChatOpen: boolean;
    setChatOpen: (isOpen: boolean) => void;
    isComponentFullscreen: boolean;
    setIsComponentFullscreen: (isFullscreen: boolean) => void;
}

const ViewContext = createContext<ViewContextType | undefined>(undefined);

export function ViewProvider({ children }: { children: ReactNode }) {
    const [activeView, setActiveView] = useState<ViewMode>('hero');
    const [activeComponent, setActiveComponent] = useState<ReactNode | null>(null);
    const [activeComponentId, setActiveComponentId] = useState<string | null>(null);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [isChatOpen, setChatOpen] = useState(false);
    const [isComponentFullscreen, setIsComponentFullscreen] = useState(false);

    const switchToHero = useCallback(() => {
        setIsTransitioning(true);
        setIsComponentFullscreen(false); // Reset fullscreen on exit
        setTimeout(() => {
            setActiveView('hero');
            setActiveComponent(null);
            setActiveComponentId(null);
            setIsTransitioning(false);
            setChatOpen(false); // Also close chat when going home
        }, 500); // Allow exit animation
    }, []);

    const switchToComponent = useCallback((id: string, component: ReactNode) => {
        if (activeComponentId === id) return;
        setIsTransitioning(true);
        setTimeout(() => {
            setActiveView('component');
            setActiveComponent(component);
            setActiveComponentId(id);
            setIsTransitioning(false);
            // Removed auto-open chat logic to prevent re-opening loop and respect user preference
        }, 500);
    }, [activeComponentId]);

    return (
        <ViewContext.Provider value={{
            activeView,
            activeComponent,
            activeComponentId,
            switchToHero,
            switchToComponent,
            isTransitioning,
            isChatOpen,
            setChatOpen,
            isComponentFullscreen,
            setIsComponentFullscreen
        }}>
            {children}
        </ViewContext.Provider>
    );
}

export function useView() {
    const context = useContext(ViewContext);
    if (context === undefined) {
        throw new Error('useView must be used within a ViewProvider');
    }
    return context;
}
