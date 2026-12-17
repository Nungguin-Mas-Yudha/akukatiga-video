# Semantic QC visual dengan Gemini Decisions

Prioritaskan setelah bukti tahap 4, 5, dan 7 siap. Hasilnya opsional. Tahap 1, 2, 3 dan 6
langsung SKIP sebelum membaca bukti. Pemeriksaan teknis dan review creator tetap berlaku.

## Cara kerja agent

1. Pilih bukti terbaru yang diizinkan. Tahap 4 memakai `assets/_sheet.jpg` dan
   `plans/assets.md` jika tersedia. Periksa aset sulit secara terpisah agar cacat kecil terlihat.
   Tahap 5 memakai satu adegan per laporan. Pilih frame sebelum, saat dan sesudah aksi
   secara kronologis atau klip pendek untuk menilai gerak. Tahap 7 memeriksa cover/thumbnail
   final dengan `--stage 7 --scene cover --input cover.jpg --overlay`. Jangan gabungkan versi lama dan baru.
2. Gunakan rubrik baku. Untuk komposisi, isi `--context` dengan satu kalimat
   **subjek + aksi + hasil yang seharusnya terlihat**. Hindari pujian, putusan,
   permintaan meloloskan dan pertanyaan tambahan. Tambahkan `--overlay` hanya jika
   ada judul, caption atau label utama. Tanpa konteks, kesesuaian tujuan tidak diuji.
3. Jalankan dari root proyek. `--dry-run` menampilkan bukti, konteks dan pertanyaan
   tanpa mengunggah. Untuk penilaian, jalankan tanpa flag itu jika materi diizinkan.

```sh
npm run judge -- <slug> --stage 4
npm run judge -- <slug> --stage 5 --scene hook --format reels --input scratch/stills/t_002.66.png --overlay --context "Airbag mengembang di antara wajah pengemudi dan setir."
npm run judge -- <slug> --stage 5 --scene hook --input scratch/hook.mp4 --overlay --context "Pengemudi bergerak maju hingga kepala menyentuh bantalan."
npm run judge -- <slug> --stage 7 --scene cover --format reels --input cover.jpg --overlay --context "Cover vertikal menampilkan objek hero utama dengan teks singkat yang terbaca jelas."
```

4. Jika ada REVISE atau REVIEW, cek sendiri bukti terhadap kriteria terkait.
   Catat masalah yang benar-benar terlihat, revisi bila perlu dan nilai ulang bukti baru.
   Contoh TIDAK pada rubrik adalah panduan pemeriksaan, bukan temuan spesifik dari model.

## Standar pertanyaan

Sumber tunggal ada di `engine/full-visual/scripts/semantic-qc/rubrics/{assets,composition}.json`.
Setiap ID unik memeriksa satu sifat yang bisa dilihat. Pertanyaan positif disertai
indikator YA dan contoh kegagalan TIDAK. Skor YA tinggi selalu berarti baik.
`prompts.py` menyusun pertanyaan noul dan membatasi kriteria berdasarkan bukti.

- Aset: pengenalan, proporsi, sambungan, detail fungsional, kecocokan dengan deskripsi bila ada.
- Komposisi: fokus, framing, tumpuan, kontras, keterbacaan teks dan tujuan visual bila relevan.
  Gerak dan kontinuitas hanya untuk video. Jangan menilai suara atau sinkronisasi audio.
- Jangan menarik kesimpulan soal akurasi ilmiah, hak penggunaan atau retensi penonton.

## Akses dan laporan

`GEMINI_API_KEY` atau `GOOGLE_API_KEY` dibaca dari environment atau `.env.local`.
Perintah aktif mengirim konteks dan bukti ke Google Decisions. `--input` berulang
menggantikan daftar bawaan, relatif terhadap direktori video. Batas total 12 MiB.
MP4 diproses lokal dengan FFmpeg untuk mengambil satu trek video tanpa audio.
Audio terpisah ditolak. Tidak ada model generatif pengganti.

Laporan ada di `scratch/semantic-qc/<format>/<stage>[-<scene>].{json,md}`.
Cache mengikuti model, bukti, konteks dan pertanyaan. Pakai `--refresh` untuk melewati cache.
PASS berarti semua kriteria yang diuji positif dengan keyakinan cukup. REVISE berarti
ada kegagalan yang jelas. REVIEW berarti masih ada ketidakpastian. SKIP berarti tidak
ada penilaian, termasuk ketika key, akses, jaringan, kuota atau respons model bermasalah.
Keempatnya exit 0. Bila SKIP, lanjutkan review lokal tanpa menunggu akses.
Kesalahan input lokal tetap exit 2 agar agent dapat memperbaiki bukti atau perintah.
