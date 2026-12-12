# AkuKatiga videos — 2.5D batch 2026-12-12

Satu folder per video, mengikuti bentuk `template/videos/example`. Master video **tidak** di-commit ke git
(`*.mp4`, `videos/*/out/`, dan `scratch/` diabaikan); master 60 fps ada di GitHub Release
[`videos-25d-2026-12-12`](https://github.com/Nungguin-Mas-Yudha/akukatiga-video/releases/tag/videos-25d-2026-12-12).

| Video | Durasi | Scene | Cover | Master 60 fps |
|---|---|---|---|---|
| [`suspension-trauma-harness`](suspension-trauma-harness/) | 83,7 s | 7 | `cover.jpg` | `03-suspension-trauma-harness-25d-60fps.mp4` |
| [`bahaya-kompresor-angin`](bahaya-kompresor-angin/) | 87,8 s | 7 | `cover.jpg` | `03-bahaya-kompresor-angin-25d-60fps.mp4` |
| [`arc-flash-step-potential`](arc-flash-step-potential/) | 87,2 s | 7 | `cover.jpg` | `03-arc-flash-step-potential-25d-60fps.mp4` |
| [`sarung-tangan-mesin-bubut`](sarung-tangan-mesin-bubut/) | 87,2 s | 7 | `cover.jpg` | `02-sarung-tangan-mesin-bubut-25d-60fps.mp4` |
| [`torpedo-tabung-gas-bengkel`](torpedo-tabung-gas-bengkel/) | 86,8 s | 7 | `cover.jpg` | `02-torpedo-tabung-gas-bengkel-25d-60fps.mp4` |

## Pemisahan

- `plans/` — naskah, caption tampil (`caption.txt`), caption upload (`caption-sosmed.txt`), plan, assets, timing.
- `compositions/reels/` — `index.tsx`, `parts.tsx`, satu file per scene.
- `assets/` — media yang dibaca Remotion (voice).
- `cover.jpg` — cover 1080×1920.
- `README.md` — ringkasan video + perintah render.
- Tidak ada `out/`, `scratch/`, atau file `.mp4` di repo.

## Render

Dari root repo:

```bash
node engine/full-visual/render.mjs <slug> --gl angle
node engine/full-visual/scripts/check.py stage <slug> 6
```

