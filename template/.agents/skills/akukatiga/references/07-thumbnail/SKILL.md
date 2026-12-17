# 7 — Thumbnail / Cover

**[Semantic QC visual](../semantic-qc.md) (opsional).** Setelah cover/thumbnail dirender, prioritaskan `npm run judge -- <slug> --stage 7 --scene cover --input cover.jpg --overlay --context "<subjek + aksi + teks utama cover>"` dari root proyek. Jika Decisions tidak tersedia, catat SKIP dan lanjutkan inspeksi visual manual (termasuk cek skala kecil 168 px).

**Gerbang mesin**: `node ../../scripts/py.mjs scripts/check.py stage <slug> 7` — harus `exit 0`.

**Prasyarat wajib**:
1. Tahap 6 (`check.py stage <slug> 6`) sudah lolos dan master video final ada di `out/`.
2. Seluruh aset 3D / adegan berasal dari proyek video ini sendiri (**tanpa gambar AI** di layar/cover).

**Tujuan**: menghasilkan thumbnail/cover unggah yang menghentikan scroll pada ukuran feed/grid kecil, melengkapi judul (bukan mengulangnya), dan konsisten dengan tampilan 3D video.

**Masuk**: komposisi 3D & aset final (`compositions/<format>/`, `assets/`), master video (`out/`), judul & `plans/post-caption.txt`.

**Keluar**:
- **Reels / Shorts (9:16)**: `videos/<slug>/cover.jpg` (`1080×1920`, JPEG kualitas tinggi).
- **Landscape (16:9)**: `videos/<slug>/thumbs/` (1–3 kandidat `1280×720` JPEG/PNG) atau `videos/<slug>/cover.jpg` (16:9) sesuai format.

## Standar cover Reels / Shorts (`cover.jpg`)

| Aturan | Standar |
|---|---|
| Dimensi | `1080×1920` (rasio 9:16), JPEG (`quality >= 92`, > 20 KB) |
| Sumber visual | Render ulang still hero dari scene 3D video (atau `scratch/cover/Cover.tsx` + `render-cover.mjs` via Remotion `--gl vulkan`) tanpa caption video yang sedang berjalan |
| Zona aman grid | Subjek hero dan teks utama berada di area tengah **4:5 / 1:1** (`y ≈ 420–1500`) agar tidak terpotong di grid profil Instagram/TikTok maupun tertutup UI Reels/Shorts |
| Teks cover | 0–4 kata besar, kontras tinggi, punchy (menjawab/memancing pertanyaan judul, **tanpa em-dash `—`**, tanpa mengulang kalimat judul) |
| Kontras & fokus | Satu hero utama 40–60% frame di latar gelap/low-key dengan rim light tegas; terbaca dalam sekali lirik saat diperkecil ke lebar `168 px` |
| Larangan | Tidak boleh gambar AI, tidak boleh sekadar screenshot frame dengan subtitle berjalan, tidak boleh penuh dekorasi kecil |

## Standar thumbnail Landscape (16:9)

Ikuti panduan lengkap di [`../06-deliver/thumbnails.md`](../06-deliver/thumbnails.md) (ukuran `1280×720`, 3 konsep berbeda di `thumbs/`, cek keterbacaan di `168 px`).

## Proses

1. Tentukan momen/objek hero terkuat dari video (kontras aman vs. bahaya, titik rusak, atau mekanisme inti) dan 0–4 kata teks cover.
2. Render still/cover bersih dari komposisi video (tanpa caption berjalan) ke `videos/<slug>/cover.jpg` (dan/atau `videos/<slug>/thumbs/` untuk 16:9). File sumber eksperimen/template cover boleh disimpan di `scratch/cover/`.
3. Periksa visual pada ukuran penuh **dan** versi kecil (lebar `168 px`) untuk memastikan hero dan teks tetap terbaca jelas.
4. Jalankan Semantic QC:
   ```bash
   npm run judge -- <slug> --stage 7 --scene cover --format reels --input cover.jpg --overlay --context "<subjek + aksi + teks cover>"
   ```
5. Jalankan gerbang mesin:
   ```bash
   node ../../scripts/py.mjs scripts/check.py stage <slug> 7
   ```
6. Minta persetujuan creator sebelum unggah / commit & push.
