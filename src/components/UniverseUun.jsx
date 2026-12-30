import { useRef, useState } from 'react';
import { KeyRound, LockKeyhole, Sparkles, Star, X } from 'lucide-react';
import MemoryArt from './MemoryArt.jsx';

const STAR_NOTES = [
  { x: '16%', y: '28%', text: 'Senyummu selalu membuat hari biasa terasa istimewa.' },
  { x: '82%', y: '25%', text: 'Semoga semua kebaikan yang kamu beri kembali kepadamu.' },
  { x: '12%', y: '70%', text: 'Kamu boleh tumbuh pelan-pelan. Kamu tetap berharga.' },
  { x: '86%', y: '69%', text: 'Di mana pun kamu melangkah, semoga selalu ada cahaya.' },
];

export default function UniverseUun({ partnerName, polaroids, wish, onClose, onUnlock }) {
  const [rotation, setRotation] = useState(-8);
  const [selectedStar, setSelectedStar] = useState(null);
  const [unlocked, setUnlocked] = useState(false);
  const dragRef = useRef(null);

  const startDrag = (event) => {
    if (event.target.closest('.universe-star-button, .universe-key-button, .universe-close')) return;
    dragRef.current = { x: event.clientX, rotation };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event) => {
    if (!dragRef.current) return;
    const delta = event.clientX - dragRef.current.x;
    setRotation(dragRef.current.rotation + delta * .42);
  };

  const stopDrag = () => { dragRef.current = null; };

  const openGate = () => {
    if (unlocked) return;
    setUnlocked(true);
    setSelectedStar(null);
    onUnlock?.();
  };

  return (
    <div className="universe-overlay" role="dialog" aria-modal="true" aria-label={`Semesta kejutan untuk ${partnerName}`}>
      <div className="universe-nebula" aria-hidden="true" />
      {unlocked && <div className="universe-fireworks" aria-hidden="true"><span /><span /><span /></div>}
      <button type="button" onClick={onClose} className="universe-close" aria-label="Tutup Semesta Uun"><X className="h-5 w-5" /></button>
      <main className="universe-content">
        <p className="universe-eyebrow"><Sparkles className="h-4 w-4" /> SEBUAH SEMESTA KECIL UNTUKMU</p>
        <h2 className="universe-heading">Semesta <span>Uun</span></h2>
        <p className="universe-instruction">Geser untuk memutar kenangan. Sentuh bintang untuk membaca pesannya.</p>

        <div
          className="universe-stage"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={stopDrag}
          onPointerCancel={stopDrag}
          style={{ '--universe-turn': `${rotation}deg` }}
        >
          <div className="universe-orbit universe-orbit-one" aria-hidden="true" />
          <div className="universe-orbit universe-orbit-two" aria-hidden="true" />
          <div className="universe-memory-orbit">
            {polaroids.slice(0, 3).map((memory, index) => (
              <figure key={memory.caption} className={`universe-memory universe-memory-${index}`}>
                <MemoryArt memory={memory} className="universe-memory-art" />
                <figcaption>{memory.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="universe-core-glow" aria-hidden="true" />
          <svg className="universe-uun-map" viewBox="0 0 300 130" aria-label="Rasi UUN tersusun dari bintang" role="img">
            <path pathLength="1" d="M24 20 L24 72 Q24 108 55 108 Q86 108 86 72 L86 20" />
            <path pathLength="1" d="M112 20 L112 72 Q112 108 143 108 Q174 108 174 72 L174 20" />
            <path pathLength="1" d="M201 108 L201 20 L274 108 L274 20" />
            {[[24,20],[24,72],[55,108],[86,72],[86,20],[112,20],[112,72],[143,108],[174,72],[174,20],[201,108],[201,20],[237,64],[274,108],[274,20]].map(([cx, cy], index) => (
              <circle key={index} cx={cx} cy={cy} r={index % 3 === 0 ? 3.4 : 2.5} style={{ animationDelay: `${index * 70}ms` }} />
            ))}
          </svg>
          {STAR_NOTES.map((note, index) => (
            <button
              key={note.text}
              type="button"
              className={`universe-star-button ${selectedStar === index ? 'universe-star-selected' : ''}`}
              style={{ left: note.x, top: note.y, '--star-delay': `${index * 220}ms` }}
              onClick={() => setSelectedStar((current) => current === index ? null : index)}
              aria-label={`Bintang ${index + 1}: ${note.text}`}
              aria-pressed={selectedStar === index}
            ><Star className="h-5 w-5 fill-current" /></button>
          ))}
          {selectedStar !== null && <div className="universe-star-message" role="status"><Sparkles className="h-4 w-4 shrink-0 text-amber-200" />{STAR_NOTES[selectedStar].text}</div>}
        </div>

        {!unlocked ? (
          <button type="button" onClick={openGate} className="universe-key-button"><span className="universe-key-orb"><KeyRound className="h-6 w-6" /></span><span><strong>Buka pintu cahaya</strong><small>Ketuk kunci untuk membaca pesan terakhir</small></span><LockKeyhole className="ml-2 h-4 w-4 opacity-65" /></button>
        ) : (
          <section className="universe-final-message" aria-live="polite">
            <Sparkles className="mx-auto h-6 w-6 text-amber-200" />
            <p className="mt-3 text-[10px] font-bold uppercase tracking-[.28em] text-pink-200">Untukmu, sekarang dan nanti</p>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-white">{partnerName}, semoga harapanmu menemukan jalannya.</h3>
            {wish && <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-amber-100">“{wish}”</p>}
            <p className="mt-3 font-hand text-xl text-pink-100">Kamu adalah cahaya yang selalu layak dirayakan.</p>
          </section>
        )}
        <p className="universe-footer">Untuk keluar dari semesta, tekan tombol × di sudut layar.</p>
      </main>
    </div>
  );
}
