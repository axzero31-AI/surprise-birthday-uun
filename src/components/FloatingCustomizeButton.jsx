import { Settings2 } from 'lucide-react';

export default function FloatingCustomizeButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-5 py-3 text-xs sm:text-sm font-semibold shadow-xl hover:bg-slate-800 transition"
    >
      <Settings2 className="h-4 w-4" />
      Edit Nama & Pesan
    </button>
  );
}
