import { Heart } from 'lucide-react';

export default function ReasonsSection({ reasons, flippedCards, onToggleCard, onSetAllCards, onAllMessagesOpened }) {
  const allRevealed = Object.values(flippedCards).filter(Boolean).length === reasons.length;

  return (
    <section className="space-y-8">
      <div className="text-center">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Hal yang Aku Suka Darimu
        </h2>
        <p className="text-sm text-slate-500 mt-1">{Object.values(flippedCards).filter(Boolean).length} dari {reasons.length} pesan sudah dibuka ✨</p>
      </div>
      <div className="mb-5 text-center">
        <button
          type="button"
          onClick={() => {
            onSetAllCards(!allRevealed);
            if (!allRevealed) onAllMessagesOpened();
          }}
          className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-pink-100 transition hover:bg-white/10"
        >
          {allRevealed ? 'Tutup semua pesan' : 'Buka semua pesan'}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {reasons.map((item, index) => {
          const isFlipped = !!flippedCards[index];
          return (
            <button
              key={index}
              type="button"
              onClick={() => {
                const wasFlipped = !!flippedCards[index];
                onToggleCard(index);
                if (!wasFlipped && Object.values(flippedCards).filter(Boolean).length + 1 === reasons.length) onAllMessagesOpened();
              }}
              aria-label={`${isFlipped ? 'Tutup' : 'Buka'} pesan ${item.front}`}
              className="h-44 w-full perspective-1000 cursor-pointer group text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-300 rounded-2xl"
            >
              <div className={`relative h-full w-full transition-transform duration-500 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                <div className="absolute inset-0 backface-hidden glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-md group-hover:shadow-rose-200/60 transition">
                  <Heart className="h-8 w-8 text-rose-400 fill-rose-100 mb-3 group-hover:scale-110 transition-transform" />
                  <span className="font-display text-xl font-bold text-pink-100">{item.front}</span>
                  <span className="text-xs text-slate-400 mt-2">Ketuk untuk membuka</span>
                </div>
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white p-6 flex items-center justify-center text-center shadow-lg">
                  <p className="text-sm sm:text-base leading-relaxed font-medium">{item.back}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
