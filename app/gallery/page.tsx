import GlassCard from '@/components/GlassCard';
import Reveal from '@/components/Reveal';
import ImageGallery from '@/components/ImageGallery';

const images = [
  '25.jpg',
  '1.jpg',
  '3.jpg',
  '4.jpg',
  '10.jpg',
  '19.jpg',
  '2.jpg',
  '51.jpg',
  'all_floors_5700_etiwanda_avenue_252_tarzana_without_dim.jpg',
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <section className="max-w-6xl mx-auto px-6 space-y-10">
        <Reveal>
          <div className="space-y-3">
            <div className="text-sm uppercase tracking-[0.2em] text-slate-500">Gallery</div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">Soft gradients, glass, and calm.</h1>
            <p className="text-lg text-slate-600 max-w-2xl">
              Explore the textures and light of Sage. Hover to feel the subtle float, click to dive in.
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <GlassCard className="p-4">
            <ImageGallery images={images} showAll />
          </GlassCard>
        </Reveal>
      </section>
    </div>
  );
}
