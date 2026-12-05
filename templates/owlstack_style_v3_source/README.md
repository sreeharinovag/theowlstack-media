# TheOwlStack style v3: "Source file" (LOCKED 3 Dec 2026)

The owner chose this direction (option 2 of 10) and locked it for all upcoming episodes, Short (1080×1920) and full-length (1920×1080), Malayalam and English. It replaces style v2 (green / white with the giant episode number). Do not change it without his approval. Before any render, show still previews of both versions and wait for his explicit confirmation.

## Idea
The whole frame is the episode's own code file:
- each step is a component (`export const Step2 = () => (` / `<Step n={2} of={7}>`);
- the step title is a `<Title>…</Title>` line;
- the screen recording is a `<Preview src="…" />` block;
- the subtitle sits under `// what the voice says`;
- a green status bar shows the step and the running time.

## Tokens
| Use | Value |
|---|---|
| Background | `#E8F1E4` |
| Line-number gutter | `#DCE9D6` |
| Ink | `#0f1d0b` / `#1f2b1c` |
| Brand green: title text, status bar, preview outline | `#2f7d14` |
| Code keywords | `#7a3fb0` |
| Component and tag names | `#1d4ea8` |
| Strings | `#2f7d14` |
| Comments | `#7d9776` |
| Line numbers | `#9db394` |
| Preview background | navy `#0b1222` |

- **Fonts:**
  - Space Grotesk 700 for the title;
  - IBM Plex Mono 500 for code, comments and the status bar;
  - Noto Sans Malayalam 600 for the subtitle.
- **Logo:** the original logo on a navy badge, top-left, just right of the line-number gutter and aligned with the code text (x 146 in the full film, 106 in the Short). The file name `episode-00N.tsx`, plus the handle in the full film, sits top-right.

## 1920×1080 full film
- Gutter: 120px.
- Code lines start at top 120.
- Title: one line at top 232, 112px, fitted to 1700px.
- `<Preview>` label at top 372. Preview at left 180, top 438, 920 wide.
- Right column at left 1150, width 700: the voice comment and caption (38px), and a `// note` per step.
- `</Step>` at top 978.
- Status bar: 34px, showing `Ln … | step n / 7 | mm:ss / 03:00`.
- **Device hidden:** when the screen has nothing to show (`CFG.HIDE`), the preview and its label fold away, and the title turns into a large multi-line `<Title>` block of up to 150px.
- **Outro:** `<Like /> <Share /> <Subscribe />` buttons in place of the title, a `<Preview src="episode-00N+1" />` teaser, and `// coming next` with a headline plus the voice comment on the right.

## 1080×1920 Short
- Gutter: 84px.
- Code lines start at top 190.
- `<Title>` block: 4 lines at 104px, at top 300.
- `<Preview>` from x 104 to 1050, at top 820.
- Voice comment at 1380, `</Step>` at 1640, handle at 1730.
- Status bar: 44px, showing `step | EP 00N | time`.
- **Outro:** "Full video. Every step." with a play-button preview of the full film, plus `// on our channel: 7 chapters, 3:00`.

## Using it
1. Put `e9_chrome.js` in the project's `parts/`. Write `e8_cfg.js` with:
   - `CFG.V`, `EP`, `STEPS` (`a`, `no`, `name`, `title`, `card.v` as the note, `card2`, `file`);
   - `OUTRO`, `OUT_AT`, `OUT_SCREEN`, `HIDE`, `BTNS`.
2. Patch `f_render.js` to call `chrome(t)`, and copy `fonts/` to `fonts2/`.
