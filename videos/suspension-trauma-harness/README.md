# suspension-trauma-harness

Reels K3 9:16: kenapa tergantung diam di full body harness lebih dari 15 menit bisa membunuh, dari darah yang menumpuk di kaki sampai reflow syndrome saat evakuasi.

- Durasi: 83,7 s · 1080×1920 · timeline 60 fps, delivery 30 fps
- Suara: Ongky Himawan (ElevenLabs), narasi saja tanpa musik/SFX
- Scene: `hook`, `mekanisme`, `dampak`, `reflow`, `pertolongan`, `kendali`, `closing`

## Render

```bash
node engine/full-visual/render.mjs suspension-trauma-harness --gl angle
node engine/full-visual/scripts/check.py stage suspension-trauma-harness 6
```

## Paket

| File | Isi |
|---|---|
| `cover.jpg` | cover 1080×1920 |
| `plans/caption-sosmed.txt` | caption Instagram, 2 baris + hashtag |
| Release `videos-25d-2026-12-12` | master 60 fps `03-suspension-trauma-harness-25d-60fps.mp4` |
