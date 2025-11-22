import Link from 'next/link';
import GlassCard from '@/components/GlassCard';
import Reveal from '@/components/Reveal';

const tiers = [
  {
    name: 'Studio',
    price: '$240',
    tagline: 'For the solo traveler',
    perks: ['Private glass desk', 'Daily light refresh', 'Guided arrival'],
  },
  {
    name: 'Residence',
    price: '$380',
    tagline: 'For pairs or long weekends',
    perks: ['Two suites', 'Concierge on call', 'Sunrise wellness ritual'],
    highlight: true,
  },
  {
    name: 'Retreat',
    price: '$520',
    tagline: 'For gatherings with intention',
    perks: ['Full floor', 'Chef curation', 'Extended checkout'],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <section className="max-w-6xl mx-auto px-6 space-y-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Pricing</div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Three tiers, one calm standard.</h1>
              <p className="text-lg text-slate-600 mt-4 max-w-2xl">
                Choose the level of immersion that fits your stay. Every tier carries the same glassmorphic polish and
                attentive service.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900 border border-white/60 backdrop-blur-xl transition-all hover:-translate-y-[2px] hover:shadow-[0_20px_60px_-40px_rgba(15,23,42,0.6)]"
            >
              Talk to us
            </Link>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <Reveal key={tier.name} delay={index * 90}>
              <GlassCard
                className={[
                  'p-8 h-full flex flex-col justify-between',
                  tier.highlight
                    ? 'bg-white/85 shadow-[0_35px_160px_-80px_rgba(15,23,42,0.8)] border border-slate-900/10'
                    : '',
                ].join(' ')}
              >
                <div className="space-y-4">
                  <div className="text-sm uppercase tracking-[0.2em] text-slate-500">{tier.name}</div>
                  <div className="text-4xl font-semibold text-slate-900">{tier.price}</div>
                  <p className="text-slate-600">{tier.tagline}</p>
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
                    tier.highlight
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

        <Reveal delay={120}>
          <GlassCard className="p-8">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <div className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-3">Included</div>
                <h3 className="text-2xl font-semibold text-slate-900 mb-3">What every Sage stay comes with.</h3>
                <div className="grid sm:grid-cols-2 gap-4 text-slate-700">
                  <span>Glassmorphic lounge with parallax visuals</span>
                  <span>Quiet HVAC, tuned for sleep</span>
                  <span>Contactless check-in with live guide</span>
                  <span>Premium linens and curated bath ritual</span>
                </div>
              </div>
              <div>
                <div className="text-sm text-slate-500 mb-2">Need something special?</div>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-md hover:-translate-y-[2px] transition-all"
                >
                  Plan a custom stay
                </Link>
              </div>
            </div>
          </GlassCard>
        </Reveal>
      </section>
    </div>
  );
}
