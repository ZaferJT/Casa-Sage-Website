'use client';

import React, { useEffect, useRef } from 'react';

export default function HeroOrb() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = orbRef.current;
    if (!el) return;

    const handleMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const rotateX = (event.clientY / innerHeight - 0.5) * -10;
      const rotateY = (event.clientX / innerWidth - 0.5) * 10;
      el.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="relative w-full max-w-xl mx-auto aspect-square">
      <div
        ref={orbRef}
        className="relative h-full w-full rounded-full orb-gradient floating"
        style={{ animation: 'orbit 12s ease-in-out infinite' }}
      >
        <div className="absolute inset-10 rounded-full border border-white/30 mix-blend-screen" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/30 via-transparent to-[#9cc2ff]/20 blur-2xl animate-pulse" />
        <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-[#9cc2ff]/15 via-transparent to-[#0b1224]/30 blur-3xl opacity-70" />
      </div>
      <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-[#9cc2ff]/40 via-[#d5ffe5]/30 to-transparent opacity-70" />
      <div className="absolute inset-0 opacity-30 rounded-full border border-white/40" />
    </div>
  );
}
