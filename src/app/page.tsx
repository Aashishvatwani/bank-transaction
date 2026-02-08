'use client';

import { ViewProvider, useView } from "@/context/ViewContext";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ComponentDisplay from "@/components/ComponentDisplay";
import { AnimatePresence, motion } from "framer-motion";

function MainContent() {
  // All hooks must be called at the top level, not inside JSX
  const { activeView, activeComponent, isTransitioning, isChatOpen, isComponentFullscreen, switchToHero } = useView();

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">
      <AnimatePresence mode="wait">
        {activeView === 'hero' ? (
          <motion.div
            key="hero"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full"
          >
            <section id="hero">
              <Hero />
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="component"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{
              opacity: 1,
              scale: 1,
              // Shift layout when chat is open to create "split view"
              marginRight: isChatOpen && !isComponentFullscreen ? '450px' : '0'
            }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className={`w-full h-screen relative z-10 p-4 pt-20 transition-all duration-500`}
            style={{ width: isChatOpen && !isComponentFullscreen ? 'calc(100% - 450px)' : '100%' }}
          >
            <ComponentDisplay
              title="Interactive Laboratory"
              onClose={() => switchToHero()}
            >
              {activeComponent}
            </ComponentDisplay>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer is only shown on Hero for cleaner app feel */}
      {activeView === 'hero' && <Footer />}
    </main>
  );
}

export default function Home() {
  return (
    <MainContent />
  );
}
