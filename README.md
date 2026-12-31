# Shubham Sunil Pawar — Portfolio Website

A futuristic, minimalist dark-mode personal portfolio built with semantic HTML, modern CSS, and vanilla JavaScript. No build tools or external frameworks required.

## Quick start
Double-click `index.html`, or serve the folder locally:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Replace placeholders (all configured in `js/config.js`)
1. **Cutout portrait photo**:
   - Save your transparent PNG cutout to `assets/shubham-cutout.png`.
   - In `js/config.js`, set `photo: "assets/shubham-cutout.png"`.
2. **Certificates** (supports `.png`, `.jpg`, `.webp`, or `.pdf`):
   - Save your certificate files in `assets/certificates/` (see `assets/certificates/README.txt` for suggested filenames).
   - In `js/config.js`, set each certificate's `file` field to the exact path.
3. **Project images & URLs**:
   - Save optional screenshots in `assets/projects/` (see `assets/projects/README.txt`).
   - In `js/config.js`, set `image`, `code`, and `demo` for each project.
4. **GitHub & Formspree**:
   - Paste your GitHub profile URL into `github` in `js/config.js`.
   - Optionally paste a Formspree endpoint into `formEndpoint` to submit the contact form straight to your inbox (otherwise it opens the visitor's email app prefilled).
5. **Resume**:
   - Replace `assets/Shubham_Pawar_Resume.pdf` with your updated file using the same name.

## Project structure
- `index.html` — semantic layout for Hero, About, Skills, Experience, Projects, Certifications, Education, Contact, and accessible certificate preview modal
- `css/style.css` — dark glassmorphism design system (`#101114` / `#17191F` / `#8B9EFF`), responsive grid, and reduced-motion support
- `js/config.js` — centralized configuration for photo, links, projects, certificates, and contact details
- `js/main.js` — interactions (navigation, scroll spy, role fade transition, certificate modal, copy buttons, form validation)
- `assets/certificates/` — placeholder folder for actual certificate images/PDFs
- `assets/projects/` — placeholder folder for optional project preview images
