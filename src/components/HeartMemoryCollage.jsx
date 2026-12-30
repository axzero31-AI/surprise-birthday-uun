import { Sparkles } from 'lucide-react';
import MemoryArt from './MemoryArt.jsx';

export default function HeartMemoryCollage({ wish, polaroids }) {
  return (
    <div className="heart-collage-stage mx-auto mt-6 w-full max-w-2xl">
      <svg className="heart-collage-outline" viewBox="0 0 640 470" preserveAspectRatio="none" aria-hidden="true">
        <path d="M320 440 C275 400 65 268 65 157 C65 72 173 41 250 104 C278 127 300 151 320 178 C340 151 362 127 390 104 C467 41 575 72 575 157 C575 268 365 400 320 440Z" />
        <path className="heart-collage-constellation" d="M110 155 L215 95 L318 177 L425 94 L530 154 M215 95 L188 245 L318 177 L452 244 L425 94 M188 245 L318 365 L452 244" />
        {[[110,155],[215,95],[318,177],[425,94],[530,154],[188,245],[452,244],[318,365]].map(([cx, cy], index) => <circle key={index} cx={cx} cy={cy} r={index === 2 || index === 7 ? 4 : 2.5} />)}
      </svg>

      <div className="heart-photos-row">
        {polaroids.slice(0, 3).map((memory) => (
          <div key={memory.caption} className="heart-memory-photo">
            <MemoryArt memory={memory} className="heart-memory-art rounded-md" />
            <span className="mt-1 block truncate text-center font-hand text-xs text-white">{memory.caption}</span>
          </div>
        ))}
      </div>

      <div className="heart-wish-constellation">
        <Sparkles className="mx-auto h-6 w-6 text-amber-200" />
        <p className="mt-2 text-[9px] font-bold uppercase tracking-[.23em] text-pink-200">Permohonanmu di antara bintang</p>
        <blockquote className="mt-2 max-h-24 overflow-y-auto break-words text-balance font-display text-sm font-semibold leading-relaxed text-white sm:text-base">“{wish || 'Semoga semua harapanmu menjadi nyata.'}”</blockquote>
      </div>
    </div>
  );
}
