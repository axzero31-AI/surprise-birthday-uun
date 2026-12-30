import { Check, X } from 'lucide-react';

export default function ConfigEditor({ config, onChange, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="theme-light bg-white rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-slate-800">Sesuaikan Kejutan</h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
            aria-label="Tutup editor"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <div>
            <label htmlFor="partnerName" className="block font-medium text-slate-700 mb-1">Nama Pacar</label>
            <input
              id="partnerName"
              value={config.partnerName}
              onChange={(event) => onChange('partnerName', event.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="age" className="block font-medium text-slate-700 mb-1">Umur</label>
              <input
                id="age"
                value={config.age}
                onChange={(event) => onChange('age', event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
            <div>
              <label htmlFor="senderName" className="block font-medium text-slate-700 mb-1">Dari Siapa</label>
              <input
                id="senderName"
                value={config.senderName}
                onChange={(event) => onChange('senderName', event.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
              />
            </div>
          </div>
          <div>
            <label htmlFor="letterText" className="block font-medium text-slate-700 mb-1">Isi Surat Cinta</label>
            <textarea
              id="letterText"
              rows={5}
              value={config.letterText}
              onChange={(event) => onChange('letterText', event.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>
          <div>
            <label htmlFor="futureLetter" className="block font-medium text-slate-700 mb-1">Surat dari Uun di Masa Depan</label>
            <textarea
              id="futureLetter"
              rows={6}
              value={config.futureLetter || ''}
              onChange={(event) => onChange('futureLetter', event.target.value)}
              placeholder="Tulis pesan penuh harapan untuk Uun di masa depan..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"
            />
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-rose-500 py-3 text-sm font-semibold text-white hover:bg-rose-600 transition"
        >
          <Check className="h-4 w-4" /> Simpan Perubahan
        </button>
      </div>
    </div>
  );
}
