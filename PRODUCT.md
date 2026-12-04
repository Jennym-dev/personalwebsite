# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally (confirmed 2026-12-04):

- **Employers hiring a designer:** recruiters and hiring managers at studios, agencies and companies looking to fill a full-time design role.
- **Freelance clients:** businesses or individuals looking to commission a project, such as branding, print, UI/UX, a website or front-end build.

Both arrive to decide whether Jenny is the right person to hire and how to reach her.

## Product Purpose

The personal website of Jenny M., a multidisciplinary graphic and digital designer based in Athens, Greece. It is first a personal site, and it also works as her online CV and portfolio (clarified 2026-12-04). It exists to get her hired, for a job or a freelance project. Success means a visitor gets in touch (email, phone or LinkedIn) or saves the CV as a PDF to pass on.

## Positioning

A hybrid designer who covers the whole path from brand to browser: graphic design (branding, corporate identity, editorial, print, packaging, social media), digital design (UI/UX, responsive web design) and front-end code (HTML, CSS, JavaScript). That lets her carry an idea from the first sketch to a working screen. The career details on the site (seven years in games at Riot Games and NetEase Games) are placeholder content for now; see Evidence on Hand. She uses AI tools in her workflow.

## Operating Context

- The site doubles as a printable CV. The "Save as PDF" buttons open the browser's print dialog, and a print stylesheet turns the page into a clean one-document A4 CV without the interactive parts.
- Visitors use both phones and desktops; the layout is responsive.

## Capabilities and Constraints

- One page, `index.html`. Styles are Tailwind CSS v4 + daisyUI 5 (custom "jm" theme) in `src/site.css`, built with `npm run build` to `assets/site.css`. The built CSS is committed, so Cloudflare needs no build step. Script: `assets/brand.js` (stretchy name, Mark/Grid/Code brand plate, print line). Fonts: Anybody and Archivo (variable), self-hosted in `assets/fonts` (personal-brand redesign of 2026-12-04, second redesign that day).
- Sections: hero (name + JM monogram plate), selected work (6 placeholder case studies), about (with portrait slot), experience, skills (brand → print → screen → code), tools / education / languages, contact.
- Content is in English only.
- Print-to-PDF must keep working whenever the screen design changes.
- Still to be supplied by Jenny: phone number, LinkedIn URL and GitHub URL (currently placeholders), and confirmation that `jennym@gmail.com` is the contact email to show.
- Hosting/deploy target: not recorded yet.

## Brand Commitments

- Name shown as "Jenny M.", located in Athens, Greece.
- Titles: Graphic Designer, Web Designer, UI/UX Designer, Front-end Developer.

## Evidence on Hand

**Draft content (2026-12-04):** while the site is being built, the personal facts below are stand-in placeholder content, not real. Jenny will replace them with her real details later. Design and build around them, but do not treat them as confirmed, do not add new claims built on them, and flag them before any public launch.

- **Experience (placeholder):** Riot Games, Graphic Designer, 5 years; NetEase Games, Graphic Designer, 2 years.
- **Education (placeholder):** Graphic Design, University of West Attica (UNIWA).
- **Languages (placeholder):** Greek, native; English, C2 Proficiency.
- **Tools (placeholder):** Adobe Illustrator, Photoshop, InDesign, Premiere Pro, After Effects, Media Encoder; Figma; Visual Studio Code; Microsoft Office; ChatGPT, Claude, Google Gemini.
- **Portfolio:** no project images or case studies yet. The 6 case-study slots stay placeholders until Jenny supplies real work (decided 2026-12-04). Do not invent project titles, clients, images or descriptions.
- **Not on hand:** testimonials, client lists, press, awards or metrics. Do not fabricate any.

## Product Principles

1. **Speak to both audiences at once.** Every section should help an employer and a freelance client answer "can she do this for me?" without splitting the site into two tracks.
2. **The site is the proof.** It demonstrates the hybrid claim directly, so its design and its front-end code must both meet the standard Jenny sells.
3. **Real facts and real work only.** Nothing invented; empty slots stay honest placeholders until real material arrives.
4. **Contact is always close.** Reaching Jenny, or saving her CV, should be one step from anywhere on the page.
5. **Screen and paper are both first-class.** The printed CV is a deliverable in its own right, not an afterthought.
