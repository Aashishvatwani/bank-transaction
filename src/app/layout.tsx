import type { Metadata } from "next";
import "./globals.css";
import CursorCreature from "@/components/CursorCreature";
import AtmosphereOverlay from "@/components/AtmosphereOverlay";
import ScrollEffects from "@/components/ScrollEffects";
import LoadingScreen from "@/components/LoadingScreen";
import TamboWrapper from "@/components/TamboWrapper";

export const metadata: Metadata = {
  title: "THE AETHERIUM | Digital Alchemy Laboratory",
  description: "Enter the sanctuary of molecular magic. Where science transcends reality and chemistry becomes art. An immersive magical chemistry experience.",
  keywords: ["chemistry", "periodic table", "science", "alchemy", "molecular", "interactive", "education"],
  openGraph: {
    title: "THE AETHERIUM | Digital Alchemy Laboratory",
    description: "Enter the sanctuary of molecular magic. Where science transcends reality and chemistry becomes art.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <LoadingScreen />
        <ScrollEffects />
        <AtmosphereOverlay />
        <CursorCreature />
        <TamboWrapper>
          <main style={{ position: 'relative', zIndex: 2 }}>
            {children}
          </main>
        </TamboWrapper>
      </body>
    </html>
  );
}
