# Yiğit Sancar Portfolio

Personal developer portfolio for yigitsancar.com.

The site positions Yiğit Sancar as a Software Engineer focused on backend engineering, cloud / DevOps and AI / RAG systems. It is designed as a premium dark, engineering-focused single-page portfolio with a prominent Company RAG case-study presentation.

## Tech Stack

- React
- Vite
- JavaScript / JSX
- CSS with centralized design tokens and responsive layouts
- Lucide React icons

Why this stack:

- The repository was already a React + Vite project, so the implementation keeps a familiar and fast frontend workflow.
- Plain CSS variables keep the design system transparent and easy to maintain without locking content into a component library.
- Lucide icons add consistent technical iconography with a small footprint.
- No heavy UI library or routing dependency is required for the current single-page portfolio.

## Development

```bash
npm install
npm run dev
```

Vite will print the local development URL, usually:

```bash
http://localhost:5173
```

## Production Build

```bash
npm run build
npm run preview
```

The production output is generated in:

```bash
dist/
```

## Content Configuration

Update these files when you want to change content:

- `src/config/site.js`
  - site name
  - domain
  - GitHub URL
  - LinkedIn URL
  - email
  - CV path
  - navigation

- `src/data/projects.js`
  - project titles
  - descriptions
  - tech stacks
  - GitHub URLs
  - live demo URLs
  - screenshots

- `src/data/experience.js`
  - internship / experience timeline content

- `src/data/skills.js`
  - skills, what-I-build cards and currently-building content

## CV

Add the PDF to:

```bash
public/cv/Yigit-Sancar-CV.pdf
```

Then update `src/config/site.js`:

```js
cv: "/cv/Yigit-Sancar-CV.pdf"
```

Until configured, the CV action is intentionally disabled so the site does not expose a broken link.

## Project Screenshots

Company RAG screenshots were copied from the local `company-rag-assistant` repository into:

```bash
public/projects/company-rag/
```

SecureBank preview imagery, if present locally, is stored in:

```bash
public/projects/securebank/
```

To replace or add screenshots later:

1. Place images in `public/projects/<project-name>/`.
2. Reference them from `src/data/projects.js`.
3. Keep images compressed and reasonably sized for web performance.

## Deployment

Recommended simple deployment for `yigitsancar.com`:

1. Push the repository to GitHub.
2. Import it into Vercel as a Vite project.
3. Use default build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add `yigitsancar.com` in Vercel project domains.
5. Update DNS at the domain provider using the records Vercel provides.

No destructive DNS changes were made by this implementation.

## Notes

- Empty external links are centralized and disabled in the UI until configured.
- Metadata, Open Graph, robots.txt and sitemap.xml are prepared for `https://yigitsancar.com`.
- The project is structured so dedicated project/case-study pages can be added later if routing is introduced.
