import { Gift, Heart, Sparkles } from 'lucide-react';

export default function IntroScreen({ partnerName, countdown, onOpen }) {
  return (
    <div className="space-theme relative min-h-screen w-full overflow-hidden flex items-center justify-center p-6">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, index) => (
          <Heart
            key={index}
            className="absolute text-fuchsia-200/30 animate-float-up fill-fuchsia-300/20"
            style={{
              left: `${(index * 13.5) % 100}%`,
              bottom: '-40px',
              width: `${14 + (index % 3) * 8}px`,
              height: `${14 + (index % 3) * 8}px`,
              animationDuration: `${9 + (index % 4) * 2}s`,
              animationDelay: `${index * 0.9}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-md w-full glass-card rounded-3xl p-8 sm:p-10 text-center shadow-2xl shadow-purple-950/60">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-fuchsia-500 to-amber-300 text-white shadow-lg shadow-fuchsia-500/30 animate-pulse-soft">
          <Gift className="h-10 w-10" />
        </div>
        <p className="font-hand text-2xl text-pink-200 mb-2">Ada sesuatu yang spesial untukmu...</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
          Hai, {partnerName}!
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mb-8 leading-relaxed">
          Pastikan volumenya sedikit terdengar agar kejutan kecil ini terasa lebih hangat.
        </p>
        <button
          onClick={onOpen}
          disabled={countdown !== null}
          className="group relative inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 via-pink-400 to-fuchsia-500 px-8 py-4 text-base font-semibold text-purple-950 shadow-xl shadow-fuchsia-500/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-fuchsia-400/50 active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          <Sparkles className="h-5 w-5 transition-transform group-hover:rotate-12" />
          Buka Kejutan Spesial ✨
        </button>
      </div>

      {countdown !== null && (
        <div className="countdown-overlay fixed inset-0 z-[80] flex items-center justify-center p-6" aria-live="assertive" aria-atomic="true">
          <div className="countdown-core relative flex h-64 w-64 flex-col items-center justify-center rounded-full border border-amber-100/30 bg-[#281039]/75 shadow-[0_0_100px_rgba(217,70,239,.28)] backdrop-blur-xl">
            <span className="countdown-ring countdown-ring-one" />
            <span className="countdown-ring countdown-ring-two" />
            <p className="text-xs font-bold uppercase tracking-[.35em] text-pink-100/75">Siap-siap...</p>
            <span key={countdown} className="countdown-number font-display text-8xl font-black leading-none text-transparent bg-gradient-to-b from-amber-100 via-pink-200 to-fuchsia-300 bg-clip-text">{countdown}</span>
            <p className="mt-2 text-xs font-semibold tracking-widest text-amber-100/75">ADA KEJUTAN UNTUKMU</p>
          </div>
        </div>
      )}
    </div>
  );
}
