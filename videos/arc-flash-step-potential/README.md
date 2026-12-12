# arc-flash-step-potential

Reels K3 9:16: listrik tegangan tinggi yang melompat tanpa sentuhan, dari arc flash 19.000°C sampai step potential saat kabel jatuh ke tanah.

- Durasi: 87,2 s · 1080×1920 · timeline 60 fps, delivery 30 fps
- Suara: Ongky Himawan (ElevenLabs), narasi saja tanpa musik/SFX
- Scene: `hook`, `arcflash`, `matahari`, `step`, `keluar`, `kendali`, `closing`

## Render

```bash
node engine/full-visual/render.mjs arc-flash-step-potential --gl angle
node engine/full-visual/scripts/check.py stage arc-flash-step-potential 6
```

## Paket

| File | Isi |
|---|---|
| `cover.jpg` | cover 1080×1920 |
| `plans/caption-sosmed.txt` | caption Instagram, 2 baris + hashtag |
| Release `videos-25d-2026-12-12` | master 60 fps `02-arc-flash-step-potential-25d-60fps.mp4` |

Catatan QC: transisi masuk scene `matahari` (±24,0 s) masih memiliki 8 frame stage gelap sebelum matahari muncul.
