# TheOwlStack visual style v2: GREEN (LOCKED 3 Dec 2026)

The owner confirmed this green style on 3 Dec 2026 as the standard for every episode from EP 002 onwards: Short and full-length film, Malayalam and English. Do not change it without his approval. A white "reverse" theme exists only as a comparison (`?t=light`); it is not used for videos.

## Files
| File | Use | Preview URL |
|---|---|---|
| `short_1080x1920.html` | Short main frame | `?n=0&d=type&l=ml\|en&ep=N` |
| `full_1920x1080.html` | Full-length main frame | `?l=ml\|en&ep=N` |
| `outro.html` | Outros (`o=v` Short 1080×1920, `o=h` full 1920×1080) | `?o=v\|h&l=ml\|en&ep=N` |
| `reference/` | Approved frames (`locked_*`) | |

## Shared identity (both resolutions)
- **Background:**
  - green gradient `#5fb82a → #3f9418 → #2a700f → #1d540a`;
  - lime-white glow top-left, darker green glow bottom-right;
  - grid at 0.4 opacity.
- **Text:** all white.
- **Giant episode number:**
  - Montserrat 900. Fill `rgba(6,34,2,.40)` plus a white outline copy at `rgba(255,255,255,.5)`.
  - The first digit is cropped off the left edge and the last digit off the right. Size and placement are fixed for every episode; with 3+ digits, middle digits sit evenly between the edge digits.
  - 1080×1920: 1720px, top 120, reference offset −560.
  - 1920×1080: 1360px, top −150, reference offset −470.
- **Corner brackets:** inset 24, 56px arms, 5px thick, `rgba(6,34,2,.40)`.
- **Header:**
  - Left: the original logo on a navy badge (`#0b1222`, radius 14), then "| EP 00N".
  - Right: "step / total — step name".
  - JetBrains Mono, 24px, weight 600.
- **Footer:**
  - Handle on the left (@TheOwlStackMalayalam or @TheOwlStack), timecode on the right.
  - White progress bar under the footer row.
- **Device:**
  - straight (no tilt), rounded corners (22 outer, 8 screen);
  - dark window with traffic lights and a file label;
  - no sparkle.
- **Prompt and callout card:** white, rotated −2.5°, overlapping the device's bottom-left.
- **Subtitles:** Noto Sans Malayalam 600 (Montserrat for English). Key words sit in white tags with dark green text.

## 1080×1920 Short: centre block, gaps locked
Step pill (top 270), topic pill (342), title at 98px on two lines (442), device 840 wide (left 120, top 752), prompt card (left 66, top 1226), subtitle (1478).

## 1920×1080 full-length
- **Left column** at left 140: step pill, topic pill, title at 92px on two lines.
- **Right:** device 880 wide (left 900, top 206), with the card overlapping its bottom-left.
- **Subtitle:** centred on one line at top 858.

## Outros
- **Short:**
  - "Full video. Every step.", with the device showing a dimmed preview of the full film and a play button;
  - a white "ON OUR CHANNEL · 7 CHAPTERS" card with chapter tags;
  - a call-to-action subtitle.
- **Full-length:**
  - "Like. Share. Subscribe." with LIKE and SHARE outline buttons and a white SUBSCRIBE button;
  - a "COMING NEXT · EP 00N+1" device and card;
  - a call-to-action subtitle.
- **Both:** step 07 / 07 with all dots filled, and a "THAT'S A WRAP" tag.
