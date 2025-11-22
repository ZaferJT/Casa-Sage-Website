import Link from 'next/link';
import GlassCard from './GlassCard';
import Reveal from './Reveal';

const links = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-6">
        <GlassCard className="p-10">
          <div className="grid md:grid-cols-3 gap-8 items-start">
            <Reveal>
              <div>
                <div className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Sage</div>
                <h3 className="text-2xl font-semibold text-slate-900">
                  Crafted for calm, effortless stays.
                </h3>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="flex flex-col space-y-3">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </Reveal>
            <Reveal delay={160}>
              <div className="flex flex-col space-y-4">
                <div className="text-sm text-slate-500">Stay in touch</div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 border border-white/50 shadow-sm text-sm text-slate-900">
                    X
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 border border-white/50 shadow-sm text-sm text-slate-900">
                    IG
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/60 border border-white/50 shadow-sm text-sm text-slate-900">
                    IN
                  </span>
                </div>
                <p className="text-sm text-slate-500">
                  Minimal, premium hospitality built for modern travelers.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="mt-10 flex items-center justify-between text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Sage Living</span>
            <span className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-slate-400" />
              Quiet luxury, delivered.
            </span>
          </div>
        </GlassCard>
      </div>
    </footer>
  );
}
