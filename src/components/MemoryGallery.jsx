import { useState } from 'react';
import { Camera, Heart, RotateCcw } from 'lucide-react';
import MemoryArt from './MemoryArt.jsx';

export default function MemoryGallery({ polaroids }) {
  const [openedCards, setOpenedCards] = useState({});
  if (!polaroids.length) return null;

  return (
    <section className="memory-gallery mx-auto w-full max-w-5xl text-center">
      <div className="mb-7">
        <Camera className="mx-auto mb-2 h-7 w-7 text-rose-300" />
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Galeri Kenangan Manis</h2>
        <p className="mt-1 text-sm text-pink-100/60">Tiga kenangan kecil, masing-masing punya pesan untukmu.</p>
      </div>

      <div className="memory-row flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-5 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0" onTouchStart={(event) => event.stopPropagation()} onTouchEnd={(event) => event.stopPropagation()}>
        {polaroids.slice(0, 3).map((memory, index) => {
          const isOpen = !!openedCards[index];
          return (
            <button
              key={memory.caption}
              type="button"
              onClick={() => setOpenedCards((current) => ({ ...current, [index]: !current[index] }))}
              aria-label={isOpen ? `Tutup pesan ${memory.caption}` : `Buka pesan ${memory.caption}`}
              aria-pressed={isOpen}
              style={{ animationDelay: `${index * 180}ms` }}
              className={`memory-polaroid memory-row-card snap-center shrink-0 rounded-xl bg-[#fffaf5] p-3 pb-5 text-left text-slate-800 shadow-[0_20px_48px_rgba(0,0,0,.28)] transition focus-visible:outline focus-visible:outline-4 focus-visible:outline-pink-300 ${index === 0 ? '-rotate-2' : index === 1 ? 'rotate-1' : 'rotate-2'}`}
            >
              <div className={`memory-flip-inner relative aspect-[4/5] transition-transform duration-700 ${isOpen ? '[transform:rotateY(180deg)]' : ''}`}>
                <div className="memory-photo-face absolute inset-0">
                  <MemoryArt memory={memory} className="memory-front-art rounded-lg" />
                  <div className="flex h-[3.7rem] flex-col justify-end px-2 pt-2">
                    <p className="truncate font-hand text-xl leading-tight text-slate-800">{memory.caption}</p>
                    <p className="text-[10px] uppercase tracking-[.16em] text-slate-500">{memory.date}</p>
                  </div>
                </div>
                <div className="memory-note-face absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-gradient-to-br from-rose-100 via-pink-50 to-amber-100 p-4 text-center">
                  <Heart className="mb-3 h-7 w-7 fill-rose-400 text-rose-400" />
                  <p className="font-hand text-xl leading-relaxed text-rose-900">{memory.message || 'Satu kenangan kecil yang selalu bikin aku tersenyum.'}</p>
                  <p className="mt-4 text-[9px] font-bold uppercase tracking-[.18em] text-rose-500">{memory.caption}</p>
                </div>
              </div>
              <span className="mt-3 inline-flex w-full items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-[.13em] text-rose-400">
                {isOpen ? <><RotateCcw className="h-3 w-3" /> Ketuk untuk balik</> : 'Ketuk untuk buka pesan'}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-pink-100/45 sm:hidden">Geser deretan polaroid untuk melihat ketiganya</p>
    </section>
  );
}
