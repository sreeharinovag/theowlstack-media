# EP 002 re-render in the locked green style v2 (3 Dec 2026)

`e9_chrome.js` (copied to `templates/owlstack_style_v2/`) wraps an existing 1920×1080 scene stage in the locked layout:
- header and giant episode number;
- corner brackets;
- step and topic pills, title and the device;
- callout card, subtitle and footer;
- outro.

Each project supplies `e8_cfg.js` with its steps (time, number, step name, two-line title, card, file label) and its outro.

## Patches to the project files
- `f_render.js`:
  - `chrome(t)` is called every frame;
  - mascot and highlight positions are measured relative to the stage;
  - the old chapter chip, Enter keys, kinetic type and subtitles are removed.
- `index.html` (full film): `#hud` is moved out of `#stage`.
- `mix.py`: the score's outro starts on the new `outro` event.

## Outputs
Voice, subtitles and timing are unchanged.

| Output | Length | Frames | Loudness |
|---|---|---|---|
| Short ML | 59.000 s | 1770 | −14.0 LUFS |
| Short EN | 59.000 s | 1770 | |
| Full ML | 180.000 s | 5400 | |
| Full EN | 180.000 s | 5400 | −14.2 LUFS |
