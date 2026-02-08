'use client';

import { TamboProvider } from '@tambo-ai/react';
import { tamboComponents, tamboTools } from '@/lib/tamboComponents';
import ChatInterface from '@/components/ChatInterface';
import { ViewProvider } from '@/context/ViewContext';

interface TamboWrapperProps {
    children: React.ReactNode;
}

export default function TamboWrapper({ children }: TamboWrapperProps) {
    const apiKey = process.env.NEXT_PUBLIC_TAMBO_API_KEY;

    // Render with or without Tambo based on API key
    // IMPORTANT: ViewProvider must ALWAYS wrap children so useView() works
    if (!apiKey) {
        return (
            <ViewProvider>
                {children}
                <DemoModeChat />
            </ViewProvider>
        );
    }

    const systemPrompt = `You are Alchemy AI, an expert chemistry tutor. 
1. You must ONLY answer questions related to chemistry. If a user asks about other topics, politely decline.
2. When asked to balance an equation, use the EquationBalancer tool. If the equation is complex, CALCULATE the balanced coefficients yourself and pass them in the 'balancedData' prop.
3. Be helpful, visual, and enthusiastic!`;

    return (
        <TamboProvider
            components={tamboComponents}
            tools={tamboTools}
            apiKey={apiKey}
        >
            <ViewProvider>
                {children}
                <ChatInterface />
            </ViewProvider>
        </TamboProvider>
    );
}

// Demo chat when no API key is set
function DemoModeChat() {
    return (
        <button
            onClick={() => {
                const instructions = `🧪 Chemistry AI - Demo Mode

To enable full AI chat:
1. Get API key from tambo.co
2. Create .env.local file in project ROOT (not in src/)
3. Add: NEXT_PUBLIC_TAMBO_API_KEY=your_key
4. Restart dev server (stop and run npm run dev again)

The chat will then work with AI!`;
                alert(instructions);
            }}
            style={{
                position: 'fixed',
                bottom: '2rem',
                right: '2rem',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary, #ffb703), var(--secondary, #ff9f1c))',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                boxShadow: '0 4px 20px var(--glow, rgba(255, 183, 3, 0.4))',
                zIndex: 1000,
            }}
            aria-label="Open Chemistry AI Chat"
        >
            💬
        </button>
    );
}

