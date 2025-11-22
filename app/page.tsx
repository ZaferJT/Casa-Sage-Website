import Link from 'next/link';
import GlassCard from '@/components/GlassCard';
import Reveal from '@/components/Reveal';
import HeroOrb from '@/components/HeroOrb';
import ImageGallery from '@/components/ImageGallery';

const heroHighlights = [
  { title: 'Instant comfort', detail: 'Soft light, calm palette, effortless controls.' },
  { title: 'Curated stays', detail: 'Every detail pared back to the essentials.' },
  { title: 'Concierge calm', detail: 'Quiet service whenever you need it.' },
];

const featureCards = [
  {
    title: 'Silent climate',
    copy: 'Adaptive temperature that feels invisible yet precise.',
  },
  {
    title: 'Gallery-grade light',
    copy: 'Layered glow and shadow for a cinematic, serene mood.',
  },
  {
    title: 'Seamless arrival',
    copy: 'Guided check-in with private access and responsive support.',
  },
  {
    title: 'Wellness-first',
    copy: 'Airy volumes, breathable materials, restorative calm.',
  },
  {
    title: 'Analog-friendly tech',
    copy: 'Smart controls hidden in plain sight, never loud.',
  },
  {
    title: 'Quiet zones',
    copy: 'Every room tuned for privacy and focus.',
  },
];

const testimonials = [
  {
    quote: 'It feels like stepping into an Apple store that you can live in—calm, bright, and deeply considered.',
    name: 'Ariel, designer',
  },
  {
    quote: 'The textures, the light, the softness of the air—everything floats. It is hospitality distilled.',
    name: 'Jonas, founder',
  },
  {
    quote: 'Subtle motion everywhere, yet nothing is distracting. It is the definition of premium quiet.',
    name: 'Priya, product lead',
  },
];

const pricingTiers = [
  {
    name: 'Studio',
    price: '$240',
    detail: 'Per night, flexible check-in',
    perks: ['Private glass desk', 'Daily refresh', 'Guided arrival'],
    highlighted: false,
  },
  {
    name: 'Residence',
    price: '$380',
    detail: 'Per night, peak calm',
    perks: ['Two suites', 'Concierge on call', 'Sunrise wellness ritual'],
    highlighted: true,
  },
  {
    name: 'Retreat',
    price: '$520',
    detail: 'Per night, immersive',
    perks: ['Full floor', 'Chef curation', 'Late checkout'],
    highlighted: false,
  },
];

const galleryImages = [
  '25.jpg',
  '1.jpg',
  '3.jpg',
  '4.jpg',
  '10.jpg',
  '19.jpg',
  '2.jpg',
  '51.jpg',
];

export default function Home() {
  return (
    <div className="min-h-screen text-slate-900">
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute left-1/2 top-10 -translate-x-1/2 w-[70%] h-[70%] rounded-full blur-[120px] bg-[#d8e7ff]/50" />
          <div className="absolute left-20 bottom-0 w-64 h-64 rounded-full blur-[100px] bg-[#c9ffe9]/50" />
          <div className="absolute right-10 top-10 w-52 h-52 rounded-full blur-[90px] bg-[#9cc2ff]/40" />
        </div>
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600 backdrop-blur-xl">
                Calm hospitality
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(16,185,129,0.25)]" />
              </div>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
                Sage Residences — <span className="text-slate-500">quiet luxury</span> crafted with light.
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-lg text-slate-600 max-w-xl">
                Minimal, glassmorphic suites with soft gradients, floating motion, and a 3D calm that feels distinctly
                modern.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center rounded-full bg-gradient-to-r from-[#233457] to-[#1f2e4c] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1f2e4c]/25 transition-all hover:-translate-y-[2px] hover:shadow-xl hover:shadow-[#1f2e4c]/30"
                >
                  Reserve your stay
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center rounded-full bg-white/70 px-6 py-3 text-sm font-semibold text-slate-900 border border-white/60 backdrop-blur-xl transition-all hover:-translate-y-[2px] hover:shadow-[0_20px_60px_-40px_rgba(15,23,42,0.6)]"
                >
                  See the craft
                </Link>
              </div>
            </Reveal>
            <div className="grid md:grid-cols-3 gap-4">
              {heroHighlights.map((item, index) => (
                <Reveal key={item.title} delay={220 + index * 60}>
                  <GlassCard className="p-4">
                    <div className="text-sm font-semibold text-slate-900">{item.title}</div>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -right-8 -top-6 h-24 w-24 rounded-full bg-white/70 blur-3xl" />
            <Reveal delay={120}>
              <HeroOrb />
            </Reveal>
            <Reveal delay={220}>
              <GlassCard className="absolute -left-10 top-8 max-w-xs p-4 shadow-lg">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">Now open</div>
                <div className="text-lg font-semibold text-slate-900">Sage Tarzana 252</div>
                <p className="text-sm text-slate-500 mt-1">Book direct for the calmest arrival.</p>
              </GlassCard>
            </Reveal>
            <Reveal delay={260}>
              <GlassCard className="absolute -right-6 bottom-10 max-w-xs p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-500">Occupancy</div>
                    <div className="text-2xl font-semibold text-slate-900">4 guests</div>
                  </div>
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-white to-[#d8e7ff] shadow-sm flex items-center justify-center">
                    <div className="h-8 w-8 rounded-full bg-slate-900" />
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 space-y-10">
        <Reveal>
          <div className="flex items-center justify-between">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Features with glass calm</h2>
            <div className="hidden md:block gradient-line w-24" />
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {featureCards.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 70}>
              <GlassCard className="p-6 group">
                <div className="mb-4 flex items-center gap-3">
                  <span className="h-10 w-10 rounded-2xl bg-white/80 border border-white/60 shadow-sm flex items-center justify-center text-slate-900">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-lg font-semibold">{feature.title}</span>
                </div>
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-800 transition-colors">
                  {feature.copy}
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative py-24">
        <div className="absolute inset-0 parallax-bg" style={{ backgroundImage: 'linear-gradient(120deg, #d8e7ff 0%, #f8f7f4 50%, #c9ffe9 100%)', opacity: 0.4 }} />
        <div className="absolute inset-0">
          <div className="absolute inset-0 noise" />
        </div>
        <div className="max-w-6xl mx-auto px-6 relative">
          <GlassCard className="p-10 lg:p-14 bg-white/80">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <Reveal>
                <div>
                  <div className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Full-bleed calm</div>
                  <h3 className="text-3xl font-semibold text-slate-900 mb-4 leading-tight">
                    A cinematic pause between city and sky.
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Soft gradients, diffused glass, and parallax layers let you move through the space with ease. Every
                    section floats, every shadow is kind.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <div className="relative overflow-hidden rounded-3xl h-72 bg-gradient-to-br from-white/60 via-[#9cc2ff]/40 to-slate-900/70">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.7),transparent_35%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(11,18,36,0.35),transparent_35%)]" />
                  <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl" />
                  <div className="absolute inset-10 rounded-3xl border border-white/50" />
                  <div className="absolute inset-0 glow-ring animate-[pulse-soft_6s_ease-in-out_infinite]" />
                </div>
              </Reveal>
            </div>
          </GlassCard>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20 space-y-10">
        <Reveal>
          <div className="flex items-center justify-between">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Voices that stayed</h2>
            <div className="hidden md:block gradient-line w-24" />
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 90}>
              <GlassCard className="p-6 flex flex-col gap-4">
                <p className="text-slate-800 text-lg leading-relaxed">“{item.quote}”</p>
                <div className="text-sm text-slate-500">— {item.name}</div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 space-y-10">
        <Reveal>
          <div className="flex items-center justify-between">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Pricing, simplified</h2>
            <div className="hidden md:block gradient-line w-24" />
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-6">
          {pricingTiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 80}>
              <GlassCard
                className={[
                  'p-8 h-full flex flex-col justify-between',
                  tier.highlighted ? 'bg-white/80 shadow-[0_35px_140px_-70px_rgba(15,23,42,0.8)] border border-slate-900/10' : '',
                ].join(' ')}
              >
                <div className="space-y-4">
                  <div className="text-sm uppercase tracking-[0.2em] text-slate-500">{tier.name}</div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-semibold text-slate-900">{tier.price}</span>
                    <span className="text-slate-500 text-sm">night</span>
                  </div>
                  <p className="text-slate-600">{tier.detail}</p>
                  <ul className="space-y-2">
                    {tier.perks.map((perk) => (
                      <li key={perk} className="flex items-center gap-2 text-sm text-slate-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-slate-900" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/book"
                  className={[
                    'mt-6 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-all',
                    tier.highlighted
                      ? 'bg-gradient-to-r from-[#233457] to-[#1f2e4c] text-white shadow-lg shadow-[#1f2e4c]/25 hover:-translate-y-[2px]'
                      : 'bg-white/70 text-slate-900 border border-white/60 hover:-translate-y-[2px]',
                  ].join(' ')}
                >
                  Reserve
                </Link>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24 space-y-8">
        <Reveal>
          <div className="flex items-center justify-between">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Gallery preview</h2>
            <Link href="/gallery" className="text-sm text-slate-600 hover:text-slate-900 transition-colors">
              View all →
            </Link>
          </div>
        </Reveal>
        <Reveal delay={60}>
          <GlassCard className="p-4">
            <ImageGallery images={galleryImages} showAll={false} />
          </GlassCard>
        </Reveal>
      </section>
    </div>
  );
}
