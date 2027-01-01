# Phase 1 customer site refresh

Date: 1 January 2027
Branch: `feat/customer-site-refresh-2027`
Base: `main` at `8a5c4fe`

## Goal

Make grotec.dev standard, professional and customer ready for 2027 outreach. The site should explain the offer in plain language, show recent proof with honest status, and give visitors one clear WhatsApp door.

## Done in this phase

- Customer hero: websites and software that help organisations get customers, manage work and earn trust.
- Official WhatsApp door: +234 708 713 8267, with prefilled project message in nav, hero, services, CTA, footer, contact page and floating mobile button.
- Four outcome services: business websites, custom business systems, school software, and web and mobile apps. Each service states who it is for, what is included and the first step.
- Recent projects first: School-erp as a GroTec project with live demo link and fake data warning, Ulotek live demo from the GroTec 47 day challenge, Rizzbase Escrow open source with staging limits, IJ-Drives, Athenaeum-Ikedi, then Axiom Core and TrackSkill as 2024 engineering builds.
- Removed homepage testimonials because permission and accuracy were not verified in this phase.
- Removed unverified hero stats and overclaims about instant talent, massive network and response time.
- Community copy now says mentor, learn, challenges, demos and feedback.
- Verified contact links: email gro.tec@grotec.dev, Instagram grotec.dev, X Grotecdev, GitHub grotec-dev, LinkedIn https://linkedin.com/company/grotec. Ikedinachi confirmed the LinkedIn link works and may resend it for final confirmation.
- Founded year corrected to 2026 everywhere in site copy, metadata, JSON-LD foundingDate, README and this document. The earlier incorrect founded year is removed.
- Assets taken from the repo only because Ikedinachi system is unavailable: full dark and light GroTec logos with tagline, icon, favicon and social share banner verified present and not cut. Nav and footer use the light-background full logo with contain sizing on the calm light theme. Project visuals were refined on 1 January 2027 after feedback that pictures were not nice and too big: consistent browser frame, simpler large focal UI, smaller balanced 16:9 card images capped at 260px desktop and 210px mobile, captions below images, clean real IJ-Drives and Athenaeum-Ikedi screenshot crops, plus clearly labelled rendered previews for School-erp, Ulotek, Rizzbase Escrow, Axiom Core and TrackSkill using fake demo data. No team photo yet, team picture will be taken soon.
- SEO updates: customer title and description, canonical, Open Graph and Twitter copy, JSON-LD telephone and sameAs links, robots.txt, sitemap.xml and a noscript fallback with readable summary and contact links.
- Calm professional palette after Ikedinachi feedback that colours were too much: default theme is now light, white and light grey surfaces, charcoal text, one deep indigo-navy accent in the spirit of the logo, and green reserved for WhatsApp and success states. Saturated purple and teal combinations, gradients, glow shadows and glass blur were removed from the live components. The logo itself is deep indigo, so no invented green or navy brand colour was added.
- Accessibility and mobile: larger tap targets, visible focus states, reduced motion support, responsive project grids and floating WhatsApp button spacing on small screens.
- `.gitignore` now protects `.env` files, with `.env.example` showing variable names only.

## Security action still required

Root `.env` was already tracked in this public repository before this phase. This phase does not read or print its values.

Removing the file from a future commit is not enough by itself, because Git history may still expose old values. The team should:

1. Ikedinachi confirmed he will rotate or restrict the EmailJS service, template and public key values that were in `.env`.
2. Check EmailJS allowed origins and abuse settings.
3. Remove tracked `.env` from the repository. The GitHub snapshot push used for this branch cannot delete files, so this deletion may need Ikedinachi or a repo admin to do it directly.
4. Consider history cleanup only with owner approval, because it rewrites public history and affects every clone.
5. Set real values in the hosting provider or a local untracked `.env`, never in Git.

## Honest limits

- This is still a React single page app. Search engines and social previews get stronger metadata and a noscript summary, but full server rendering or static prerendering is a later phase.
- Demo links can sleep on free hosting and first load may take about one minute.
- School-erp and Ulotek demos use fake data. No admin login or password is published.
- Rizzbase Escrow is labelled fake and staging validation. Production claims wait for security review.
- No prices, testimonials, client logos, metrics or January product launch details are claimed.
- Team photos, roles and permissions still need team confirmation before a stronger team section.
- Contact form delivery still depends on EmailJS configuration in the hosting environment.

## Verification

Run from the repository root:

```bash
npm install
npm run lint
npm run build
npm run preview
```

Then check home, services, portfolio, about, contact and privacy on desktop and phone width. Confirm every WhatsApp button opens +234 708 713 8267 with the prefilled message, project demo links open, and the floating button does not cover footer text.

## Access and merge gate

Screenshot on 1 January 2027 shows Meta Muse AI installed for `grotec-dev`, Only select repositories chosen, and `grotec-dev/Gro-Profile` selected, with the green Save button still visible. Ikedinachi must click Save before Rio pushes. Do not push until he confirms saving.

After Save is confirmed, Rio pushes this branch only. Ikedinachi reviews, creates the pull request and merges. Main stays untouched until he merges. The live site changes only after merge and host redeploy.

## Not done yet

- Tracked `.env` deletion and EmailJS rotation by the team.
- Google Search Console sitemap submission and WhatsApp share preview check on a real phone.
- Replace rendered previews with live browser screenshots when capture access and approved fake-data sessions are available.
- Case study pages, FAQ, one page profile PDF and analytics.
- Team section refresh with confirmed names, roles, photos and permission.
- Product launch section after GroTec confirms product name, user, price and date.
- One further GroTec project will be worked on after this site, then the site project list will be updated with its approved name, proof and link.
- Final LinkedIn confirmation if Ikedinachi resends the link.
- Real team photo when taken, plus approved live screenshots to replace rendered previews where useful.

## Business trust, font and main logo update

- Font: Inter for headings and body. Sora, Cormorant Garamond and JetBrains Mono were removed so the site reads like a serious business service, not a decorative portfolio.
- Main logo: the dark-theme GroTec logo is primary in the dark charcoal header, dark hero band and dark footer, full logo with tagline visible and contained, not cut.
- Page balance: dark brand bands at top and bottom, calm white and light grey content sections, one indigo-navy accent, green only for WhatsApp.
- Trust signals: clear services, testable project demos, founded 2026, Enugu base, WhatsApp and email contact, clear scope before build and support after launch. No invented testimonials, client logos, metrics or prices.
- Mobile WhatsApp: small circular icon only on screens up to 640px, accessible label retained, safe-area bottom spacing.

## Homepage featured four update

- Homepage now shows exactly four featured projects: School-erp, Ulotek, Rizzbase Escrow and IJ-Drives.
- IJ-Drives is fourth because its Nigerian transport marketplace, route comparison, wallet flow and booking journey speak to a wider business audience than the narrower academic library scope of Athenaeum-Ikedi.
- Portfolio page keeps all seven projects, including Athenaeum-Ikedi, Axiom Core and TrackSkill.
- Dark navbar and dark-theme main logo, Inter, calm palette and mobile WhatsApp icon-only behaviour are unchanged.
