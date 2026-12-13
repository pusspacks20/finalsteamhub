# Project memory

## Product intent & audience

- Educational games website organized into 8 learning "zones" (mouse, keyboard, plug/digital, paint, puzzle, shield/online safety, microscope/science, building/engineering).
- Games grouped by school-year levels (e.g. "F–Year 2") with star ratings; users vote ratings via a popup.
- "Top", "Favs", and "InFocus" listings; InFocus is a lesson-style panel with live sync. Audience inferred to be young students and teachers (school context, likely LNPS STEAM).
- Intended to be embedded in the school's Google Site (Insert → Embed → By URL); the hub keeps its own branding — user explicitly did not want the Google Site's brand copied.

## Brand personality & voice

- Playful, emoji-rich, kid-friendly UI (icons on game cards, zone buttons, status messages).

## Visual design & UX direction

- Zone navigation as a row of 8 icon buttons at the top.
- Game cards: title, score with gold star emoji, detail banner with small icon/picture and bulleted subtitle.
- Clickable star widgets in rating/voting popups.
- InFocus status badge shows sync state ("Live on every device" on success) instead of old error strings.

## Decisions, constraints & rationale

- **InFocus live sync rebuilt on the project's Supabase database**, replacing a dead Google Apps Script link ("Sync failed" cause). Sync latency ~10s across devices; works inside the Google Site embed because it doesn't depend on page address.
- Star ratings also sync centrally via Supabase (shared table for lesson focus + ratings); Top sort and vote counts now work across devices.
- Offline resilience: lesson and votes cache locally and catch up when reconnected.
- Supabase key/connection details live in the page's config and project settings files — treat as sensitive; never store actual values in memory.
- The page script exists in two places (homepage inline copy + external file) — any script change must be applied to both and kept exact twins; external copy syntax-checked.
- Removed two legacy auto "fix broken stars" loops (only needed for a past corruption issue; they slowed the page).
- UTF-8 integrity matters: a past incident corrupted emoji/dashes into "?" bytes; avoid non-UTF-8-safe writes and verify special characters after edits. Some original game icons were unrecoverable and replaced with equivalents.

## Open questions & assumptions

- Exact original icons for some game cards remain provisional replacements.
- Supabase auto-timestamp helper unavailable; using a custom trigger instead.
- Site is not yet published — user must click Publish for fixes to go live and before embedding in the Google Site.
- Classroom/audience context inferred from year-level labels and school embed, not confirmed.