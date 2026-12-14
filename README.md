# Noordeep Cheema · Portfolio

A hand-built, dependency-free portfolio (plain HTML/CSS/JS, self-hosted fonts). No build step needed to view it.

## Publish on GitHub Pages (5 minutes)

1. Create a new GitHub repo (e.g. `portfolio`, or `<your-username>.github.io` for a root URL).
2. Upload everything in this folder (drag-and-drop on github.com works, or use git):
   ```bash
   git init && git add . && git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The included workflow runs on every push to `main`. Your site appears at
   `https://<your-username>.github.io/<repo>/` (watch progress in the **Actions** tab).

## Adding photos and videos (the part you'll do often)

Drop files into a category folder under `media/`:

```
media/
  cansat/        capstone/        rocketry/        leadership/        projects/
```

- Any new sub-folder becomes a new gallery filter automatically (e.g. `media/aeris/`).
- **Project cards pick up media from the folder named in their `media:` field** in `data/site.js`
  (e.g. put AERIS photos in `media/aeris/` and they appear on the AERIS card and in the gallery).
  Folders already wired to projects: `cansat`, `capstone`, `rocketry`, `leadership`. Pre-wired but empty:
  `aeris`, `rheos`, `shielding`, `drone`, `collins`, `pid`, `rotary`, `mars`.
- Just push. The GitHub Action converts iPhone `.HEIC` → JPG and `.MOV` → MP4, shrinks oversized photos,
  makes video poster frames, and rebuilds the gallery list. You can drag raw phone files straight in.
- Optional captions: add an entry to `media/captions.json` keyed by `folder/filename-without-extension`:
  ```json
  "aeris/demo-day": { "title": "Demo day", "caption": "Presenting the digital twin.", "featured": true }
  ```
  `"featured": true` puts a photo in the rotating hero "camera feed". Without a caption, the title comes from the filename.
- Keep videos short and under ~25 MB (GitHub blocks files over 100 MB).

To preview locally: `python tools/build_media.py` (refreshes `data/media.js`), then `python -m http.server` and open http://localhost:8000.

## Editing text

Everything lives in `data/site.js`: headline, stats, experience, projects, awards, skills, links.
Set `github:` there once you want a GitHub button to appear. Replace the PDFs in `assets/docs/` to update downloads.

## Note on privacy
The CV PDF in `assets/docs/` includes your phone number and will be public. Swap in a version without it if you prefer.
