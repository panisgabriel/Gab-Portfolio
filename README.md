# Gabriel S. Panis — Personal Portfolio

A Memphis-meets-Malachite personal portfolio website built with **Vite + React + TypeScript**, **Tailwind CSS**, **Framer Motion**, and self-hosted **@fontsource** typography.

## Features
- **Cohesive Visual Identity**: Dark malachite-green depth (`#071A11` / `#07301a`), mint (`#66cc99`, `#d3feea`), and playful Memphis accents (hot pink `#F43F7E`, sunny yellow `#F5E942`, coral `#FF9F43`) defined as CSS variables in `src/styles/tokens.css`.
- **Distinctive Typography**: **Syne** display headlines, **DM Sans** body & italic sublines, and **Space Mono** uppercase tracked labels — self-hosted via `@fontsource`.
- **Single-File Content Management**: All editable text, education stops, skills, projects, socials, and contact details live in `src/data/content.ts`.
- **One-File Photo Swap**: Portrait image lives at `src/assets/profile.jpg` and is rendered through `src/components/ProfilePhoto.tsx`.
- **Accessible & Motion-Aware**: Semantic landmarks, skip link, 44px+ touch targets, keyboard-friendly navigation, and `prefers-reduced-motion` support.

---

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Start the dev server**:
   ```bash
   npm run dev
   ```
3. **Create a production build**:
   ```bash
   npm run build
   ```
   The compiled static site outputs to `dist/`. You can preview it locally with `npm run preview`.

---

## Editing Portfolio Content

Open **`src/data/content.ts`**. Every section reads directly from `portfolioContent`:
- `profile`: Name, brand mark, hero subline, role, location, status badge.
- `introParagraphs`: About section intro text.
- `marqueeItems`: Scrolling ticker words.
- `infoCards`: The 4 dark-UI summary cards (`CURRENT INSTITUTION`, `CAREER GOAL`, `CORE FOCUS`, `GUIDING BELIEF`).
- `education`: Academic timeline entries (`TODO` items mark past schools waiting to be filled in).
- `skills`: Sticker chip categories (`Web Development`, `Software Development`, `Database Management`, `Networking and IT Support`).
- `projects`: Project cards (`isPlaceholder: true` shows a placeholder badge; set to `false` and add `liveUrl`/`repoUrl` when ready).
- `socials` & `contact`: Social handles/URLs and contact email address.

---

## Swapping the Owner Photo

1. Replace `src/assets/profile.jpg` with your new portrait photo (keep the filename `profile.jpg`, or update the import inside `src/components/ProfilePhoto.tsx`).
2. `ProfilePhoto.tsx` uses `object-cover object-top` inside an organic blob/arch mask, so portrait photos of varying aspect ratios remain centered on the face.

---

## Deploying to Vercel

### Option A: GitHub Import (Recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects Vite:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel
```
Follow the prompts to link and deploy, then run `vercel --prod` for production.
