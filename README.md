# Touchwood Lifespaces — new website (Next.js + React)

Minimal redesign in the brand colours (deep green, white, ivory, logo olive #9bb242),
with the original logo and all content from touchwoodlifespaces.com.

## Run it (Windows PowerShell)
```powershell
cd touchwood-lifespaces
npm install
npm run dev        # open http://localhost:3000
```

## Publish
- Vercel: push this folder to a GitHub repo and import it in Vercel (no settings needed).
- Production build locally: `npm run build` then `npm start`.

## Pages
| Page | Path |
|---|---|
| Home | `/` |
| About (vision, mission, values, why us, NEST) | `/about` |
| Projects (filter: completed / ongoing / upcoming) | `/projects` |
| 11 project pages | `/projects/hillsyde` etc. |
| Hillnest (Bliss 3.0) | `/hillnest` |
| Naturesyde | `/naturesyde` |
| Smart investment (Nashik, near Mumbai) | `/invest` |
| Why Igatpuri | `/why-igatpuri` |
| Journal + 22 article pages | `/blog` |
| FAQs | `/faq` |
| Contact (enquiry form) | `/contact` |
| Privacy policy | `/privacy-policy` |

## Edit content
All text, numbers, phones, projects, FAQs and blog titles live in **`data/site.js`**.
Change it there and every page updates.

- Logo: `public/images/logo.png` (original white logo). Favicon: `public/images/favicon.png`.
- Project logos: `public/images/projects/<name>.png`.
- Photos (from the current site): `public/images/photos/<project>/1.jpg, 2.jpg ...`.
  The first photo is the cover. Change counts in `photoCount` in `data/site.js`.
- Home hero slides: `heroSlides` in `data/site.js`.
- Animations: scroll reveals and counters (`components/RevealObserver.js`, any element with
  `data-reveal` or `data-count`), hero slider (`components/HeroSlider.js`), marquees and
  hover effects in `app/globals.css`. Visitors with "reduce motion" turned on see no animation.
- Blog articles: add a `body: ["paragraph 1", "paragraph 2"]` array to a post in `data/site.js`.
- Contact form opens the visitor's email app addressed to invest@touchwoodlifespaces.com.
  Connect it to your CRM (e.g. TeleCRM webhook) in `components/ContactForm.js`.
- Colours and fonts: top of `app/globals.css`.
