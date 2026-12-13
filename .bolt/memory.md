# Project memory

## Product intent & audience

- Educational games website organized into 8 learning "zones" (mouse, keyboard, plug/digital, paint, puzzle, shield/online safety, microscope/science, building/engineering).
- Games are grouped by school-year levels (e.g. "F–Year 2") and have star ratings; users can vote a rating via a popup.
- Has a "Top", "Favs", and "InFocus" listing/panel; InFocus appears to be a lesson-style panel with live-sync status messaging ("Live-Synced", "Sync failed") — suggests a teacher/classroom-facing live sync feature.
- Audience inferred to be young students and teachers.

## Brand personality & voice

- Playful, emoji-rich, kid-friendly UI (icons on every game card, zone buttons, status messages).

## Visual design & UX direction

- Zone navigation as a row of 8 icon buttons at the top of the page.
- Game cards include a title, score with gold star emoji, and a detail banner containing a small icon/picture and a bulleted subtitle.
- Clickable star widgets in rating/voting popups.
- Design itself was healthy; a past bug was pure text encoding corruption, not layout.

## Decisions, constraints & rationale

- Files are expected to be UTF-8; a past incident corrupted all emoji/special characters (stars, zone icons, game-card icons, em-dashes in descriptions, status symbols) into "?" bytes. These were rebuilt in place. Some original game icons were unrecoverable and replaced with sensible equivalents (user may request corrections).
- Encoding integrity should be preserved: avoid introducing non-UTF-8-safe writes; verify emoji/dash characters survive edits and file saves.
- Keep the underlying game logic file valid after bulk text repairs.

## Open questions & assumptions

- Exact original icons for some game cards were lost; replacements are provisional.
- The "Live-Synced" InFocus status implies a backend/sync dependency whose details are not yet known.
- Assumed audience/classroom context is inferred from year-level labels, not confirmed.