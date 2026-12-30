import { useEffect, useState } from 'react';
import { Download, MailOpen, MoonStar, Sparkles, Volume2, VolumeX } from 'lucide-react';

function saveLetterCard(partnerName, text) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const gradient = ctx.createLinearGradient(0, 0, 900, 1500);
  gradient.addColorStop(0, '#341547');
  gradient.addColorStop(.6, '#1d1231');
  gradient.addColorStop(1, '#0b1024');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 1500);
  const glow = ctx.createRadialGradient(600, 250, 20, 600, 250, 650);
  glow.addColorStop(0, 'rgba(253,230,138,.28)');
  glow.addColorStop(1, 'rgba(253,230,138,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1200, 900);
  ctx.strokeStyle = 'rgba(253,230,138,.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(45, 45, 1110, 1410, 42);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fde68a';
  ctx.font = '700 30px Arial';
  ctx.fillText('SURAT KECIL MELINTASI WAKTU', 600, 150);
  ctx.fillStyle = '#fff7ed';
  ctx.font = '700 68px Georgia';
  ctx.fillText(`Untuk ${partnerName} di masa depan`, 600, 275);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fff1f7';
  ctx.font = 'italic 34px Georgia';
  let y = 410;
  for (const paragraph of text.split('\n')) {
    if (!paragraph.trim()) { y += 25; continue; }
    let line = '';
    for (const word of paragraph.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (ctx.measureText(next).width > 910 && line) {
        ctx.fillText(line, 145, y);
        line = word;
        y += 49;
        if (y > 1250) break;
      } else line = next;
    }
    if (line && y <= 1250) ctx.fillText(line, 145, y);
    y += 60;
    if (y > 1250) break;
  }
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f9a8d4';
  ctx.font = '600 28px Arial';
  ctx.fillText('Kamu sedang tumbuh dengan indah. Tetap percaya.', 600, 1350);
  const link = document.createElement('a');
  link.download = `surat-uun-untuk-masa-depan.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export default function FutureLetter({ partnerName, text, onVoiceStart, onVoiceEnd }) {
  const [starLanded, setStarLanded] = useState(false);
  const [opened, setOpened] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => {
    window.speechSynthesis?.cancel();
    onVoiceEnd?.();
  }, []);

  const speakLetter = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      onVoiceEnd?.();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = .88;
    utterance.pitch = 1.08;
    utterance.onend = () => { setSpeaking(false); onVoiceEnd?.(); };
    utterance.onerror = () => { setSpeaking(false); onVoiceEnd?.(); };
    setSpeaking(true);
    onVoiceStart?.();
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <section className="future-letter-card mx-auto mt-7 w-full max-w-2xl overflow-hidden rounded-[2rem] border border-amber-100/20 bg-gradient-to-br from-[#181128]/95 via-[#241439]/95 to-[#311645]/95 p-5 text-center shadow-[0_20px_80px_rgba(0,0,0,.3)] sm:p-8">
      <div className="future-letter-sky relative mx-auto flex h-28 max-w-lg items-center justify-center overflow-hidden rounded-2xl border border-white/[.07] bg-[#100c20]/60">
        <span className="future-falling-star" aria-hidden="true" onAnimationEnd={(event) => { if (event.target === event.currentTarget) setStarLanded(true); }}><Sparkles className="h-7 w-7 fill-amber-100 text-amber-100" /></span>
        <span className="future-star-glow" aria-hidden="true" />
        {starLanded && !opened && (
          <button type="button" onClick={() => setOpened(true)} aria-label="Sentuh amplop bintang untuk membuka surat dari Uun di masa depan" className="future-envelope-button relative z-10 inline-flex items-center gap-3 rounded-full border border-amber-100/30 bg-gradient-to-r from-amber-100/15 to-pink-300/15 px-5 py-3 text-amber-100 shadow-[0_0_35px_rgba(253,230,138,.16)] transition hover:scale-105 hover:bg-amber-100/20">
            <MailOpen className="h-6 w-6" />
            <span className="text-left"><strong className="block text-sm">Ada surat untuk Uun</strong><small className="text-[11px] text-pink-100/70">Sentuh amplop bercahaya ini</small></span>
          </button>
        )}
        {!starLanded && <p className="relative z-10 text-xs font-medium tracking-wide text-amber-100/75">Bintang dari masa depan sedang mendekat…</p>}
        {opened && <div className="future-envelope-opened relative z-10 flex items-center gap-2 text-amber-100"><MailOpen className="h-7 w-7" /><Sparkles className="h-4 w-4" /></div>}
      </div>
      <div className="mt-5 flex items-center justify-center gap-2 text-amber-200"><MoonStar className="h-4 w-4" /><p className="text-[10px] font-bold uppercase tracking-[.26em]">Dari Uun, untuk Uun di masa depan</p></div>
      <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">Sebuah pesan melintasi waktu</h3>
      {!opened ? (
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-pink-100/65">Ada kata-kata hangat yang menunggu di dalam amplop itu. Buka saat bintangnya tiba.</p>
      ) : (
        <div className="future-letter-paper mx-auto mt-5 max-w-xl rounded-2xl border border-amber-100/25 bg-gradient-to-br from-[#fff7ed] to-[#fce7f3] px-5 py-6 text-left text-[#48233f] shadow-[0_12px_42px_rgba(0,0,0,.2)] sm:px-8 sm:py-8">
          <p className="mb-4 font-display text-xl font-bold text-[#7c315e]">Untuk {partnerName} di masa depan,</p>
          <p className="whitespace-pre-line font-hand text-lg leading-relaxed sm:text-xl">{text}</p>
          <Sparkles className="ml-auto mt-4 h-5 w-5 text-amber-500" />
        </div>
      )}
      {opened && (
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={speakLetter} className="inline-flex items-center gap-2 rounded-full border border-pink-200/20 bg-white/[.06] px-4 py-2.5 text-xs font-bold text-pink-50 transition hover:bg-white/10">
            {speaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}{speaking ? 'Hentikan bacaan' : 'Dengarkan surat'}
          </button>
          <button type="button" onClick={() => saveLetterCard(partnerName, text)} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-200 to-pink-300 px-4 py-2.5 text-xs font-bold text-[#2d1538] transition hover:-translate-y-0.5">
            <Download className="h-4 w-4" /> Simpan kenangan
          </button>
        </div>
      )}
    </section>
  );
}
