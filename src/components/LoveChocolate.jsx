import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function LoveChocolate() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="love-chocolate-card rounded-3xl border border-rose-200/15 bg-gradient-to-br from-rose-200/[.08] to-fuchsia-400/[.07] p-5 text-center">
      <p className="font-display text-lg font-bold text-white">Cokelat penuh cinta</p>
      <p className="mt-1 text-xs text-pink-100/65">Ada yang manis di dalamnya...</p>
      <button type="button" onClick={() => setIsOpen((open) => !open)} aria-expanded={isOpen} className="love-chocolate-button mx-auto mt-3 flex min-h-32 w-full max-w-52 flex-col items-center justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200">
        <span className="relative flex h-[5.5rem] w-[5.5rem] items-center justify-center">
          <Heart className={`chocolate-heart absolute h-[5.5rem] w-[5.5rem] ${isOpen ? 'chocolate-heart-open' : ''}`} fill="currentColor" strokeWidth={1.1} />
          {!isOpen ? <span className="relative z-10 text-xs font-black uppercase tracking-widest text-amber-100">Buka</span> : <span className="chocolate-pieces relative z-10 grid grid-cols-2 gap-0.5 text-xl">{['🍫', '🍬', '🍫', '🍬'].map((piece, index) => <span key={index}>{piece}</span>)}</span>}
        </span>
        <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-pink-100">{isOpen ? <><Sparkles className="h-3.5 w-3.5 text-amber-200" /> Cokelatnya buat kamu!</> : 'Ketuk hati untuk membuka'}</span>
      </button>
      {isOpen && <p className="mt-2 text-[11px] text-pink-100/55">Semoga harimu selalu semanis ini 🤎</p>}
    </section>
  );
}
