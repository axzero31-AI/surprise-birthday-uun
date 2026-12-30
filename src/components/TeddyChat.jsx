import { useState } from 'react';
import { Send, Sparkles } from 'lucide-react';

function replyTo(message) {
  const text = message.toLowerCase();
  if (/sedih|capek|lelah|bad mood|pusing/.test(text)) return 'Sini Bear kasih peluk dulu 🧸 Kamu sudah berusaha hebat hari ini. Istirahat sebentar, ya.';
  if (/kangen|rindu/.test(text)) return 'Bear juga ikut kangen! Kirim peluk jauh yang paling erat 🤗';
  if (/sayang|cinta/.test(text)) return 'Awww, Bear catat ya: kamu disayang banyak sekali, hari ini dan setiap hari 💖';
  if (/ultah|ulang tahun|birthday/.test(text)) return 'Selamat ulang tahun! Semoga hari ini penuh tawa, kejutan manis, dan kue yang banyak 🎂';
  if (/semangat|takut|khawatir/.test(text)) return 'Kamu lebih kuat dari yang kamu kira. Pelan-pelan saja, Bear temani dari sini ✨';
  return 'Makasih sudah cerita ke Bear. Semoga hari ini ada hal kecil yang bikin kamu tersenyum 💗';
}

export default function TeddyChat() {
  const [chatOpen, setChatOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([
    { from: 'bear', text: 'Hai! Aku Bear 🧸 Mau cerita apa hari ini?' },
  ]);

  const sendMessage = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { from: 'you', text }, { from: 'bear', text: replyTo(text) }]);
    setDraft('');
  };

  return (
    <section className="teddy-chat-card rounded-3xl border border-amber-200/15 bg-gradient-to-br from-amber-100/[.08] to-pink-400/[.07] p-5">
      <button type="button" onClick={() => setChatOpen((open) => !open)} aria-expanded={chatOpen} className="mx-auto flex w-full flex-col items-center text-center">
        <span className="teddy-chat-bear" role="img" aria-label="Boneka teddy bear">🧸</span>
        <span className="mt-2 font-display text-lg font-bold text-white">Boneka Bear</span>
        <span className="mt-1 text-xs text-pink-100/65">{chatOpen ? 'Tutup obrolan' : 'Ajak Bear ngobrol'}</span>
        <Sparkles className="mt-2 h-4 w-4 text-amber-200" />
      </button>

      {chatOpen && (
        <div className="teddy-chat-panel mt-4 rounded-2xl border border-white/10 bg-[#1c1028]/70 p-3">
          <div className="max-h-48 space-y-2 overflow-y-auto pr-1" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${index}-${message.from}`} className={`flex ${message.from === 'you' ? 'justify-end' : 'justify-start'}`}>
                <p className={`max-w-[88%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${message.from === 'you' ? 'rounded-br-sm bg-fuchsia-500/35 text-white' : 'rounded-bl-sm bg-white/10 text-pink-50'}`}>{message.text}</p>
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} className="mt-3 flex gap-2">
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Cerita ke Bear..." aria-label="Pesan untuk Bear" className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[.07] px-3 py-2 text-xs text-white placeholder:text-pink-100/40 outline-none focus:border-pink-300/50" />
            <button type="submit" disabled={!draft.trim()} aria-label="Kirim pesan" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-fuchsia-500 text-white disabled:opacity-40"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      )}
    </section>
  );
}
