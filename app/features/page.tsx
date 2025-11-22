import Link from 'next/link';
import GlassCard from '@/components/GlassCard';
import Reveal from '@/components/Reveal';

const features = [
  { title: 'Glassmorphic suites', detail: 'Layered light, softened edges, and frosted partitions for privacy.' },
  { title: 'Adaptive ambiance', detail: 'Dynamic glow that shifts with time of day for effortless calm.' },
  { title: '3D hero moments', detail: 'Floating objects and subtle parallax to welcome you in.' },
  { title: 'Quiet tech', detail: 'Hidden controls with tactile feedback and zero visual noise.' },
  { title: 'Mindful service', detail: 'Concierge support that listens before responding.' },
  { title: 'Wellness cadence', detail: 'Guided breathing light cues and aromatics in every stay.' },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <section className="max-w-6xl mx-auto px-6 space-y-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Craft</div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Features for effortless stays.</h1>
              <p className="text-lg text-slate-600 mt-4 max-w-2xl">
                Every surface floats, every interaction is gentle. Sage pairs Apple-like clarity with glassmorphic calm.
              </p>
            </div>
            <Link
              href="/book"
              className="inline-flex items-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-[2px]"
            >
              Book a calm stay
            </Link>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 80}>
              <GlassCard className="p-6 h-full">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-3">0{index + 1}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.detail}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <Reveal>
            <GlassCard className="p-8">
              <div className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Immersion</div>
              <h3 className="text-3xl font-semibold text-slate-900 mb-4 leading-tight">Soft 3D, gentle motion.</h3>
              <p className="text-slate-600 leading-relaxed">
                Orbital gradients, diffused shadows, and micro-parallax guide the eye without noise. Hover reveals subtle
                lift and glow, while scroll-triggered fades keep the rhythm smooth.
              </p>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <GlassCard className="p-4 bg-white/80">
                  <div className="text-sm text-slate-500">Hover</div>
                  <div className="text-lg font-semibold text-slate-900">Float & glow</div>
                </GlassCard>
                <GlassCard className="p-4 bg-white/80">
                  <div className="text-sm text-slate-500">Scroll</div>
                  <div className="text-lg font-semibold text-slate-900">Staggered reveals</div>
                </GlassCard>
              </div>
            </GlassCard>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-3xl h-80 bg-gradient-to-br from-white/60 via-[#9cc2ff]/40 to-slate-900/60">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.7),transparent_40%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(11,18,36,0.25),transparent_40%)]" />
              <div className="absolute inset-8 rounded-3xl border border-white/50" />
              <div className="absolute inset-0 glow-ring animate-[pulse-soft_8s_ease-in-out_infinite]" />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
