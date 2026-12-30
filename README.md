# Surprise Birthday Web (React + Vite + Tailwind CSS)

Project web kejutan ulang tahun romantis & interaktif yang siap langsung dibuka dan dijalankan di **VS Code**.
Tampilannya menggunakan tema malam berbintang ungu dengan backsound instrumental sintetis yang lebih pelan dan lembut.

## Cara Menjalankan di VS Code

1. **Extract** file `surprise-birthday-web.zip`.
2. Buka folder `surprise-birthday-web` di **VS Code** (`File -> Open Folder`).
3. Buka terminal di VS Code (`Ctrl + ~` atau menu `Terminal -> New Terminal`).
4. Install semua library yang dibutuhkan:
   ```bash
   npm install
   ```
5. Jalankan server development:
   ```bash
   npm run dev
   ```
6. Klik link lokal yang muncul di terminal (biasanya `http://localhost:5173`).

## Struktur Kode

- `src/App.jsx` mengatur state dan alur utama kejutan.
- `src/components/` berisi komponen UI yang dipisah berdasarkan bagian halaman.
- `src/data/birthdayConfig.js` menyimpan nama dan konten default.
- `src/utils/` berisi layanan musik dan efek confetti.

## Cara Mengganti Nama, Pesan & Foto

- **Langsung dari Web:** Klik tombol **Edit Nama & Pesan** di pojok kanan bawah.
- **Permanen di Kode:** Buka `src/data/birthdayConfig.js`, lalu ubah nilai `DEFAULT_CONFIG`.
- **Menambahkan Foto Asli:** Masukkan foto ke folder `public/`, lalu ubah tampilan di `src/components/MemoryGallery.jsx` untuk menggunakan tag `<img src="/nama-foto.jpg" />`.

## Deploy ke Netlify / Vercel
Setelah selesai mengedit, jalankan `npm run build` dan upload folder `dist/` ke Netlify (atau hubungkan ke GitHub & Vercel) agar bisa dibagikan lewat link ke pacarmu!
