# Rashmi — portfolio

Next.js (App Router) site, deployed on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` makes a production build (it also rebuilds the password screens, see below).

## Where things live

```
src/
  data/site.ts            all homepage copy: headline, links, case-study cards
  app/                    Next.js pages (home, speaking, interests, /work/<slug>)
  components/             Header, Hero, CaseCard, Footer, ScrambleText
public/
  images/, icons/         homepage photo and card icons (SVG)
  fonts/                  Cooper Lt BT (licensed) — headings
  toilet-mapping/         Toilet Tales (standalone page)
  ethnographic-research/  Home and Habitat (standalone page + data/)
  case-studies/           password-protected case studies (lock screen + encrypted bundle)
lock/
  lock-template.html      the shared password screen design
  cases.json              which case studies get a password screen
scripts/build-locks.mjs   writes public/case-studies/<name>.html from the template
```

Text changes happen in `src/data/site.ts`: homepage copy, case-study cards, Interests cards, and the footer note and social links.

## Standalone pages

Toilet mapping, ethnographic research and the case studies are built in their own repositories and copied in here as finished files. Their source repositories stay the place to edit them.

| URL | Copied from | Files |
| --- | --- | --- |
| `/toilet-mapping/` | `rashmiux/toilet-tales` | `index.html` |
| `/ethnographic-research/` | `rashmiux/ethnographic-study-` | `index.html`, `data/households.json` |
| `/case-studies/medlawgpt.html` | `rashmiux/casestudy1` (private) | `site/case-studies/medlawgpt.bundle` |

To update one: rebuild it in its own repository, copy the files above into the matching folder in `public/`, commit and push. Vercel redeploys automatically.

New standalone folder? Add its name to `staticPages` in `next.config.ts` so its clean URL works.

## Password-protected case studies

Each protected case study is two files in `public/case-studies/`:

- `<name>.bundle` — the encrypted case study (AES-256-GCM, key from the password with PBKDF2-SHA256, 600,000 iterations). Built in the private `casestudy1` repo with `PORTFOLIO_PASSWORD="…" node tools/protect.js`; copy `site/case-studies/<name>.bundle` here.
- `<name>.html` — the password screen, generated from `lock/lock-template.html`. Don't edit it by hand.

Only the encrypted bundle is published. The readable case study, screens and videos stay in the private repo. The bundle can be downloaded by anyone, so it is only as safe as the password: use a long passphrase.

To add a case study: copy its `.bundle` into `public/case-studies/`, add it to `lock/cases.json`, run `npm run locks`, and point its card at `/case-studies/<name>.html` with `href` in `src/data/site.ts`.

To change the password screen design: edit `lock/lock-template.html`, then run `npm run locks`. The unlock code inside it must stay compatible with `tools/protect.js` in `casestudy1`.

## Resume

The Resume link downloads `public/resume.pdf`. To update it, replace that file (keep the name), commit and push.
