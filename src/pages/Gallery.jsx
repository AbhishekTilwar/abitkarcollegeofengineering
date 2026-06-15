import { useState } from 'react';
import { X } from 'lucide-react';
import SEO from '../components/SEO';
import { GALLERY_IMAGES } from '../data/college';
import FadeUp from '../components/ui/FadeUp';

const CATEGORIES = ['All', ...new Set(GALLERY_IMAGES.map((i) => i.category))];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);
  const filtered = filter === 'All' ? GALLERY_IMAGES : GALLERY_IMAGES.filter((i) => i.category === filter);

  return (
    <>
      <SEO title="Gallery" path="/gallery" />

      <section className="relative min-h-[35vh] flex items-end bg-navy pt-[7.5rem] sm:pt-32">
        <div className="container-wide pb-12 pt-28">
          <p className="section-label text-gold mb-3">Gallery</p>
          <h1 className="font-display text-3xl sm:text-4xl text-white font-medium">Campus Life in Pictures</h1>
        </div>
      </section>

      <section className="section">
        <div className="container-wide">
          <div className="flex flex-wrap gap-2 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2.5 min-h-[44px] rounded-lg text-sm font-medium capitalize ${
                  filter === cat ? 'bg-navy text-white' : 'bg-white border border-black/[0.08] text-muted'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((img, i) => (
              <FadeUp key={img.src + i} delay={i * 30}>
                <button
                  onClick={() => setLightbox(img)}
                  className="w-full aspect-[4/3] rounded-xl overflow-hidden border border-black/[0.08] text-left"
                >
                  <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" />
                </button>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-navy/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-5 right-5 text-white p-2" onClick={() => setLightbox(null)} aria-label="Close">
            <X className="w-6 h-6" />
          </button>
          <img src={lightbox.src} alt={lightbox.alt} className="max-w-full max-h-[85vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}
