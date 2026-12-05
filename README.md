# charlessss0701 — Portfolio

An original, lightweight personal portfolio built with HTML5, CSS3, and vanilla JavaScript. It is designed as a flexible starting point: personal details, projects, writing, and experience can be added as they take shape.

## Run locally

No build step or dependencies are required. From this directory, start a static server:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Project structure

```text
.
├── index.html
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   └── favicon.svg
└── .github/workflows/deploy.yml
```

## Personalize

- Update the display name, intro, contact address, and social links in `index.html`.
- Add real work to the `#work` section when projects are ready to share.
- Add confirmed roles or milestones to `#experience` and writing to `#journal`.
- Adjust colors, typography, spacing, and responsive behavior in `assets/css/styles.css`.
- Add interaction in `assets/js/main.js`.

The project and experience sections intentionally contain no invented work history or portfolio items. The geometric cube is rendered in CSS; the site includes no copied profile imagery or third-party artwork.

## Deploy

The GitHub Actions workflow publishes the repository root to GitHub Pages whenever changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## License

Copyright © 2026 charlessss0701. All rights reserved.

