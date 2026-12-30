import { Heart, RotateCcw, Send, Sparkles, Star, X } from 'lucide-react';
import { useState } from 'react';
import BlowMicControl from './BlowMicControl.jsx';
import useMusicLevel from '../hooks/useMusicLevel.js';

export default function BirthdayCake({ candlesLit, wishMade, blowing, wish, musicOn, musicRef, onBlowCandles, onSaveWish, onRelight }) {
  const [wishText, setWishText] = useState('');
  const musicLevel = useMusicLevel(musicRef, musicOn);
  return (
    <section className="glass-card rounded-3xl p-8 sm:p-12 text-center shadow-xl shadow-purple-950/30 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-fuchsia-400/20 blur-2xl" />
      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-pink-400/20 blur-2xl" />

      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
        Waktunya Tiup Lilin!
      </h2>
      <p className="text-sm text-slate-500 mb-10">
        {candlesLit ? 'Pejamkan mata sejenak, buat satu permintaan terbaikmu, lalu tiup lilinnya 🎂' : blowing ? 'Lilinnya padam... semoga permohonanmu segera terkabul ✨' : 'Yeay! Semoga semua harapanmu terkabul ✨'}
      </p>

      <button
        type="button"
        onClick={onBlowCandles}
        aria-label={candlesLit ? 'Tiup lilin dan tulis permohonan' : 'Lilin sudah padam'}
        className="cake-float relative mx-auto block w-56 border-0 bg-transparent p-0 sm:w-64 cursor-pointer select-none transition-transform hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-pink-300"
      >
        <Sparkles className="cake-sparkle absolute -left-2 top-12 h-5 w-5 text-amber-200" />
        <Sparkles className="cake-sparkle cake-sparkle-delay absolute -right-1 top-24 h-4 w-4 text-pink-200" />
        <div className="flex justify-center gap-6 mb-[-4px] relative z-20">
          {[0, 1, 2].map((candle) => (
            <div key={candle} className="flex flex-col items-center">
              <div className="h-7 flex items-end justify-center">
                {candlesLit ? (
                  <div className="candle-music-flame w-3.5 h-6 rounded-full bg-gradient-to-t from-orange-500 via-amber-300 to-yellow-100 animate-flicker shadow-[0_0_16px_rgba(251,191,36,0.9)]" style={{ '--music-glow': `${10 + musicLevel * 28}px` }} />
                ) : (
                  <div className="candle-smoke relative h-7 w-5 -translate-y-1" aria-hidden="true">
                    {blowing && <span className="candle-flame-out" />}
                    <span className="smoke-puff smoke-puff-one" />
                    <span className="smoke-puff smoke-puff-two" />
                    <span className="smoke-puff smoke-puff-three" />
                  </div>
                )}
              </div>
              <div className="w-3 h-12 rounded-t-sm bg-gradient-to-b from-pink-100 to-fuchsia-300 border border-pink-200/80 shadow-sm" />
            </div>
          ))}
        </div>
        <div className="relative z-10 mx-auto w-36 sm:w-40 h-14 rounded-t-2xl bg-gradient-to-r from-pink-300 via-rose-200 to-pink-300 border-b-4 border-fuchsia-300/80 shadow-inner flex items-end justify-around px-2">
          {[0, 1, 2, 3].map((decoration) => (
            <div key={decoration} className="h-2.5 w-4 bg-white/90" />
          ))}
        </div>
        <div className="mx-auto w-48 sm:w-52 h-16 rounded-xl bg-gradient-to-r from-purple-400 via-pink-400 to-rose-400 border-b-4 border-fuchsia-300/60 shadow-md flex items-center justify-around px-4 relative overflow-hidden">
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 bg-amber-200/90" />
          <Heart className="relative z-10 h-4 w-4 text-white/90 fill-white/80" />
          <Star className="relative z-10 h-4 w-4 text-amber-100 fill-amber-100" />
          <Heart className="relative z-10 h-4 w-4 text-white/90 fill-white/80" />
        </div>
        <div className="mx-auto w-56 sm:w-60 h-4 mt-0 rounded-full bg-gradient-to-r from-violet-200 via-white to-violet-200 shadow-[0_6px_18px_rgba(216,180,254,0.2)]" />
      </button>

      <div className="mt-10 flex items-center justify-center gap-3">
        {candlesLit ? (
          <button
            onClick={onBlowCandles}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 via-pink-400 to-fuchsia-400 px-6 py-3 text-sm font-bold text-purple-950 shadow-lg shadow-fuchsia-500/30 hover:brightness-110 transition"
          >
            <Sparkles className="h-4 w-4" /> Tiup Lilin Sekarang
          </button>
        ) : wishMade ? (
          <button
            onClick={onRelight}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-5 py-2.5 text-sm font-semibold text-pink-100 hover:bg-white/15 transition shadow-sm"
          >
            <RotateCcw className="h-4 w-4" /> Nyalakan Lagi
          </button>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm text-pink-100/70">
            <Sparkles className="h-4 w-4 animate-pulse" /> Lilinnya sedang padam...
          </span>
        )}
      </div>

      {candlesLit && <BlowMicControl onBlow={onBlowCandles} />}

      {wish && (
        <div className="wish-saved-card mt-8 rounded-2xl border border-fuchsia-300/30 bg-fuchsia-500/15 px-5 py-5" aria-live="polite">
          <p className="font-bold text-amber-200">✨ Permintaanmu Telah Tersimpan di Langit:</p>
          <p className="mt-2 break-words text-pink-100">“{wish}”</p>
        </div>
      )}
      {wishMade && !wish && (
        <div className="wish-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5 backdrop-blur-sm">
          <form onSubmit={(event) => { event.preventDefault(); const value = wishText.trim(); if (value) onSaveWish(value); }} className="wish-dialog relative w-full max-w-md rounded-3xl border border-fuchsia-300/30 bg-[#2b123d] p-6 text-left shadow-2xl">
            <button type="button" onClick={onRelight} aria-label="Tutup" className="absolute right-4 top-4 rounded-full p-1 text-pink-200 hover:bg-white/10"><X className="h-5 w-5" /></button>
            <h3 className="font-display text-2xl font-bold text-amber-200">Yeay! Lilinnya Padam 🎉</h3>
            <p className="mt-2 text-sm text-pink-100/80">Tulis satu permintaan terbaikmu di ulang tahun kali ini:</p>
            <textarea autoFocus value={wishText} onChange={(event) => setWishText(event.target.value)} placeholder="Semoga tahun ini aku dan kamu..." rows={3} className="mt-5 w-full resize-y rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-pink-300" />
            <button type="submit" disabled={!wishText.trim()} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-500 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"><Send className="h-4 w-4" /> Kirim Permintaan ✨</button>
          </form>
        </div>
      )}
    </section>
  );
}


