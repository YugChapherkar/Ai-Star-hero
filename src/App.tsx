/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navigation } from './components/Navigation';
import { HeroContent } from './components/HeroContent';
import { HeroVisuals } from './components/HeroVisuals';

export default function App() {
  return (
    <div className="relative h-screen w-screen bg-bg-base text-text-primary overflow-hidden font-sans selection:bg-accent-purple/30">
      {/* Subtle Film Grain Overlay */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient background glow (subtle) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-accent-purple/5 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-pink/5 rounded-full blur-[150px] pointer-events-none opacity-50 mix-blend-screen" />
      
      <Navigation />
      
      <main className="relative z-10 flex flex-col items-center justify-start h-full w-full max-w-[1440px] mx-auto">
        <HeroContent />
        <HeroVisuals />
      </main>
    </div>
  );
}
