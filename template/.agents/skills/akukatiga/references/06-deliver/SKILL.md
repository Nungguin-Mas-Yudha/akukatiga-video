# 6 — Sound + deliver

**Gerbang mesin**: `node ../../scripts/py.mjs scripts/check.py stage <slug> 6` — harus `exit 0`.

**Tujuan**: satu master per format yang sudah dinormalisasi, plus caption unggah bergaya AkuKatiga (pembuatan cover/thumbnail final dilanjutkan di [Tahap 7 — Thumbnail / Cover](../07-thumbnail/SKILL.md)).
**Masuk**: semua scene `disetujui`. **Keluar**: `out/YYYY-MM-DD/NN-<slug>.mp4`, `plans/post-caption.txt` (disalin sebagai `caption.txt` di `workspace/output/<folder>/`); untuk 16:9 ditambah `description.md`. Cover/thumbnail final (`cover.jpg` / `thumbs/`) diverifikasi di Tahap 7.

**Gerbang**: loudness sekitar -14 LUFS, true peak maksimal -1 dBTP, kedua cek lolos pada file final; master
per format, bukan crop; setiap kredit lisensi yang diminta ada di `post-caption.txt` / `description.md`; tidak ada em-dash (`—`).

## Gaya caption unggah & deskripsi (wajib mengikuti channel AkuKatiga)

Bedakan dua file caption:
- `plans/caption.txt`: **naskah/caption di layar** untuk `align.py` (kata yang diucapkan saja, maks 2 baris, tanpa hashtag).
- `plans/post-caption.txt` (atau `caption.txt` di `workspace/output/<folder>/`) dan `description.md`: **caption/deskripsi unggah** YouTube Shorts / Reels / 16:9.

Struktur caption unggah AkuKatiga:
1. **Hook pembuka**: 1 baris punchy yang bikin penasaran, diakhiri emoji relevan (misalnya `⚠️🩴`, `🔥`, `🤯`, `🗼🔌`).
2. **Isi singkat & santai**: 1-2 paragraf pendek Bahasa Indonesia conversational yang langsung menjelaskan mekanisme/fakta inti, dengan emoji fungsional (`🚫`, `⚡`, `✅`, `🧯`).
3. **Poin tips/keselamatan**: daftar ringkas berpoin emoji (`🟡`, `🦶`, `🔴` atau `1️⃣`, `2️⃣`) yang mudah dipindai.
4. **Sumber**: 1 baris ringkas `📚 Sumber: ...` (plus kredit lisensi jika diminta aset).
5. **Hashtag di paling bawah**: `#AkuKatiga #K3 #KeselamatanKerja #EdukasiK3 #SafetyFirst` ditambah hashtag topik spesifik.
6. **Tanpa em-dash (`—`)** di seluruh teks.

Validasi dengan: `node scripts/post-caption.mjs <slug> --check` (dari `engine/full-visual/`).

**Baca di folder ini**

| File | Untuk |
|---|---|
| [`delivery.md`](delivery.md) | paket akhir 16:9: encode, cek, penamaan, kredit |
| [`sound.md`](sound.md) | suara 16:9: voice, musik berlisensi, satu efek sesekali |
| [`sound-room.md`](sound-room.md) | penempatan musik dan efek per bab |
| [`thumbnails.md`](thumbnails.md) | tiga konsep thumbnail 16:9 |

Format: [`../format/reels.md`](../format/reels.md) (narasi saja, tanpa musik/SFX) ·
[`../format/landscape.md`](../format/landscape.md)

**Perintah** (dari root channel)

```bash
node render.mjs <slug>
# -> videos/<slug>/out/YYYY-MM-DD/NN-<slug>.mp4
# salin ke workspace/output/<folder>/ bersama caption.txt dan cover.jpg
```
