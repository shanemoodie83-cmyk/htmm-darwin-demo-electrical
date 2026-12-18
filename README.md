# Darwin Demo Electrical — draft one-page site

Hard To Miss Marketing test build for **Darwin Demo Electrical** (NT electrician).
Zero-build static site: `index.html` + `styles.css` + `script.js`. No npm, no build step, no external fonts or CDNs — the folder drops straight into GitHub Pages, Cloudflare Pages or a VentraIP `public_html`.

## Status

- **Draft / not pushed.** `noindex,nofollow` is ON (`index.html` head, marked `<!-- DRAFT: remove this line at launch -->`).
- Local preview during QA: `python3 -m http.server 8080` → http://127.0.0.1:8080/
- Quote form: Web3Forms (`https://api.web3forms.com/submit`), access key injected from `$WEB3FORMS_KEY` (public client-side key, 36 chars). Honeypot `botcheck` field included.

## Page order

1. Draft notice bar
2. Sticky header — logo mark, nav, click-to-call `(08) 5550 0123`
3. Hero — problem-first headline, Call + Get a free quote, trust points, quote card
4. **Need a quick answer?** — 5 tap-open `<details class="qa">` questions directly under the hero, each with Call + pre-filled SMS buttons
5. Trust strip
6. Services (6 cards)
7. Why choose us + Google reviews / licence & insurance / hours placeholders
8. Before & after gallery (labelled photo placeholders)
9. Service area + opening hours
10. Free quote form (Web3Forms)
11. Footer (contact, quick links, HTMM credit, draft note)
12. Slim sticky mobile call bar (Call now / Free quote)

## `[CLIENT TO CONFIRM]` items (all visible on the page as amber chips)

| Item | Where |
|---|---|
| NT electrical licence number | trust strip, quick answers, why-us card, footer |
| Public liability insurance details | trust strip, quick answers, why-us card |
| Email address | footer |
| ABN | footer |
| Opening hours / after-hours availability | why-us card, service area card, quick answers |
| Call-out fee / hourly rate | quick answers |
| Typical response time | quick answers |
| Service area / suburb list | service area card, quick answers |
| Google reviews + star rating (real only) | why-us proof card |
| Before/after job photos (4 tiles, ~1600×1200 landscape) | gallery |
| Logo (current lightning-bolt mark is a placeholder) | header, footer, favicon |

### Demo phone number

`(08) 5550 0123` (`tel:+61855500123`, `sms:+61855500123`) is from the **ACMA fictitious range for SA/WA/NT** — used so the CTAs work in the demo without inventing a real business number. Replace with the client's real number before launch (header, hero, quick answers, quote section, footer, mobile call bar, JSON-LD).

## QA (18 Dec 2026, Chromium via CDP)

- Desktop **1440×900**, **1280×800** and mobile **390×844**: no horizontal overflow, no clipped text, no console errors, no failed requests.
- Tap targets: all buttons / accordion summaries ≥ 44px high.
- Contrast: all key text pairs pass WCAG AA (4.5:1+); placeholder text darkened to pass.
- Nav toggle opens/closes (aria-expanded toggles, closes on link click); QA accordions open; form empty-submit blocked by validation; success and error states verified with stubbed `fetch` (no real email sent).
- Screenshots in `qa/` (not part of the deployable site):
  - `desktop-1440-firstscreen.png`, `desktop-1440-fullpage.png`, `desktop-1280-firstscreen.png`
  - `mobile-390-firstscreen.png`, `mobile-390-fullpage.png`, `mobile-390-nav-open.png`, `mobile-390-quickanswers.png`
  - `qa-report.json` (metrics + interaction results; no secrets)

## Launch checklist (after Shane's approval)

- [ ] Replace the demo phone number, fill every `[CLIENT TO CONFIRM]` item, swap in real logo and photos (move photos into `assets/`, `loading="lazy"`, width/height attributes).
- [ ] Remove the draft notice bar and the draft note in the footer.
- [ ] Remove `noindex,nofollow` → `content="index, follow"`.
- [ ] Add `<link rel="canonical" href="https://<domain>/">`, `og:url`, `og:image` (absolute URL), `twitter:card`.
- [ ] Update JSON-LD with real phone, email, ABN, licence, street address and hours once confirmed.
- [ ] Add `robots.txt` and `sitemap.xml`.
- [ ] `git init`, commit clean (exclude `qa/`), create repo and push with `gh` using `$GH_TOKEN`; enable Pages / Cloudflare Pages / zip for cPanel.
- [ ] Report repo URL, live URL and final `noindex` status.
