import GlassCard from '@/components/GlassCard';
import Reveal from '@/components/Reveal';

const milestones = [
  { year: '2021', title: 'Idea', detail: 'Sketching a quieter hospitality brand with glassmorphic calm.' },
  { year: '2022', title: 'First prototype', detail: 'Built a 3D-inspired lounge with floating light and soft motion.' },
  { year: '2023', title: 'Residences', detail: 'Opened Sage Tarzana with parallax entries and silent tech.' },
  { year: '2024', title: 'Collection', detail: 'Expanded the suite playbook with wellness-led rituals.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <section className="max-w-6xl mx-auto px-6 space-y-12">
        <Reveal>
          <div className="max-w-3xl space-y-4">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-500">About Sage</div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              A brand story in light, glass, and quiet motion.
            </h1>
            <p className="text-lg text-slate-600">
              We set out to build the calmest stays on the West Coast, inspired by Apple’s clarity and glassmorphic depth.
              Every Sage space is intentional: soft gradients, airy volume, tactile materials, and technology that hides
              when not needed.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          <Reveal>
            <GlassCard className="p-6 h-full">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">Voice</div>
              <h3 className="text-xl font-semibold text-slate-900">Minimal, premium, calm.</h3>
              <p className="text-slate-600 mt-2">
                We speak softly and design boldly. Every message is concise, every detail purposeful.
              </p>
            </GlassCard>
          </Reveal>
          <Reveal delay={80}>
            <GlassCard className="p-6 h-full">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">Materials</div>
              <h3 className="text-xl font-semibold text-slate-900">Glass, light, texture.</h3>
              <p className="text-slate-600 mt-2">
                Frosted glass, linen, brushed metal, and diffused glow combine to form our signature calm.
              </p>
            </GlassCard>
          </Reveal>
          <Reveal delay={160}>
            <GlassCard className="p-6 h-full">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-500 mb-2">Service</div>
              <h3 className="text-xl font-semibold text-slate-900">Anticipate quietly.</h3>
              <p className="text-slate-600 mt-2">
                We listen more than we speak. Concierge is responsive, discreet, and intuitive.
              </p>
            </GlassCard>
          </Reveal>
        </div>

        <Reveal>
          <GlassCard className="p-8">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-500 mb-4">Timeline</div>
            <div className="space-y-6">
              {milestones.map((item, index) => (
                <div key={item.year} className="flex flex-col md:flex-row md:items-start md:gap-6">
                  <div className="flex items-center gap-3 text-slate-500 text-sm">
                    <span className="h-8 w-8 rounded-full bg-white/80 border border-white/60 shadow-sm flex items-center justify-center font-semibold text-slate-900">
                      {index + 1}
                    </span>
                    <span>{item.year}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-slate-900">{item.title}</h4>
                    <p className="text-slate-600">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </section>
    </div>
  );
}
