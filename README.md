# Aidann Gruwell — Portfolio

A fresh portfolio site, built from scratch. Plain HTML, CSS, and JavaScript,
no build step, ready for GitHub Pages.

## Pages

- `index.html` — Home: intro + 3 featured pieces
- `work.html` — Work: 20 samples, filterable by category
  - Web and data (9), Marketing (6), Writing (5)
- `experience.html` — Experience: jobs + leadership
- `about.html` — About: bio + skills
- `contact.html` — Contact: email + resume

## How to use it

1. Replace the placeholder titles and descriptions with your real work.
   Each work card is one `article` with a `data-category` of
   `web-data`, `marketing`, or `writing`. Keep the counts in the filter
   buttons in sync if you add or remove pieces.
2. Fill in the bio, skills, and experience entries.
3. Add your resume as `assets/resume.pdf` so the Contact page link works.
4. To preview locally, open `index.html` in a browser, or serve the folder:
   `python3 -m http.server` from this directory, then open
   http://localhost:8000.

## Publishing

This repo is set up for GitHub Pages. Push to the `main` branch, then enable
Pages in the repo settings (Deploy from a branch, branch `main`, folder `/`).
