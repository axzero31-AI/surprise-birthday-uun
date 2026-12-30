import { CalendarDays, Sparkles } from 'lucide-react';

const weekdays = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const dates = [...Array(5).fill(null), ...Array.from({ length: 31 }, (_, index) => index + 1)];

export default function BirthdayCalendar() {
  return (
    <section className="birthday-calendar mx-auto w-full max-w-sm rounded-3xl border border-white/15 bg-[#29143b]/85 p-5 text-left shadow-[0_16px_55px_rgba(0,0,0,.22)] backdrop-blur-xl sm:p-6" aria-label="Kalender ulang tahun, 9 Januari 2027">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-400/15 text-pink-200"><CalendarDays className="h-5 w-5" /></span>
          <div>
            <p className="font-display text-lg font-bold text-white">Januari 2027</p>
            <p className="text-[11px] uppercase tracking-[.18em] text-pink-100/55">Simpan tanggalnya ✨</p>
          </div>
        </div>
        <span className="rounded-full border border-rose-300/25 bg-rose-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-rose-200">Hari spesial</span>
      </div>
      <div className="grid grid-cols-7 gap-y-1 text-center">
        {weekdays.map((day) => <span key={day} className="pb-2 text-[10px] font-bold uppercase tracking-wide text-pink-100/45">{day}</span>)}
        {dates.map((date, index) => date ? (
          <span key={date} aria-label={date === 9 ? '9 Januari 2027, hari ulang tahun' : `${date} Januari 2027`} className={`calendar-date ${date === 9 ? 'calendar-birthday' : ''}`}>
            {date === 9 && <Sparkles className="absolute -right-1 -top-1 h-3 w-3 text-amber-200" />}
            {date}
          </span>
        ) : <span key={`empty-${index}`} aria-hidden="true" />)}
      </div>
      <p className="mt-4 text-center text-xs font-semibold text-pink-100/75">Sabtu, 9 Januari 2027 <span className="text-rose-300">❤️</span></p>
    </section>
  );
}
