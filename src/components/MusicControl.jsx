import { Heart, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import useMusicLevel from '../hooks/useMusicLevel.js';

export default function MusicControl({ partnerName, musicOn, musicRef, nightMode = false, onToggle, onToggleNight }) {
  const musicLevel = useMusicLevel(musicRef, musicOn);
  return (
    <>
      <div className="glass-card rounded-full px-4 py-1.5 flex items-center gap-2 shadow-sm">
        <Heart className="h-4 w-4 text-rose-500 fill-rose-500" />
        <span className="text-xs sm:text-sm font-semibold text-pink-100">Untuk {partnerName}</span>
      </div>
      <button
        onClick={onToggle}
        className="glass-card rounded-full px-4 py-1.5 flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 hover:bg-white/15 transition shadow-sm"
      >
        {musicOn ? <Volume2 className="h-4 w-4 text-rose-500" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
        <span>{musicOn ? 'Musik Nyala' : 'Musik Mati'}</span>
        <span className={`music-equalizer ${musicOn ? 'is-playing' : ''}`} aria-hidden="true">
          {[0, 1, 2, 3].map((bar) => <i key={bar} style={{ height: `${4 + musicLevel * [8, 12, 6, 10][bar]}px` }} />)}
        </span>
      </button>
      <button type="button" onClick={onToggleNight} aria-pressed={nightMode} aria-label={nightMode ? 'Matikan mode langit malam' : 'Nyalakan mode langit malam'} title={nightMode ? 'Matikan mode langit malam' : 'Mode langit malam'} className="glass-card flex h-9 w-9 items-center justify-center rounded-full text-amber-100 shadow-sm transition hover:scale-105 hover:bg-white/15">
        {nightMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    </>
  );
}
