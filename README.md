# AWS Quiz Pro

Framework-free, GitHub Pages-ready PWA for certification study. The included eleven JSON sets contain questions 1–1019 extracted from the supplied ExamTopics PDFs.

## Data provenance

The Q&A PDFs provide `Correct Answer` fields and separate community vote distributions. Questions 1–20 retain the curated explanations from the supplied sample ZIP. Questions 982–1019 came from an image-only PDF and were processed with offline OCR. Question 1006 has no answer field in the source and is explicitly labeled as inferred. Question 868 omits option A in the source. Treat this material as study guidance and verify disputed answers against current AWS documentation.

## Run locally

Browsers block JSON loading and service workers from `file://`. From this folder run:

```powershell
python -m http.server 8080
```

Open `http://localhost:8080`. For GitHub Pages, publish this folder so `index.html` is at the configured Pages root.

## Add or replace question sets

1. Add JSON arrays under `data/` using the same structure as `set01.json`.
2. List each filename in `data/sets.json`.
3. Add each filename to `CORE` in `service-worker.js` for immediate offline caching.
4. Change the cache version in `service-worker.js` whenever deployed files change.

Question objects use `id`, `question`, `multi`, `answers`, `correct`, `community`, and `explanation`. Progress, selections, results, bookmarks, review-later flags, current question, and last study time remain on the device in LocalStorage.

## Shortcuts

- `1`–`6`: select answers
- `Space`: check answer
- `Left` / `Right`: previous / next
- `B`: bookmark
- `R`: review later
- `J`: palette/search
- `Escape`: close palette
