import React from 'react';

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function GlassCard({ children, className = '' }: Props) {
  return (
    <div
      className={[
        'relative overflow-hidden rounded-2xl border border-white/40 bg-white/70',
        'backdrop-blur-2xl shadow-[0_30px_120px_-50px_rgba(15,23,42,0.55)]',
        'transition-transform duration-500 hover:-translate-y-1 hover:shadow-[0_40px_140px_-60px_rgba(15,23,42,0.65)]',
        className,
      ].join(' ')}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-white/10 to-white/0 pointer-events-none" />
      <div className="absolute inset-0 opacity-40 blur-2xl bg-gradient-to-br from-[#9cc2ff]/30 via-transparent to-[#0b1224]/10" />
      <div className="relative">{children}</div>
    </div>
  );
}
