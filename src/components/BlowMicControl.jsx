import { useCallback, useEffect, useRef, useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

export default function BlowMicControl({ onBlow }) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState('');
  const [level, setLevel] = useState(0);
  const streamRef = useRef(null);
  const audioContextRef = useRef(null);
  const frameRef = useRef(null);
  const blowFramesRef = useRef(0);
  const lastLevelUpdateRef = useRef(0);

  const stopMic = useCallback((updateUi = true) => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') audioContextRef.current.close();
    audioContextRef.current = null;
    blowFramesRef.current = 0;
    if (updateUi) {
      setListening(false);
      setLevel(0);
    }
  }, []);

  useEffect(() => () => stopMic(false), [stopMic]);

  const startMic = async () => {
    if (listening) {
      stopMic();
      return;
    }
    setError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Mikrofon tidak tersedia di browser ini. Gunakan tombol tiup lilin.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
      });
      streamRef.current = stream;
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) throw new Error('AudioContext tidak tersedia');
      const audioContext = new AudioContextClass();
      audioContextRef.current = audioContext;
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 1024;
      audioContext.createMediaStreamSource(stream).connect(analyser);
      const samples = new Float32Array(analyser.fftSize);
      setListening(true);

      const detectBlow = (time) => {
        if (!streamRef.current || !audioContextRef.current) return;
        analyser.getFloatTimeDomainData(samples);
        let energy = 0;
        let crossings = 0;
        for (let index = 0; index < samples.length; index += 1) {
          const sample = samples[index];
          energy += sample * sample;
          if (index > 0 && ((sample >= 0 && samples[index - 1] < 0) || (sample < 0 && samples[index - 1] >= 0))) crossings += 1;
        }
        const rms = Math.sqrt(energy / samples.length);
        if (time - lastLevelUpdateRef.current > 90) {
          setLevel(Math.min(100, Math.round(rms * 900)));
          lastLevelUpdateRef.current = time;
        }
        if (rms > 0.045 && crossings > 65) blowFramesRef.current += 1;
        else blowFramesRef.current = Math.max(0, blowFramesRef.current - 1);
        if (blowFramesRef.current >= 6) {
          stopMic();
          onBlow();
          return;
        }
        frameRef.current = requestAnimationFrame(detectBlow);
      };
      frameRef.current = requestAnimationFrame(detectBlow);
    } catch (cause) {
      stopMic();
      setError(cause?.name === 'NotAllowedError' || cause?.name === 'PermissionDeniedError'
        ? 'Izin mikrofon belum diberikan. Kamu tetap bisa memakai tombol tiup lilin.'
        : 'Mikrofon belum siap. Coba lagi atau gunakan tombol tiup lilin.');
    }
  };

  return (
    <div className="mx-auto mt-4 flex max-w-sm flex-col items-center gap-2">
      <button type="button" onClick={startMic} className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition ${listening ? 'border-emerald-200/30 bg-emerald-300/10 text-emerald-100' : 'border-white/15 bg-white/[.04] text-pink-100/80 hover:bg-white/10'}`}>
        {listening ? <Mic className="h-4 w-4 animate-pulse" /> : <MicOff className="h-4 w-4" />}
        {listening ? 'Mikrofon aktif · tiup sekarang' : 'Tiup pakai mikrofon'}
      </button>
      {listening && (
        <div className="w-full" aria-live="polite">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-pink-300 to-amber-200 transition-[width] duration-100" style={{ width: `${Math.max(8, level)}%` }} />
          </div>
          <p className="mt-1 text-center text-[10px] text-pink-100/55">Dekatkan ke mikrofon lalu tiup lilinnya</p>
        </div>
      )}
      {error && <p className="text-center text-xs text-amber-100/75" role="status">{error}</p>}
    </div>
  );
}
