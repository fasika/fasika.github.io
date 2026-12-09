# Personal website — Fasika Minda Melese

Static site in plain HTML, CSS and JavaScript. No build step.

```
index.html          Home: bio, interests, current projects, selected pubs, news
research.html       Projects, research areas, work in progress, grants
publications.html   Full list with type filters
teaching.html       Courses, mentoring, workshops
experience.html     Professional roles, education, honors, service, skills
contact.html        Email, profile links, affiliation
404.html            GitHub Pages "not found" page
css/style.css       All styles (light/dark theme tokens at the top)
js/main.js          Theme toggle, mobile menu, links, publication filters
assets/             favicon.svg, add headshot.jpg here
```

## Quick edits

- **Profile links** (Scholar, ORCID, LinkedIn, GitHub): fill in the URLs in `SITE_LINKS` at the top of `js/main.js`. They update every page. Links with an empty URL are hidden on the live site and show as dashed placeholders when you preview locally.
- **Syllabi & evaluations**: put PDFs in `materials/` and add their paths to `COURSE_DOCS` in `js/main.js`. Courses without a file show an "On request" email link.
- **Consultation booking**: the Calendly link is set in `SITE_BOOKING` in `js/main.js`.
- **Headshot**: `assets/2026-12-08-fasika-headshot-retouched-portrait.jpg` (4:5). To swap it, replace the file or update the `<img>` in `index.html`.
- **Colors**: edit the CSS variables in `:root` (light) and `[data-theme="dark"]` (dark) at the top of `css/style.css`.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy to GitHub Pages

1. Create a repo named `<your-username>.github.io` for a root URL, or any name for `/<repo>/`.
2. Push these files to the `main` branch.
3. In the repo, go to **Settings → Pages → Source: Deploy from a branch → `main` / root**.

The site uses only relative links, so it works at either URL. `.nojekyll` tells GitHub Pages to serve the files as they are.
