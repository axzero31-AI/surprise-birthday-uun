import { useState } from 'react';
import { Calendar, Heart, Sparkles } from 'lucide-react';

export default function HeroSection({ config, onSendLove }) {
  const [sent, setSent] = useState(false);
  return (
    <section className="text-center space-y-5">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-pink-100">
        <Calendar className="h-3.5 w-3.5" />
        {config.birthDate} • Ke-{config.age}
      </div>
      <h1 className="birthday-title font-display text-4xl sm:text-6xl font-bold leading-tight bg-gradient-to-r from-pink-100 via-fuchsia-200 to-amber-200 bg-clip-text text-transparent">
        Selamat Ulang Tahun,<br />{config.partnerName}!
      </h1>
      <p className="max-w-xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
        {config.heroSubtitle}
      </p>
      <button
        type="button"
        onClick={() => { setSent(true); onSendLove(); }}
        className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 ${sent ? 'border-pink-300/50 bg-pink-400/20 text-pink-100 shadow-lg shadow-pink-500/20' : 'border-white/15 bg-white/5 text-pink-100 hover:bg-white/10'}`}
      >
        {sent ? <Sparkles className="h-4 w-4 text-amber-200" /> : <Heart className="h-4 w-4 text-pink-300 group-hover:scale-125 transition-transform" />}
        {sent ? 'Satu peluk virtual terkirim 💖' : 'Kirim peluk virtual'}
      </button>
    </section>
  );
}
