# Burak Yuzguc Portfolio

Gallery-first personal portfolio website for industrial designer Burak Yuzguc.
The site presents selected industrial design, marine design, product system,
computational design, and archive works with separate Design, About, and Contact
pages.

## Stack

- Next.js App Router
- TypeScript
- Modern CSS
- GSAP + ScrollTrigger
- `next/image`
- Self-hosted IBM Plex Sans font

## Commands

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm build
```

The local development server runs at:

```bash
pnpm dev
```

## Routes

```text
/design   Gallery of selected work
/about    Short personal profile and experience details
/contact  Contact links and portfolio PDF
```

The root route (`/`) opens the gallery experience.

## Asset Organization

The original portfolio PDF is available at:

```text
public/documents/portfolio.pdf
```

Optimized visual assets are grouped by chapter:

```text
public/images/hero
public/images/profile
public/images/ranova
public/images/living-spaces
public/images/object-lighting
public/images/computational
public/images/other-works
```

Most imagery was extracted from embedded PDF raster assets and converted to WebP. A few technical compositions are preserved as sharp raster assets because the Illustrator PDF did not expose clean standalone vector artwork for browser use.

## Animation Approach

GSAP ScrollTrigger drives lightweight reveal timing and page progress. CSS handles
gallery hover states, responsive layout, modal presentation, and reduced-motion
fallbacks.

## Design Direction

The site follows a clean gallery portfolio direction inspired by product-design
portfolio grids: minimal navigation, large image tiles, restrained typography,
compact profile information, and direct contact paths.
