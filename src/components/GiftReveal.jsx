import { useState } from 'react';
import { Gift, Heart, Sparkles } from 'lucide-react';
import LoveChocolate from './LoveChocolate.jsx';
import TeddyChat from './TeddyChat.jsx';

const flowers = [
  { emoji: '🌹', name: 'Mawar', meaning: 'Cinta yang tulus dan rasa kagum yang tak pernah pudar.' },
  { emoji: '🏵️', name: 'Anyelir', meaning: 'Rasa terima kasih dan kagum atas semua kebaikanmu.' },
  { emoji: '🌷', name: 'Tulip', meaning: 'Harapan baru dan kebahagiaan yang tumbuh setiap hari.' },
  { emoji: '🌻', name: 'Bunga Matahari', meaning: 'Kehangatanmu selalu jadi cahaya di hari-hariku.' },
  { emoji: '🌼', name: 'Aster', meaning: 'Senyum sederhana dan keceriaan yang menular.' },
  { emoji: '🌺', name: 'Kembang Sepatu', meaning: 'Keindahan dan keberanianmu untuk jadi diri sendiri.' },
  { emoji: '🪻', name: 'Lavender', meaning: 'Semoga hatimu selalu tenang, nyaman, dan penuh damai.' },
  { emoji: '💮', name: 'Edelweis · Bunga Abadi', meaning: 'Kasih yang tetap tumbuh dan bertahan sepanjang waktu.' },
  { emoji: '🌸', name: 'Peoni', meaning: 'Harapan untuk hidup yang penuh keberuntungan dan kebahagiaan.' },
];
const flowerPositions = [
  { left: '7%', top: '33%' }, { left: '22%', top: '12%' }, { left: '39%', top: '4%' },
  { left: '57%', top: '8%' }, { left: '75%', top: '25%' }, { left: '13%', top: '57%' },
  { left: '31%', top: '45%' }, { left: '51%', top: '48%' }, { left: '70%', top: '54%' },
];
const stemAngles = [-37, -27, -18, -9, 0, 9, 18, 27, 37];
const stemHeights = [82, 118, 148, 174, 183, 76, 115, 135, 84];

export default function GiftReveal({ isOpen, openedFlowers, onOpen, onOpenFlower, onRevealAllFlowers }) {
  const [selectedFlower, setSelectedFlower] = useState(null);
  const revealedCount = Object.values(openedFlowers).filter(Boolean).length;
  const allFlowersOpened = revealedCount === flowers.length;

  return (
    <section className={`gift-reveal mx-auto max-w-4xl rounded-[2rem] border border-amber-200/20 bg-gradient-to-br from-[#4b1d5e]/85 via-[#321747]/90 to-[#21102f]/95 p-5 shadow-[0_18px_70px_rgba(192,38,211,.18)] sm:p-8 ${isOpen ? 'gift-is-open' : ''}`}>
      {!isOpen ? (
        <div className="flex min-h-[390px] flex-col items-center justify-center text-center">
          <div className="gift-unopened-halo relative mb-7">
            <button type="button" onClick={onOpen} aria-label="Buka kado kejutan" className="gift-button group relative flex h-32 w-32 items-center justify-center rounded-[2rem] border border-amber-100/50 bg-gradient-to-br from-amber-200 via-pink-400 to-fuchsia-600 text-white shadow-[0_0_55px_rgba(236,72,153,.42)] transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200">
              <span className="gift-ribbon-v" />
              <span className="gift-ribbon-h" />
              <Gift className="relative z-10 h-14 w-14 drop-shadow-lg" />
              <Sparkles className="absolute -right-4 -top-4 h-7 w-7 text-amber-100" />
            </button>
          </div>
          <p className="text-xs font-bold uppercase tracking-[.28em] text-amber-200">Kejutan kecil, khusus untukmu</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">Buka kado spesialmu</h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-pink-100/70">Di dalamnya ada buket penuh makna, Bear, dan cokelat manis.</p>
          <button type="button" onClick={onOpen} className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-pink-400 to-fuchsia-500 px-6 py-3 text-sm font-bold text-[#30113f] shadow-lg shadow-pink-500/25 transition hover:-translate-y-1 hover:brightness-110">
            <Gift className="h-4 w-4" /> Buka kadonya ✨
          </button>
        </div>
      ) : (
        <div className="gift-reveal-content">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[.3em] text-amber-200">Tadaa, kejutan untukmu!</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Satu buket, banyak pesan 💐</h2>
            <p className="mt-2 text-sm text-pink-100/75">Klik setiap bunga di dalam buket untuk membuka maknanya.</p>
          </div>

          <div className="gift-bouquet-scene relative mx-auto mt-6 h-[285px] w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[.07] to-fuchsia-400/[.08] sm:h-[315px]">
            <span className="gift-glow" />
            {flowers.map((flower, index) => (
              <span key={`stem-${flower.name}`} className="bouquet-stem" style={{ '--stem-angle': `${stemAngles[index]}deg`, '--stem-height': `${stemHeights[index]}px` }} />
            ))}
            <span className="bouquet-bow" aria-hidden="true">🎀</span>
            {flowers.map((flower, index) => (
              <button
                key={flower.name}
                type="button"
                aria-label={`Pilih bunga ${flower.name}${openedFlowers[index] ? ', makna sudah dibuka' : ', ketuk untuk membuka makna'}`}
                aria-pressed={selectedFlower === index}
                onClick={() => { setSelectedFlower(index); onOpenFlower(index); }}
                className={`bouquet-flower ${openedFlowers[index] ? 'bouquet-flower-opened' : ''} ${selectedFlower === index ? 'bouquet-flower-selected' : ''}`}
                style={{ left: flowerPositions[index].left, top: flowerPositions[index].top, animationDelay: `${index * 70}ms` }}
              >
                <span aria-hidden="true">{flower.emoji}</span>
                {openedFlowers[index] && <Sparkles className="absolute -right-1 -top-1 h-3.5 w-3.5 text-amber-200" />}
              </button>
            ))}
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[.2em] text-pink-100/60">Satu buket · {flowers.length} bunga penuh makna</span>
          </div>

          <div className="flower-meaning-bubble mx-auto mt-3 min-h-[82px] max-w-2xl rounded-2xl border border-pink-200/15 bg-white/[.055] px-4 py-3 text-center" aria-live="polite">
            {selectedFlower === null ? (
              <p className="pt-2 text-sm text-pink-100/65">Ketuk salah satu bunga di buket untuk membuka pesannya.</p>
            ) : (
              <>
                <p className="text-sm font-bold text-amber-100">{flowers[selectedFlower].emoji} {flowers[selectedFlower].name}</p>
                <p className="mt-1 text-sm leading-relaxed text-pink-50">{flowers[selectedFlower].meaning}</p>
              </>
            )}
          </div>

          <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
            <p className="text-xs text-pink-100/55">{revealedCount} dari {flowers.length} makna bunga terbuka</p>
            <button type="button" onClick={() => { onRevealAllFlowers(); setSelectedFlower(0); }} disabled={allFlowersOpened} className="rounded-full border border-pink-200/20 bg-pink-300/10 px-4 py-2 text-xs font-bold text-pink-100 transition hover:bg-pink-300/20 disabled:cursor-default disabled:opacity-50">
              {allFlowersOpened ? 'Semua makna sudah terbuka ✨' : 'Buka semua makna'}
            </button>
          </div>

          {allFlowersOpened && (
            <div className="bouquet-blessing mt-4 rounded-2xl border border-amber-200/30 bg-gradient-to-r from-amber-200/10 via-pink-300/15 to-fuchsia-300/10 p-4 text-center">
              <Sparkles className="mx-auto mb-2 h-5 w-5 text-amber-200" />
              <p className="font-display text-base font-bold text-amber-100">Semua bunga ini punya satu pesan yang sama:</p>
              <p className="mt-1 text-sm text-pink-50">Kamu pantas menerima semua hal indah di dunia. 💖</p>
            </div>
          )}

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <TeddyChat />
            <LoveChocolate />
          </div>
          <p className="mx-auto mt-5 flex max-w-xl items-center justify-center gap-2 text-center text-xs text-pink-100/65"><Heart className="h-3.5 w-3.5 shrink-0 text-pink-300" />Setiap hadiah ini kupilih dengan satu doa baik untukmu.</p>
        </div>
      )}
    </section>
  );
}
