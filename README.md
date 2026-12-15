# Meghnath Varande — AI/ML Developer Portfolio

A responsive portfolio website built with **React**, **TypeScript**, **Tailwind CSS**, and **Lucide Icons**, recreating the warm oat-and-olive glassmorphic aesthetic and section flow of the reference design while presenting Meghnath Varande's verified education, technical skills, projects, certifications, internship selection, and contact details.

## Project Structure

```text
protfolio/
├── index.html                  # Vite entry point
├── preview.html                # Zero-build standalone preview (shares src/styles/portfolio.css)
├── package.json                # Dependencies and scripts
├── tailwind.config.js          # Tailwind configuration (Sora + JetBrains Mono, oat/olive tokens)
├── tsconfig.json               # TypeScript strict configuration
├── vite.config.ts              # Vite config
└── src/
    ├── main.tsx                # React mount
    ├── App.tsx                 # Main application shell, theme state, scroll spy, modals
    ├── data/
    │   └── portfolioData.ts    # Typed, verified personal, education, skill, project & cert data
    ├── styles/
    │   └── portfolio.css       # Design tokens (light & dark), glassmorphism, bento grid, 3D hover, animations
    └── components/
        ├── ParticleCanvas.tsx  # Full-viewport drifting ambient particle canvas
        ├── Navbar.tsx          # Centered floating pill nav, theme toggle, mobile <MENU/> drawer
        ├── Hero.tsx            # Two-column hero with MV emblem, highlights & verified fact tiles
        ├── About.tsx           # 3-column bento grid (Profile, Focus & Languages, Datheon Selection, Map, Education)
        ├── Skills.tsx          # Categorized skills with proficiency badges (no percentage bars)
        ├── Projects.tsx        # Filterable 9-project card grid + detail modal + GitHub links
        ├── Certifications.tsx  # 6 primary credential cards + 9 additional resume courses
        ├── Contact.tsx         # Contact cards + honest mailto-backed message composer
        ├── ResumeModal.tsx     # Printable resume summary modal (and ready for public/resume.pdf)
        └── Footer.tsx          # 3-column footer + copyright
```

## Local Development (Node.js)

1. Install Node.js 18+ from https://nodejs.org/
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Instant Preview (Without Node.js)

Open `preview.html` via any static local HTTP server (or directly in a browser) to preview the complete portfolio using the shared `src/styles/portfolio.css` design system.

## Adding Optional Personal Assets

- **Resume PDF**: Save your PDF at `public/resume.pdf` (and update `HAS_RESUME_PDF` in `src/data/portfolioData.ts` to `true` to enable direct PDF download alongside the printable resume modal).
- **Profile Photo**: Save a square portrait (`600×600` px `.webp` or `.jpg`) at `public/profile.webp` and swap it into `Hero.tsx` and `About.tsx`.

## Deployment

- **Vercel / Netlify**: Connect the GitHub repository, set build command to `npm run build`, and output directory to `dist`.
- **GitHub Pages**: Build `dist/` via GitHub Actions (`actions/deploy-pages`) or configure Vite `base` if hosted under a repository subpath.
