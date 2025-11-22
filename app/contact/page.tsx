import GlassCard from '@/components/GlassCard';
import Reveal from '@/components/Reveal';

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <section className="max-w-4xl mx-auto px-6 space-y-10">
        <Reveal>
          <div className="space-y-3 text-center">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-500">Contact</div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Plan your calm stay.</h1>
            <p className="text-lg text-slate-600">
              Tell us how you like to arrive. We respond with tailored options and a gentle cadence.
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <GlassCard className="p-8">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-slate-600">Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-slate-900 shadow-inner shadow-white/60 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-slate-600">Email</label>
                  <input
                    required
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-slate-900 shadow-inner shadow-white/60 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-slate-600">Dates</label>
                  <input
                    type="text"
                    placeholder="When do you arrive?"
                    className="w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-slate-900 shadow-inner shadow-white/60 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm text-slate-600">Guests</label>
                  <input
                    type="number"
                    min={1}
                    placeholder="Number of guests"
                    className="w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-slate-900 shadow-inner shadow-white/60 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-slate-600">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="What does a perfect stay feel like for you?"
                  className="w-full rounded-xl border border-white/60 bg-white/70 px-4 py-3 text-slate-900 shadow-inner shadow-white/60 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-[2px] hover:shadow-xl"
              >
                Send message
              </button>
            </form>
          </GlassCard>
        </Reveal>
      </section>
    </div>
  );
}
