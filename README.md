# Rohit Khandsole — Interactive 3D Professional Portfolio

A production-ready interactive 3D portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, and **Recharts**.

---

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm run preview
```

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run test
npm run format:check
```

---

## Architecture

```text
rohit-khandsole-portfolio/
├── public/
│   ├── assets/
│   │   ├── certificates/        # Privacy-redacted public certificate PDFs + thumbnails/
│   │   ├── images/              # Social preview image (og-preview.png)
│   │   └── resume/              # Sanitized public resume PDF (Rohit_Khandsole_Resume.pdf)
│   ├── favicon.svg              # Custom RK monogram favicon
│   └── robots.txt
├── src/
│   ├── components/              # Modular UI sections (Navbar, Hero, About, Experience, Skills, Projects, AnalyticsLab, Education, Certifications, GitHub, Resume, Contact, Assistant)
│   ├── scenes/                  # Lazy-loaded Three.js 3D scenes (HeroScene, DataSphere, SkillCloud)
│   ├── data/                    # Centralized factual profile, skills, projects, experience, education & certificate data
│   ├── hooks/                   # Theme, active section observer, reduced-motion & WebGL preferences
│   ├── styles/                  # Tailwind base, glassmorphism & print-friendly styles
│   └── utils/                   # Subpath-safe asset resolution (assetUrl)
├── tests/                       # Automated unit & privacy integrity tests
└── .github/workflows/deploy.yml # Automated GitHub Pages build & deployment workflow
```

---

## Deployment Guides

### 1. GitHub Pages (Subpath Compatible)
The project uses relative asset resolution (`base: './'` in `vite.config.ts`) and hash-based section navigation so all styles, scripts, certificates, and resume PDFs work cleanly under `https://<username>.github.io/<repo-name>/`.

1. Push the repository to GitHub (e.g., `main` branch).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. `.github/workflows/deploy.yml` runs `npm ci`, `npm run typecheck`, `npm run build`, and deploys `./dist`.

### 2. Vercel
1. Import the GitHub repository in Vercel.
2. Framework preset: **Vite** (`npm run build`, output directory: `dist`).
3. Deploy — no backend or paid API is required.

### 3. Netlify
1. Connect the repository in Netlify.
2. Build command: `npm run build` | Publish directory: `dist`.
3. Optional: copy `.env.example` variables in Site Settings if you later configure `VITE_CONTACT_ENDPOINT`.

---

## How to Maintain & Update Your Portfolio

### Update Personal Information
Edit `src/data/profile.ts`:
- Update `heroHeadline`, `secondaryTagline`, `introduction`, `aboutBackground`, `availability`, `email`, `linkedin`, `github`, or `highlights`.

### Add or Update Projects
Edit `src/data/projects.ts`:
- Add completed projects to `COMPLETED_PROJECTS` or scoped training briefs to `BRIEF_ONLY_PROJECTS`.
- Provide `title`, `subtitle`, `categories`, `coverTheme`, `businessProblem`, `objective`, `methodology`, `techStack`, `findings`, and `limitations`.

### Replace Your Monogram Avatar with a Photograph
1. Place your professional headshot (e.g. `public/assets/images/profile.jpg`).
2. In `src/components/About/About.tsx`, replace the `RK` monogram avatar `<div>` with an `<img>` using `src={assetUrl('assets/images/profile.jpg')}` and descriptive `alt="Rohit Khandsole headshot"`.

### Update Your Resume
1. Remove any personal phone number or private identifiers before publishing.
2. Save the approved public PDF at `public/assets/resume/Rohit_Khandsole_Resume.pdf` (overwrite the existing file; all download buttons automatically link to it).

### Add New Certificates
1. Save a public-safe PDF copy (without personal roll/candidate codes or private QR links) in `public/assets/certificates/`.
2. Save a lightweight PNG/WebP thumbnail in `public/assets/certificates/thumbs/`.
3. Append a new entry to `CERTIFICATES` in `src/data/certificates.ts`.

---

## Security & Privacy Notes
- Do not commit `.env` files, database credentials, API tokens, raw client datasets, or unredacted personal documents.
- Public certificates and resume assets included in `public/assets/` have had verification codes, roll numbers, QR codes, candidate photos, and personal phone numbers removed.
