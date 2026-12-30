import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clapperboard, Pause, Play, SkipForward, Sparkles, X } from 'lucide-react';
import MemoryArt from './MemoryArt.jsx';
import NameConstellation from './NameConstellation.jsx';

function makeScenes({ partnerName, wish, polaroids, futureLetter }) {
  return [
    {
      title: 'Semuanya dimulai dari satu harapan',
      narration: `Tiga... dua... satu. Selamat ulang tahun, ${partnerName}. Malam ini, semua cahaya kecil ini punya satu tujuan: merayakan kamu.`,
      type: 'countdown',
    },
    {
      title: 'Satu kue, tiga cahaya kecil',
      narration: 'Pejamkan mata sejenak. Tarik napas, simpan harapan terbaikmu, lalu biarkan cahaya lilin mengantar doa itu ke langit.',
      type: 'cake',
    },
    {
      title: 'Setiap hadiah menyimpan doa',
      narration: 'Ada bunga yang menyimpan makna, Bear yang siap mendengarkan, dan cokelat kecil untuk mengingatkanmu: semoga hidupmu selalu manis.',
      type: 'gifts',
    },
    {
      title: 'Tiga potongan waktu yang ingin disimpan',
      narration: 'Dari tawa sederhana sampai hari-hari istimewa, semoga selalu ada banyak alasan untuk tersenyum dan banyak cerita baik yang menunggu.',
      type: 'memories',
    },
    {
      title: 'Sebuah surat melintasi waktu',
      narration: 'Untuk Uun di masa depan: kamu sudah berjalan sejauh ini. Tetap lembut, tetap percaya. Kamu sedang tumbuh dengan indah.',
      type: 'letter',
      text: futureLetter,
    },
    {
      title: 'Satu rasi, satu nama',
      narration: `${partnerName}, semoga semua hal baik menemukan jalan pulang kepadamu. Selamat ulang tahun, cahaya kunci syurga.`,
      type: 'constellation',
      wish,
    },
  ];
}

function FilmScene({ scene, partnerName, polaroids }) {
  if (scene.type === 'countdown') {
    return <div className="film-countdown" aria-label="Hitung mundur tiga, dua, satu"><span>3</span><span>2</span><span>1</span><Sparkles className="film-countdown-spark h-7 w-7 text-amber-200" /></div>;
  }
  if (scene.type === 'cake') {
    return <div className="film-cake" aria-hidden="true"><span className="film-cake-flames">🕯️ 🕯️ 🕯️</span><span className="film-cake-top" /><span className="film-cake-bottom"><span>♡</span><span>✦</span><span>♡</span></span><span className="film-cake-plate" /></div>;
  }
  if (scene.type === 'gifts') {
    return <div className="film-gifts" aria-label="Buket bunga, Bear, dan cokelat"><span>💐</span><span>🧸</span><span>🍫</span><i /><i /><i /></div>;
  }
  if (scene.type === 'memories') {
    return <div className="film-memory-strip">
      {polaroids.slice(0, 3).map((memory, index) => (
        <div key={memory.caption} className={`film-polaroid film-polaroid-${index}`}>
          <MemoryArt memory={memory} className="film-memory-art" />
          <p className="mt-2 truncate font-hand text-sm text-[#39223a]">{memory.caption}</p>
        </div>
      ))}
    </div>;
  }
  if (scene.type === 'letter') {
    return <div className="film-letter"><Sparkles className="mx-auto mb-3 h-6 w-6 text-amber-500" /><p className="font-hand text-xl leading-relaxed text-[#48233f]">{scene.text}</p><p className="mt-4 text-right text-xs font-bold uppercase tracking-widest text-rose-500">Untuk {partnerName}, dari masa depan</p></div>;
  }
  return <div className="film-finale"><p className="mb-3 font-hand text-xl text-pink-100">{scene.wish ? `“${scene.wish}”` : 'Semoga semua harapanmu menjadi nyata.'}</p><NameConstellation /></div>;
}

export default function MemoryFilm({ partnerName, wish, polaroids, futureLetter, onClose, onVoiceStart, onVoiceEnd }) {
  const scenes = makeScenes({ partnerName, wish, polaroids, futureLetter });
  const [sceneIndex, setSceneIndex] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [finished, setFinished] = useState(false);
  const tokenRef = useRef(0);
  const timeoutRef = useRef(null);
  const scene = scenes[sceneIndex];

  useEffect(() => {
    if (sceneIndex >= scenes.length) {
      setFinished(true);
      setSpeaking(false);
      onVoiceEnd?.();
      return undefined;
    }
    setFinished(false);
    const token = ++tokenRef.current;
    let fallbackTimer;
    const advance = () => {
      if (token !== tokenRef.current) return;
      clearTimeout(fallbackTimer);
      setSpeaking(false);
      timeoutRef.current = setTimeout(() => setSceneIndex((index) => index + 1), 950);
    };
    if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(scene.narration);
      utterance.lang = 'id-ID';
      utterance.rate = .9;
      utterance.pitch = 1.04;
      utterance.onend = advance;
      utterance.onerror = advance;
      onVoiceStart?.();
      setSpeaking(true);
      window.speechSynthesis.speak(utterance);
      fallbackTimer = setTimeout(advance, 11000);
    } else {
      fallbackTimer = setTimeout(advance, 6500);
    }
    return () => {
      clearTimeout(fallbackTimer);
      clearTimeout(timeoutRef.current);
    };
  }, [sceneIndex, scenes.length, scene?.narration, onVoiceEnd, onVoiceStart]);

  useEffect(() => () => {
    tokenRef.current += 1;
    clearTimeout(timeoutRef.current);
    window.speechSynthesis?.cancel();
    onVoiceEnd?.();
  }, []);

  const goNext = () => {
    tokenRef.current += 1;
    clearTimeout(timeoutRef.current);
    setSpeaking(false);
    window.speechSynthesis?.cancel();
    setSceneIndex((index) => Math.min(index + 1, scenes.length));
  };

  const replay = () => {
    tokenRef.current += 1;
    window.speechSynthesis?.cancel();
    setSceneIndex(0);
    setFinished(false);
  };

  const stopNarration = () => {
    tokenRef.current += 1;
    window.speechSynthesis?.cancel();
    setSpeaking(false);
    onVoiceEnd?.();
  };

  const replayNarration = () => {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return;
    tokenRef.current += 1;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(scene.narration);
    utterance.lang = 'id-ID';
    utterance.rate = .9;
    utterance.pitch = 1.04;
    utterance.onend = () => { setSpeaking(false); onVoiceEnd?.(); };
    utterance.onerror = () => { setSpeaking(false); onVoiceEnd?.(); };
    setSpeaking(true);
    onVoiceStart?.();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="memory-film-overlay" role="dialog" aria-modal="true" aria-label="Film kenangan untuk Uun">
      <div className="memory-film-stars" aria-hidden="true" />
      <button type="button" onClick={onClose} aria-label="Tutup film kenangan" className="memory-film-close"><X className="h-5 w-5" /></button>
      <div className="memory-film-shell">
        <div className="memory-film-topline"><Clapperboard className="h-4 w-4 text-amber-200" /><span>FILM KENANGAN · KHUSUS UNTUK UUN</span><span className="memory-film-time">{finished ? '♡' : `${sceneIndex + 1} / ${scenes.length}`}</span></div>
        <div className="memory-film-progress" aria-hidden="true"><span style={{ width: `${finished ? 100 : ((sceneIndex + 1) / scenes.length) * 100}%` }} /></div>
        {finished ? (
          <div className="memory-film-finished">
            <Sparkles className="mx-auto h-10 w-10 text-amber-200" />
            <h2 className="mt-4 font-display text-3xl font-bold text-white">Semua cahaya kembali kepadamu, Uun.</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-pink-100/70">Simpan film kecil ini di hati. Semoga setiap tahun membawamu makin dekat pada semua hal baik yang kamu impikan.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={replay} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-5 py-3 text-sm font-bold text-pink-50"><Play className="h-4 w-4" /> Putar lagi</button>
              <button type="button" onClick={onClose} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-200 to-pink-400 px-5 py-3 text-sm font-bold text-[#30113f]">Kembali ke kejutan <ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        ) : (
          <div key={sceneIndex} className="memory-film-scene">
            <p className="memory-film-kicker">ADEGAN {String(sceneIndex + 1).padStart(2, '0')}</p>
            <h2 className="memory-film-title">{scene.title}</h2>
            <div className={`memory-film-art memory-film-art-${scene.type}`}><FilmScene scene={scene} partnerName={partnerName} polaroids={polaroids} /></div>
            <p className="memory-film-narration" aria-live="polite">{scene.narration}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={speaking ? stopNarration : replayNarration} disabled={!('speechSynthesis' in window)} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-4 py-2.5 text-xs font-bold text-pink-50 disabled:opacity-40">
                {speaking ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}{speaking ? 'Hentikan narasi' : 'Putar narasi'}
              </button>
              <button type="button" onClick={goNext} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-200 to-pink-400 px-5 py-2.5 text-xs font-bold text-[#30113f]">Lanjut adegan <SkipForward className="h-4 w-4" /></button>
            </div>
          </div>
        )}
        <p className="memory-film-footer">Dibuat dengan sepenuh hati untuk {partnerName}</p>
      </div>
    </div>
  );
}
