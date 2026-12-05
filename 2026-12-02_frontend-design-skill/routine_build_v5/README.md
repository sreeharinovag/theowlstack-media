# Scheduled-run build (2 Dec 2026, about 3:15 pm IST). NOT uploaded.

This build was made by the daily production task. It ran alongside another session that pushed `frontend-design-skill-ml.mp4` (voice v2) and `voice/ml_take_v3.wav` (12 lines). The owner picks one; nothing from this folder has been uploaded or scheduled.

## Voice
- Voice v2 (2:32 pm splice) **failed** a strict Gemini review (AI Studio, 2:38 pm). Spliced lines l02, l03 and l05 have an audibly different timbre and EQ.
- A fresh **one-take v5** (Speaker 1 · Nyla · Promote, Option A lines, no sigh on l03, "ക്ലോഡ്" spelled out in l09) **passed** at about 3:10 pm. All 9 lines were present and complete, every line scored 4/5, and "Claude" was pronounced correctly. 41.29 s, sha256 acb6a142006651f483c5f02308daa4bc35f65babe98efa4465e799bddb2bffc1.
- It was downloaded on the laptop as `Downloads\owlstack_frontend-design_ml_take_v5.wav`. This task can't read Downloads, so the Malayalam render waits for that file in `D:\TheOwlStack\frontend-design-skill\voice\`.

## In this folder
- `frontend-design-skill-en.mp4`: English version, 48.3 s, −14.2 LUFS, −1.9 dBTP, no black frames. It's timed to the v5 Malayalam slots. Kokoro af_heart, Option A English lines.
- `thumbnail_1280x720.jpg` (ML) and `thumbnail_en_1280x720.jpg` (EN): split card made from the real plain page and the real skill page.
- `subtitles_en.srt` (EN video) and `subtitles_en_for_malayalam_video.srt` (English on the v5 Malayalam timing).
- `frontend-design-skill_source.zip`: film source (film.js, index.html, mix.py, prep_voice.py, master.sh, the real pages re-rendered at 2× with their real fonts, and the page's own pour-animation frames). To finish: put the take at `voice/ml_take.wav` and run `sh build.sh`.
