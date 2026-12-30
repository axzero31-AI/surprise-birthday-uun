import { DoorOpen, KeyRound, Sparkles } from 'lucide-react';
import { useState } from 'react';
import useMusicLevel from '../hooks/useMusicLevel.js';

export default function NameConstellation({ musicRef, musicOn }) {
  const musicLevel = useMusicLevel(musicRef, musicOn);
  const [secretOpen, setSecretOpen] = useState(false);
  return (
    <section className="name-constellation mx-auto mt-5 w-full max-w-xl rounded-3xl border border-amber-200/20 bg-gradient-to-br from-[#160d27]/90 via-[#26133a]/85 to-[#321747]/80 px-4 py-5 text-center sm:px-8 sm:py-7" style={{ '--music-glow': `${6 + musicLevel * 30}px` }} aria-labelledby="name-constellation-title">
      <p className="text-[10px] font-bold uppercase tracking-[.32em] text-pink-200">Satu rasi, satu nama</p>
      <svg className="uun-star-map mx-auto mt-3 h-auto w-full max-w-[390px] overflow-visible" viewBox="0 0 300 130" role="img" aria-labelledby="uun-star-map-title">
        <title id="uun-star-map-title">Rasi bintang yang membentuk UUN</title>
        <path className="uun-constellation-path uun-path-one" pathLength="1" d="M24 20 L24 72 Q24 108 55 108 Q86 108 86 72 L86 20" />
        <path className="uun-constellation-path uun-path-two" pathLength="1" d="M112 20 L112 72 Q112 108 143 108 Q174 108 174 72 L174 20" />
        <path className="uun-constellation-path uun-path-three" pathLength="1" d="M201 108 L201 20 L274 108 L274 20" />
        {[[24,20],[24,72],[55,108],[86,72],[86,20],[112,20],[112,72],[143,108],[174,72],[174,20],[201,108],[201,20],[237,64],[274,108],[274,20]].map(([cx, cy], index) => (
          <circle key={index} className="uun-star-node" style={{ animationDelay: `${.5 + index * .09}s` }} cx={cx} cy={cy} r={index % 3 === 0 ? 3.5 : 2.6} />
        ))}
      </svg>
      <div className="name-constellation-copy mt-3">
        <h3 id="name-constellation-title" className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Untuk Uun</h3>
        <p className="mt-1 font-display text-base font-extrabold tracking-wide text-pink-50 sm:text-lg">Nurul Miftahul Jannah</p>
        <button type="button" className="heaven-symbol mx-auto mt-3 cursor-pointer" onClick={() => setSecretOpen((open) => !open)} aria-expanded={secretOpen} aria-label={secretOpen ? 'Tutup pesan rahasia' : 'Gunakan kunci untuk membuka pesan rahasia'}>
          <span className={`heaven-portal ${secretOpen ? 'heaven-portal-open' : ''}`}><DoorOpen className="h-8 w-8 text-amber-100" /></span>
          <KeyRound className={`heaven-key h-7 w-7 text-amber-200 ${secretOpen ? 'heaven-key-used' : ''}`} />
          <Sparkles className="heaven-spark heaven-spark-one h-4 w-4 text-white" />
          <Sparkles className="heaven-spark heaven-spark-two h-3 w-3 text-pink-200" />
        </button>
        <p className="mt-1 text-[9px] font-bold uppercase tracking-[.3em] text-pink-200/65">Arti nama</p>
        <p className="meaning-glow mt-1 font-display text-base font-extrabold text-amber-100 sm:text-lg">Cahaya kunci syurga</p>
        <div className={`secret-key-message ${secretOpen ? 'secret-key-message-open' : ''}`} aria-live="polite">
          <Sparkles className="h-4 w-4 shrink-0 text-amber-200" />
          <p>Dan di antara semua cahaya, senyummu selalu jadi rumah yang ingin kutuju.</p>
        </div>
      </div>
    </section>
  );
}
