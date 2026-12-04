# SHANMUKH — Creative & Technology Portfolio

**"Think like a Director."** — `IMAGINE. CREATE. AUTOMATE.`

A frontend-only, static-friendly Next.js App Router portfolio showcasing Shanmukh's work across AI filmmaking, AI VFX, creative technology, workflow automation, AI education, and software development.

---

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion, GSAP (ScrollTrigger)
- **3D WebGL:** Three.js, React Three Fiber, Drei (with automatic WebGL & `prefers-reduced-motion` fallbacks)
- **Smooth Scrolling:** Lenis
- **Icons:** Lucide React
- **Deployment Target:** Vercel (via GitHub)

---

## Project Structure

```text
shanmukh-portfolio/
├── public/
│   └── assets/
│       ├── photos/          # Photos & visual art (.jpg, .jpeg, .png, .webp, .avif)
│       ├── videos/          # AI films & reels (.mp4, .webm, .mov)
│       ├── projects/        # Featured project media
│       ├── thumbnails/      # Custom thumbnails matching video/project filename slug
│       ├── profile/         # Portrait image for the About page
│       └── documents/       # Optional PDFs
├── scripts/
│   └── generate-assets.ts   # Automatic asset discovery script
├── src/
│   ├── app/
│   │   ├── page.tsx         # Home page
│   │   ├── photos/page.tsx  # Photos & Visual Creations gallery
│   │   ├── videos/page.tsx  # Cinematic Video portfolio
│   │   ├── about/page.tsx   # Biography, skills, journey & 8 selected projects
│   │   ├── not-found.tsx    # Custom 404 page
│   │   ├── template.tsx     # Smooth page transition wrapper
│   │   ├── layout.tsx       # Root layout, Roboto & Ropa Sans fonts, SEO metadata
│   │   └── globals.css      # Brand design tokens & cinematic helpers
│   ├── components/          # Modular UI, 3D scene, lightbox, galleries, cards
│   ├── config/
│   │   ├── site.ts          # Brand copy, navigation, and social/contact URLs
│   │   ├── projects.ts      # Disciplines, skills, journey & selected projects
│   │   └── assets-metadata.json # Optional central overrides for asset metadata
│   ├── data/
│   │   └── assets-manifest.json # Auto-generated asset manifest
│   ├── hooks/
│   ├── lib/
│   └── types/
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Adding Images, Videos & Updating the Asset Manifest

This portfolio automatically discovers local files placed inside `public/assets/`. **No manual React component edits are needed when adding new media.**

1. **Photos:** Drop `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` files into `public/assets/photos/`.
   - Optional category subfolders work automatically (e.g. `public/assets/photos/ai-character-design/krishna-character-design.webp`).
2. **Videos:** Drop `.mp4` or `.webm` files into `public/assets/videos/`.
   - Recommended category subfolders: `ai-films`, `ai-commercials`, `ai-vfx`, `ai-character-videos`, `ai-ugc`, `experiments`, `educational-content`.
   - *Note on `.mov` files:* `.mov` files only play in browsers that support their codec (for example H.264 on Safari). Convert `.mov` videos to H.264 `.mp4` or `.webm` for universal playback.
3. **Custom Thumbnails:** Drop an image with the same base filename into `public/assets/thumbnails/` (e.g. `thumbnails/ai-commercial-pizza-posto.webp` matches `videos/ai-commercial-pizza-posto.mp4`).
4. **Profile Portrait:** Drop a portrait image into `public/assets/profile/` to replace the default geometric portrait placeholder on `/about`.
5. **Optional Metadata Overrides:**
   - Either add a JSON sidecar beside the file (e.g. `krishna-character-design.webp.json`), or add an entry under `"overrides"` in `src/config/assets-metadata.json`.
   - Supported fields: `title`, `category`, `description`, `tags`, `thumbnail`, `featured`, `year`, `order`.
6. **Regenerate the Manifest:**
   ```bash
   npm run generate-assets
   ```
   > **Important:** Because this is a static frontend portfolio, adding or removing files in `public/assets/` requires regenerating the manifest and rebuilding/redeploying (`npm run build`) for changes to appear in production. Both `npm run dev` and `npm run build` automatically run `npm run generate-assets` before Next.js starts.

---

## Configuring Contact & Social Links

Edit `src/config/site.ts` (`socialLinks`) to add your Email, LinkedIn, GitHub, Instagram, and YouTube URLs. Empty links are automatically hidden in the UI.

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Verification

```bash
npm run build
npm run start
```

---

## GitHub Setup & Vercel Deployment

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Build SHANMUKH portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Deploy on Vercel:**
   - Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
   - Import your GitHub repository.
   - Keep the default **Next.js** framework preset (Build Command: `npm run build`, which automatically runs `npm run generate-assets && next build`).
   - No environment variables, database, or external storage credentials are required.
   - Click **Deploy**. Whenever you push new media files under `public/assets/` to `main`, Vercel automatically rebuilds the asset manifest and deploys the updated portfolio.
