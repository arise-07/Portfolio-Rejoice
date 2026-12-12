# Edwer Rejoice — Portfolio

Personal portfolio website of **Edwer Rejoice**, a Computer Science and Engineering student at Karpagam Institute of Technology, focused on software development and full-stack development.

It is a single-page site with a dark theme and a terminal-inspired design. It's built with plain HTML, CSS and JavaScript, with no frameworks, build step or dependencies.

## Sections

| # | Section | What it shows |
|---|---------|---------------|
| 01 | Hero | Name, rotating role, CGPA and highlights |
| 02 | About | Summary, `system.info` panel, current focus |
| 03 | Skills | Bento grid of languages, web, database, tools and problem-solving platforms, with a category filter |
| 04 | Projects | Smart Save AI, AgriChain, Hostel & Personal Expense Manager. Each has a concept-flow diagram and a "README" details panel |
| 05 | Resume | Download button for the resume PDF |
| 06 | Contact | Contact cards, social links, and a contact form that sends to WhatsApp |

## Features

- Responsive layout for desktop, tablet and mobile
- Scroll-reveal animations, a custom cursor (mouse and trackpad only) and a back-to-top button
- Project details open in an accessible dialog with focus trapping; Esc closes it
- Contact form with client-side validation. Submitting opens WhatsApp with the message pre-filled
- Honours `prefers-reduced-motion`, includes a skip link, and uses semantic, labelled markup

## Project structure

```
.
├── index.html   # All page content and markup
├── style.css    # All styles (design tokens at the top, responsive rules at the bottom)
├── script.js    # Navigation, skills filter, project dialog, contact form, animations
├── site.webmanifest   # App name + icons for Android / installed use
└── assets/
    ├── icons/         # "R" favicon: SVG, ICO, PNG 16/32/48, apple-touch-icon (180), 192, 512
    └── resume/
        ├── edwer_rejoice_resume.pdf   # Linked from the nav, mobile menu and Resume section
        ├── resume-data.js             # Generated copy of the PDF for downloads from file://
        └── build-resume-data.py       # Regenerates resume-data.js
```

## Running locally

No installation is needed. Open `index.html` in a browser, or serve the folder so relative paths behave as they will in production:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

The resume buttons always download the PDF, even when `index.html` is opened straight from disk. Browsers block normal downloads on `file://` pages, so in that case the PDF is built from `assets/resume/resume-data.js` instead.

## Configuration

| What | Where |
|------|-------|
| WhatsApp / phone number | `WHATSAPP_NUMBER` in `script.js` (country code + number, digits only). It fills in the phone card, the WhatsApp link and the form's WhatsApp submission. |
| Contact email | `TO` in `script.js`, plus the `mailto:` links in `index.html` |
| Optional form backend | Set `data-endpoint` on `<form id="contactForm">` (e.g. a Formspree URL). The form then POSTs JSON to it instead of opening WhatsApp. |
| Project details dialog | The `PROJECTS` object in `script.js` |
| Rotating hero roles | The `roles` array in `script.js` |
| Colours and fonts | CSS variables in `:root` at the top of `style.css` |

## Assets

- `assets/resume/edwer_rejoice_resume.pdf`: the resume. It's used by the nav "Resume" link, the mobile menu, and the Resume section's Download and Preview buttons. To update the resume, replace this file (same name), then run `python3 assets/resume/build-resume-data.py` so `resume-data.js` matches it.
- `assets/icons/`: the royal "R" monogram (neon green `#98ED16` on black). Small sizes (`favicon.svg`, `favicon.ico`, 16/32/48 PNGs) use the serif R alone so it stays crisp in browser tabs. Large sizes (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) add a crown above it.

## Deployment

It's a static site, so it works on any static host: GitHub Pages, Netlify, Vercel or Cloudflare Pages. Publish the folder as-is.

After deploying, uncomment the `canonical` and `og:url` tags near the top of `index.html` and set them to the live URL.

## Contact

- Email: [edwerrejoice@gmail.com](mailto:edwerrejoice@gmail.com)
- GitHub: [EDWERREJOICE](https://github.com/EDWERREJOICE)
- LinkedIn: [edwer-rejoice-e](https://www.linkedin.com/in/edwer-rejoice-e-565128382)
- LeetCode: [EDWER_REJOICE](https://leetcode.com/u/EDWER_REJOICE/)
- CodeChef: [kit_25csda32](https://www.codechef.com/users/kit_25csda32)
