# Real run: Remotion Agent Skills (2 Dec 2026), used in the video

Project: `npx create-video@latest --yes --blank --skills noctis-ad` (Remotion 4.0.548; skills in .claude/skills).
One request, no follow-ups:

    /remotion-create Make a 10-second cinematic launch ad for the Noctis Ø1 electric hypercar.

Claude followed remotion-create → remotion-markup / best-practices, built 4 scenes (Ignition, Silhouette, Velocity, Reveal) with TransitionSeries fades, and rendered `ad.mp4` (1920×1080, 30 fps, 10.000 s). The specs shown (1.9 s, 1,500 kW, 640 km) were invented by Claude since the prompt gave none.
Environment-only deviations: Google Fonts blocked, so Michroma/Inter were copied from @fontsource (OFL); Studio not opened (no browser); render used a local headless Chromium.
