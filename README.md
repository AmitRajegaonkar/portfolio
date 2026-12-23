# Amit Rajegaonkar - Portfolio

Personal portfolio for **Amit Rajegaonkar**, a final-year Computer Science student focused on backend development, applied AI, and product engineering.
Dark, technical builder aesthetic with a lime accent - hero, animated stats, a
git-branch experience timeline, project case studies with an image/video
lightbox, skills, about, and contact.

**Repo:** https://github.com/AmitRajegaonkar/portfolio

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** with **shadcn/ui** primitives (Badge, Button, Card, Separator, Sheet, Navigation Menu)
- **Framer Motion** for scroll reveals, count-ups, and the lightbox
- `next/image` for optimized images, `next/font` for fonts (custom `main_font.otf` headings, Inter body, Space Mono labels)
- YouTube/Vimeo demo embeds with a custom mute/controls layer

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with `tsc --noEmit` |

## Project structure

```
app/
  page.tsx                  # Main single-page site (sections)
  projects/[slug]/page.tsx  # Dynamic project case-study pages (SSG)
  layout.tsx                # Fonts + metadata
  sitemap.ts / robots.ts    # SEO
components/                 # Section + UI components (hero, stats, experience, ...)
lib/projects.ts            # Single source of truth for all project data
public/imgs/               # Project images (numbered project files and gallery photos are tracked in git)
public/Amit_Rajegaonkar_Resume.pdf
```

## Editing content

All project copy, tech stacks, demo video URLs, and GitHub links live in
[`lib/projects.ts`](lib/projects.ts). Add a YouTube/Vimeo URL to a project's
`videos` array or a repo URL to its `github` field and it appears automatically.

### Images

Only the **single-digit numbered images** (`1.jpg`, `2.png`, ...) in each
`public/imgs/<project>/` folder are used and tracked in git. Raw photos and
`.mp4` files are git-ignored (see [`.gitignore`](.gitignore)) to keep the repo
small - drop a numbered image into the right folder to add it to a project.

## Deploying to Vercel

This is a zero-config Next.js app - Vercel detects everything automatically.

1. Push to GitHub (already done).
2. On [vercel.com/new](https://vercel.com/new), **Import** the
   `AmitRajegaonkar/portfolio` repository.
3. Framework preset: **Next.js** (auto-detected). No build settings needed.
4. (Optional) Set `NEXT_PUBLIC_SITE_URL` to your final domain so the sitemap
   and social tags use it instead of the auto deployment URL.
5. Click **Deploy**.

Every push to `main` triggers an automatic production deploy; pull requests get
preview deployments. The six project pages are statically generated at build
time (SSG) and the home page is static, so the site is fully CDN-cached.
