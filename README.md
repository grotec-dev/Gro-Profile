# GroTec website

Official website for GroTec, founded in 2026, an Enugu-based technology agency and engineering studio building websites, web and mobile apps, and custom business and school software for Nigerian organisations.

Live site: https://grotec.dev
WhatsApp: +234 708 713 8267
Email: gro.tec@grotec.dev
LinkedIn: https://linkedin.com/company/grotec

## Stack

- React 19
- Vite 8
- JavaScript
- Inline component styles with global CSS in `src/index.css`
- EmailJS browser package for the contact form

## Run locally

```bash
npm install
npm run dev
```

Open the local address Vite prints, usually http://localhost:5173.

## Environment variables

Copy `.env.example` to `.env` locally, or set the same names in the hosting provider:

```bash
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

Never commit real values. `.env` files are ignored by Git, except `.env.example`.

Security note: a root `.env` was tracked in this public repository before the Phase 1 refresh. Treat any values that were in it as exposed, rotate or restrict them in EmailJS, and remove the tracked file with repo admin help. See `docs/PHASE1_CUSTOMER_SITE_REFRESH.md`.

## Validate

```bash
npm run lint
npm run build
npm run preview
```

Check home, services, portfolio, about, contact and privacy at desktop and phone widths. Confirm WhatsApp buttons open the official number with the prefilled message.

## Content rules

- Show recent proof with honest status labels.
- Demo links use fake data only. Never publish admin logins or passwords.
- Do not publish prices, testimonials, client logos or metrics without team approval and evidence.
- Keep one official WhatsApp door across the site.
- Official GroTec posts speak as GroTec. Personal titles belong on personal profiles.
- Keep the calm professional palette: white, light grey, charcoal, one deep indigo-navy accent from the logo, and green only for WhatsApp or success states. No rainbow sections, saturated purple and teal combinations, gradients or glow effects.

## Phase notes

Phase 1 customer site refresh details, limits and remaining actions are in `docs/PHASE1_CUSTOMER_SITE_REFRESH.md`.

## Brand assets in this repo

- `src/assets/grotec-logo-dark.png`: full GroTec logo with tagline for dark backgrounds, for dark backgrounds if needed later.
- `src/assets/grotec-logo-light.png`: full GroTec logo with tagline for light backgrounds, used in nav and footer.
- `src/assets/grotec-icon.png` and `public/favicon.ico`: icon assets.
- `public/og-banner.png`: social share banner.
- Project cards use smaller balanced 16:9 pictures with capped height so text has breathing room. Real IJ-Drives and Athenaeum-Ikedi screenshots use clean crops, plus clearly labelled simpler rendered previews for School-erp, Ulotek, Rizzbase Escrow, Axiom Core and TrackSkill with fake demo data. No real team photo yet, team picture will be taken soon.
