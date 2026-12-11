# PM Drive-In – Eat & Play

Production-ready React + Vite + TypeScript + Tailwind CSS web application for **PM Drive-In** in Medak, Telangana.

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7 (`/` public landing page, `/admin` media & menu studio)
- **Icons:** Lucide React + custom brand SVG icons

## Project Structure

```text
api/
  google-reviews.ts            # Serverless handler (Vercel/Node compatible)
functions/
  api/google-reviews.ts        # Cloudflare Pages Function for /api/google-reviews
public/
  _headers                     # Cloudflare Pages security & cache headers
  _redirects                   # SPA fallback routing (/* /index.html 200)
  robots.txt                   # Crawl rules (blocks /admin, points to sitemap)
  sitemap.xml                  # Sitemap (update domain when custom domain is set)
  images/                      # Optimized static photography, gallery, logo, portrait
server/
  googleReviewsProxy.ts        # Shared Google Places API v1 proxy + Vite dev middleware
src/
  components/                  # Reusable landing page sections, modals, and icons
  context/                     # SiteDataProvider + context definition
  data/defaults.ts             # Centralized business details, pricing, social links & drafts
  hooks/                       # useSiteData, useEscapeKey
  pages/                       # HomePage and lazy-loaded AdminPage
  services/                    # IndexedDB persistence adapter & Google Reviews fetcher
  types/                       # Shared TypeScript interfaces
  utils/                       # Browser image compression utility
```

## Local Development

```bash
npm install
npm run dev
```

- Landing page: `http://localhost:5173/`
- Admin studio: `http://localhost:5173/admin`

## Quality Checks & Production Build

```bash
npm run lint
npm run build
npm run preview
```

The production build outputs minified, tree-shaken, content-hashed assets to `dist/`.

## Netlify Deployment

1. Push this repository to GitHub/GitLab.
2. In **Netlify → Add new site → Import an existing project**:
   - `netlify.toml` automatically configures:
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
     - **Functions directory:** `netlify/functions` (proxies `/api/google-reviews` to `/.netlify/functions/google-reviews`)
     - **SPA fallback:** `/*` → `/index.html` (`200`)
3. **Environment Variables (Site configuration → Environment variables):**
   - `GOOGLE_PLACES_API_KEY`: Optional Google Places API (New) key (server-side only — never prefix with `VITE_`) to stream live Google reviews through `netlify/functions/google-reviews.ts`.
   - `VITE_GOOGLE_REVIEWS_WIDGET_URL`: Optional JSON endpoint for a compliant third-party Google Reviews widget if displaying more than 5 reviews.
4. **Custom Domain SEO Update:**
   - Replace `https://pmdrivein.netlify.app` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` once your final custom domain is connected.

## Cloudflare Pages Deployment

1. Push this repository to GitHub/GitLab.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**:
   - **Framework preset:** `React (Vite)`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. **Environment Variables (Server-side only — never prefix with `VITE_`):**
   - `GOOGLE_PLACES_API_KEY`: Optional Google Places API (New) key to stream live Google reviews through `functions/api/google-reviews.ts`.
   - `VITE_GOOGLE_REVIEWS_WIDGET_URL`: Optional JSON endpoint for a compliant third-party Google Reviews widget if displaying more than 5 reviews.
4. **Custom Domain SEO Update:**
   - Replace `https://pmdrivein.netlify.app` in `index.html`, `public/robots.txt`, and `public/sitemap.xml` once your final custom domain is connected.

## Architecture & Known Limitations

- **Admin Media & Menu Storage (`/admin`):** Currently persists custom uploaded photos, videos, and Food Court menu edits locally in the visitor's browser via **IndexedDB** (`src/services/storage.ts`). Uploads on one device will not sync globally to other visitors until `MediaStorageAdapter` is connected to cloud storage (e.g., Cloudflare R2 / S3 / Supabase Storage).
- **Admin Authentication:** `/admin` is hidden from public navigation and `robots.txt`, and includes an auth boundary hook (`useAdminAuthBoundary`), but does not enforce server-side authentication yet. Protect `/admin` (for example with Cloudflare Zero Trust Access or backend auth) before publishing production admin edits.
- **Google Reviews Feed:** Live review cards depend on setting `GOOGLE_PLACES_API_KEY` in Cloudflare Pages environment variables (or `VITE_GOOGLE_REVIEWS_WIDGET_URL`). Without it, the section renders only the verified **View All Google Reviews** and **Write a Review** links without dummy reviews.
