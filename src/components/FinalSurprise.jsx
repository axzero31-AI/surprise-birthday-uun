import { Check, Clapperboard, Download, Gift, LockKeyhole, Orbit, Sparkles, Star } from 'lucide-react';
import HeartMemoryCollage from './HeartMemoryCollage.jsx';
import NameConstellation from './NameConstellation.jsx';
import FutureLetter from './FutureLetter.jsx';

function saveBirthdayCard(partnerName, wish) {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1500;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const background = ctx.createLinearGradient(0, 0, 900, 1500);
  background.addColorStop(0, '#351247');
  background.addColorStop(.55, '#21102f');
  background.addColorStop(1, '#100b20');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const halo = ctx.createRadialGradient(600, 520, 20, 600, 520, 650);
  halo.addColorStop(0, 'rgba(244,114,182,.28)');
  halo.addColorStop(1, 'rgba(192,132,252,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = 'rgba(253,230,138,.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(48, 48, 1104, 1404, 48);
  ctx.stroke();
  for (let i = 0; i < 75; i += 1) {
    const x = (i * 197 + 71) % 1200;
    const y = (i * 313 + 89) % 1500;
    ctx.globalAlpha = .3 + (i % 5) * .12;
    ctx.fillStyle = i % 3 === 0 ? '#f9a8d4' : '#fff1b8';
    ctx.beginPath();
    ctx.arc(x, y, i % 7 === 0 ? 3.5 : 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fde68a';
  ctx.font = '700 28px Arial';
  ctx.fillText('DARI HATIKU UNTUKMU', 600, 230);
  ctx.fillStyle = '#fff7ed';
  ctx.font = '700 78px Georgia';
  ctx.fillText('Selamat ulang tahun,', 600, 365);
  ctx.fillStyle = '#f9a8d4';
  ctx.font = '700 94px Georgia';
  ctx.fillText(partnerName, 600, 485);
  ctx.fillStyle = '#fde68a';
  ctx.font = '600 32px Arial';
  ctx.fillText('9 Januari 2027', 600, 560);
  ctx.fillStyle = 'rgba(253,230,138,.7)';
  ctx.beginPath();
  ctx.roundRect(130, 650, 940, 500, 30);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.fillStyle = '#fff7ed';
  ctx.font = 'italic 38px Georgia';
  const words = (wish || 'Semoga semua harapanmu menjadi nyata.').split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > 820 && line) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  lines.slice(0, 8).forEach((item, index) => ctx.fillText(item, 190, 735 + index * 54));
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f9a8d4';
  ctx.font = '700 34px Arial';
  ctx.fillText('Untuk Uun, dengan penuh cinta ♡', 600, 1280);
  ctx.fillStyle = '#fef3c7';
  ctx.font = '24px Arial';
  ctx.fillText('Cahaya kunci syurga', 600, 1330);
  const link = document.createElement('a');
  link.download = 'kartu-ulang-tahun-uun.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export default function FinalSurprise({ partnerName, wish, polaroids, futureLetter, wishSaved, flowersOpened, messagesOpened, isOpened, musicOn, musicRef, onVoiceStart, onVoiceEnd, onPlayFilm, onPlayUniverse, onOpen }) {
  const steps = [
    { label: 'Tiup lilin dan simpan satu permohonan', done: wishSaved },
    { label: 'Temukan makna di seluruh bunga', done: flowersOpened },
    { label: 'Buka semua kartu pesan', done: messagesOpened },
  ];
  const completed = steps.filter((step) => step.done).length;
  const unlocked = completed === steps.length;

  return (
    <section className="final-surprise mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-amber-200/20 bg-gradient-to-br from-[#3a174c]/95 via-[#261139]/95 to-[#171026]/95 p-6 text-center shadow-[0_24px_90px_rgba(0,0,0,.35)] sm:p-10">
      {!isOpened ? (
        <>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.7rem] border border-amber-100/30 bg-gradient-to-br from-amber-200/20 to-fuchsia-500/25 text-amber-100 shadow-[0_0_40px_rgba(251,191,36,.12)]">
            {unlocked ? <Gift className="h-10 w-10 finale-gift-icon" /> : <LockKeyhole className="h-9 w-9" />}
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[.3em] text-amber-200">Kejutan terakhir</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Satu kado lagi untuk {partnerName}</h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-pink-100/70">
            {unlocked ? 'Kamu sudah membuka semua momen kecilnya. Siap untuk kejutan terakhir?' : 'Selesaikan tiga momen ini untuk membuka kado pamungkas.'}
          </p>
          <div className="mx-auto mt-7 max-w-lg space-y-2 text-left">
            {steps.map((step) => (
              <div key={step.label} className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${step.done ? 'border-emerald-200/20 bg-emerald-300/[.07] text-emerald-50' : 'border-white/10 bg-white/[.035] text-pink-100/55'}`}>
                <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${step.done ? 'bg-emerald-300/20 text-emerald-200' : 'bg-white/10 text-pink-100/40'}`}>
                  {step.done ? <Check className="h-4 w-4" /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}
                </span>
                {step.label}
              </div>
            ))}
          </div>
          <div className="mx-auto mt-5 h-1.5 max-w-lg overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-pink-400 via-fuchsia-300 to-amber-200 transition-[width] duration-700" style={{ width: `${(completed / steps.length) * 100}%` }} />
          </div>
          <button type="button" disabled={!unlocked} onClick={onOpen} className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-pink-400 to-fuchsia-500 px-7 py-3.5 text-sm font-bold text-[#30113f] shadow-lg shadow-fuchsia-500/20 transition hover:-translate-y-1 hover:brightness-110 disabled:cursor-not-allowed disabled:grayscale disabled:opacity-45 disabled:hover:translate-y-0">
            {unlocked ? <><Sparkles className="h-4 w-4" /> Buka kado pamungkas</> : <><LockKeyhole className="h-4 w-4" /> Kado masih terkunci</>}
          </button>
        </>
      ) : (
        <div className="finale-reveal">
          <div className="finale-stars mx-auto flex w-fit items-center gap-5 text-amber-200">
            <Star className="h-5 w-5 fill-current" />
            <Gift className="h-14 w-14" />
            <Star className="h-5 w-5 fill-current" />
          </div>
          <p className="mt-5 text-xs font-bold uppercase tracking-[.3em] text-amber-200">Dari hatiku untukmu</p>
          <h2 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">Selamat ulang tahun, {partnerName}!</h2>
          <HeartMemoryCollage wish={wish} polaroids={polaroids} />
          <NameConstellation musicRef={musicRef} musicOn={musicOn} />
          <div className="mx-auto mt-6 max-w-xl rounded-2xl border border-amber-200/20 bg-gradient-to-br from-amber-100/[.08] to-pink-300/[.08] p-5 sm:p-7">
            <Sparkles className="mx-auto mb-3 h-5 w-5 text-amber-200" />
            <p className="font-hand text-2xl leading-relaxed text-pink-50 sm:text-3xl">Semoga semua hal baik yang kamu berikan ke dunia, kembali kepadamu berkali-kali lipat.</p>
            <p className="mt-4 text-sm font-semibold text-amber-100">Hari ini, besok, dan di setiap langkahmu. 💖</p>
          </div>
          <button type="button" onClick={() => saveBirthdayCard(partnerName, wish)} className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-100/10 px-5 py-3 text-sm font-bold text-amber-100 transition hover:-translate-y-0.5 hover:bg-amber-100/15">
            <Download className="h-4 w-4" /> Simpan kartu ulang tahun
          </button>
          <div>
            <button type="button" onClick={onPlayFilm} className="mt-3 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-200 via-pink-300 to-fuchsia-400 px-5 py-3 text-sm font-bold text-[#30113f] shadow-[0_10px_35px_rgba(217,70,239,.2)] transition hover:-translate-y-0.5 hover:brightness-110">
              <Clapperboard className="h-4 w-4" /> Putar film kenangan
            </button>
          </div>
          <div>
            <button type="button" onClick={onPlayUniverse} className="mt-3 inline-flex items-center gap-2 rounded-full border border-amber-100/30 bg-[#160d27]/75 px-5 py-3 text-sm font-bold text-amber-100 shadow-[0_0_35px_rgba(253,230,138,.12)] transition hover:-translate-y-0.5 hover:bg-amber-100/10">
              <Orbit className="h-4 w-4" /> Masuk ke Semesta Uun
            </button>
          </div>
          <FutureLetter
            partnerName={partnerName}
            text={futureLetter || 'Semoga kamu selalu ingat bahwa kamu berharga, dicintai, dan sedang tumbuh dengan indah. Tetap percaya pada hal-hal baik.'}
            onVoiceStart={onVoiceStart}
            onVoiceEnd={onVoiceEnd}
          />
          <p className="mt-5 text-xs text-pink-100/55">Kado ini terbuka karena kamu sudah menjelajahi setiap kejutan ✨</p>
        </div>
      )}
    </section>
  );
}
