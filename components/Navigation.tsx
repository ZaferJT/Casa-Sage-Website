'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/features', label: 'Features' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/about', label: 'About' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mt-6 flex items-center justify-between rounded-full border border-white/60 bg-white/80 px-5 py-3 backdrop-blur-2xl shadow-[0_20px_80px_-50px_rgba(15,23,42,0.5)]">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-white to-[#d8e7ff] text-lg font-semibold text-slate-900 shadow-sm">
              S
            </span>
            <span className="text-lg font-semibold tracking-tight text-slate-900">Sage</span>
          </Link>
          <div className="hidden md:flex items-center space-x-3">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    'px-3 py-2 text-sm font-medium rounded-full transition-all duration-300 border',
                    active
                      ? 'bg-white/85 text-slate-900 border-white/70 shadow-[0_10px_40px_-22px_rgba(15,23,42,0.45)]'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:bg-white/75 hover:border-white/60',
                  ].join(' ')}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/book"
              className="hidden md:inline-flex items-center rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-slate-900 border border-white/70 shadow-[0_12px_40px_-30px_rgba(15,23,42,0.6)] transition-all hover:-translate-y-[1px] hover:shadow-[0_16px_50px_-32px_rgba(15,23,42,0.45)]"
            >
              Book now
            </Link>
            <Link
              href="/contact"
              className="inline-flex md:hidden items-center rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-slate-900 border border-white/70 shadow-sm transition-all hover:-translate-y-[1px]"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
