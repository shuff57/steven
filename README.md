# steven

Steven Huff's interactive CV, live at **[steven.lefthanddev.com](https://steven.lefthanddev.com/)**.

It is a single scrolling page: a hero, an about section, experience, education, skills, a grid of
projects with demo videos, conference and professional-development records, and the full CV and
master's thesis as PDFs. A couple of small interactive maths figures (a normal distribution and a
trig curve) sit alongside the text.

## How it is built

| Part | What it is |
|---|---|
| Site | Next.js 16 (app router) and React 19, exported as a static site (`output: 'export'`). |
| Styling | Tailwind CSS 4, with a chalkboard theme in `src/styles/chalkboard.css`. |
| Motion | GSAP, Framer Motion and Lenis for scroll animation and smooth scrolling. |
| PDFs | `pdfjs-dist` renders the CV and thesis in the page. |
| Content | Plain TypeScript files in [`src/data/`](src/data). No CMS and no database. |

## Edit the content

Everything on the page comes from `src/data/`, so most changes touch no components:

| File | What it holds |
|---|---|
| `profile.ts` | Name, contact details and research and teaching interests. |
| `experience.ts` | Jobs and roles. |
| `education.ts` | Degrees, credentials and certificates. |
| `skills.ts` | Skills. |
| `projects.ts` | The project cards. Each can point at a demo video in `public/videos/`. |
| `conferences.ts`, `courseCatalog.ts` | Conferences and the course list. |

The CV and thesis PDFs are in `public/`. Replace `public/Curriculum Vitae.pdf` to update the CV.

## Run it locally

```sh
npm install
npm run dev
```

Open <http://localhost:3001>. `npm run build` writes the static site to `out/`, and `npm run lint`
runs ESLint.

### Demo videos

Raw recordings go in `public/videos/raw/`, which git ignores. `npm run compress-videos` compresses
them with ffmpeg into `public/videos/`, and only those compressed files are committed. The
`scripts/record-*-demo.mjs` scripts record the demos of individual projects.

## Deploy

The live site is a Cloudflare Worker with static assets. `wrangler.jsonc` serves `out/` on the
custom domain `steven.lefthanddev.com`. It is deployed by hand, so pushing does not publish it:

```sh
npm run build
npx wrangler deploy
```

`.github/workflows/deploy.yml` also builds the site for GitHub Pages on every push to the `cv`
branch, under the `/steven` path. That copy is not currently reachable (it returns 404), so treat
the Cloudflare deploy as the real one.

`cv` is this repository's default branch.
