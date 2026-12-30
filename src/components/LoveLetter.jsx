import { useEffect, useState } from 'react';
import { Mail, Sparkles, Volume2, VolumeX } from 'lucide-react';

export default function LoveLetter({ text, senderName, onVoiceStart, onVoiceEnd }) {
  const [typedText, setTypedText] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingOutro, setSpeakingOutro] = useState(false);

  useEffect(() => {
    let index = 0;
    setTypedText('');
    const interval = setInterval(() => {
      index += 1;
      setTypedText(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, 26);

    return () => clearInterval(interval);
  }, [text]);

  useEffect(() => () => {
    window.speechSynthesis?.cancel();
    onVoiceEnd?.();
  }, []);

  const stopSpeech = () => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
    setSpeakingOutro(false);
    onVoiceEnd?.();
  };

  const speak = (content, isOutro = false) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const message = new SpeechSynthesisUtterance(content);
    message.lang = 'id-ID';
    message.rate = isOutro ? 0.88 : 0.9;
    message.pitch = 1.06;
    message.onend = stopSpeech;
    message.onerror = stopSpeech;
    setIsSpeaking(true);
    setSpeakingOutro(isOutro);
    onVoiceStart?.();
    window.speechSynthesis.speak(message);
  };

  return (
    <section className="glass-card rounded-3xl p-7 sm:p-12 shadow-xl shadow-purple-950/30 relative">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
        <div className="h-10 w-10 rounded-full bg-fuchsia-400/15 flex items-center justify-center text-pink-200">
          <Mail className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Surat Kecil Untukmu</h2>
          <p className="text-xs text-slate-500">Dibaca pelan-pelan ya...</p>
        </div>
      </div>
      <div className="whitespace-pre-line font-sans text-sm sm:text-base text-slate-700 leading-8 min-h-[160px]">
        {typedText}
        <span className="inline-block w-0.5 h-5 bg-pink-300 ml-1 animate-pulse align-middle" />
      </div>
      <button
        type="button"
        onClick={() => isSpeaking ? stopSpeech() : speak(`${text}\n\n${senderName}`)}
        className="mt-5 inline-flex items-center gap-2 rounded-full border border-pink-200/20 bg-white/5 px-4 py-2 text-sm font-semibold text-pink-100 transition hover:bg-white/10"
      >
        {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        {isSpeaking ? 'Hentikan ucapan' : 'Dengarkan surat'}
      </button>
      <button
        type="button"
        onClick={() => isSpeaking ? stopSpeech() : speak('Uun, selamat ulang tahun. Semoga langkahmu selalu ditemani cahaya, kasih sayang, dan semua hal baik yang kamu pantas dapatkan. Tetap jadi Uun yang hangat dan istimewa. Aku sayang kamu.', true)}
        className="ml-2 mt-5 inline-flex items-center gap-2 rounded-full border border-amber-200/25 bg-amber-200/10 px-4 py-2 text-sm font-semibold text-amber-100 transition hover:bg-amber-200/15"
      >
        {isSpeaking && speakingOutro ? <VolumeX className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        {isSpeaking && speakingOutro ? 'Hentikan pesan' : 'Pesan penutup spesial'}
      </button>
      <div className="mt-8 text-right">
        <p className="font-hand text-3xl text-pink-200">{senderName}</p>
      </div>
    </section>
  );
}
