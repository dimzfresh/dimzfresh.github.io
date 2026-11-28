# tools

`shots.html` — генератор скриншотов для App Store (SÉANCE). Не входит в сборку сайта.

```bash
npx vite --port 4181   # затем: http://localhost:4181/tools/shots.html?app=seance&n=1..8
```

`og.html` — картинка-превью ссылки 1200×630. Снять: headless Chrome по `http://localhost:<порт>/tools/og.html` (масштаб 2) и сохранить в `public/og.jpg`.

## Аватар

`public/assets/avatar.*` — настоящее фото на фирменном фоне, без генерации.

1. `swift tools/avatar/cut.swift <исходное-фото>.jpg cut.png` (исходник в репозиторий не кладём) — вырезает человека с фона (Vision, macOS 14+).
2. Положить `cut.png` рядом с `tools/avatar/ava.html` и снять его headless Chrome в 480×480.
3. Сохранить как `avatar.jpg` (для превью ссылки) и `avatar.webp` 288×288 (для сайта).
