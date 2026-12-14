# Loveridge Electrics — website

A one-page draft site for Loveridge Electrics (electrician, Guernsey). Plain HTML, Tailwind CSS v3 compiled to a static stylesheet, and a little vanilla JS. No frameworks, no CDNs, all paths relative.

```
index.html            the site: hero, services, the warehouse job, about, reviews, contact
thanks.html           shown after the quote form is sent
404.html              not-found page (has <base href="/loveridge-electrics/">, see Going live)
assets/css/styles.css compiled Tailwind (committed, do not edit by hand)
assets/js/main.js     menu, hero entrance, job sheet, lightbox, form checks, call bar
assets/fonts/         Tomorrow + Libre Franklin (woff2, self-hosted) and their OFL licences
images/brand/         logo (trimmed from the Facebook profile picture, transparent background)
images/work/          job photos, each as name.webp (large) and name-sm.webp (small)
images/               favicons, og-image.jpg (share card), site.webmanifest
src/input.css         Tailwind source and the site's own components
tailwind.config.js    brand colours (named by role) and fonts
sitemap.xml, robots.txt
_fb-pack/             the Facebook research pack this was built from (not published)
_shots/               screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| brand | `#1B4384` | "LOVERIDGE" lettering in the logo: headings on light, secondary buttons, links |
| deep | `#09285A` | the lion's dark outline: the job section, hero overlay tint |
| sky | `#76A3D7` | "ELECTRICS" lettering: the 20+ numeral, the services cable run, small labels on navy |
| action | `#ECC448` | "DOMESTIC & COMMERCIAL" and the screwdriver handle: Call and quote buttons, the drawn cable line, ticks |
| ink | `#0E1F3D` | body text |
| surface | `#F3F6FC` | page background (lightest tone in the van banner) |
| mist | `#E3E9F3` | alternate band (reviews) |
| steel | `#5C6779` | secondary text |

Fonts: **Tomorrow** (display, 500/600), chosen for its squared, engineered capitals, which echo the logo lettering. **Libre Franklin** (body, variable). Both are OFL and self-hosted.

Logo: the original is a 1024px image, so it was trimmed and given a transparent background, not redrawn. A clean SVG redraw of the lion would be worth doing before launch if the client has the original artwork.

## Editing

- **Text:** edit `index.html` directly (and `thanks.html` / `404.html`).
- **Colours or fonts:** edit `tailwind.config.js` or `src/input.css`, then run `npm install` once and `npm run build`.
- **Adding a work photo:** export two WebP files to `images/work/` (about 1200 to 1600px and 600 to 800px wide), then copy one of the `<li><button class="thumb" ...>` lines in the "More photos" list and change the file names, sizes and caption.
- **The job sheet (Way 01 to 05):** each line is a `<button class="sheet-row" data-img="job-00X">` followed by a `sheet-panel` with the phone-size photo. Change `data-img` to swap the photo shown on desktop.
- **Opening hours:** the pack had none, so none are shown. Add them to the contact panel once the client confirms.
- No before/after slider: it isn't a visual-transformation trade.

## Going live — checklist

- [ ] Replace the three placeholder review cards with real reviews (first name + surname initial), or remove the Reviews section
- [ ] Confirm the owner's first name is Jamie (taken from the email address loveridgejamie@...). It is used in "Call Jamie" and the copy.
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap, robots, `_next`; change `<base href>` in 404.html to `/`
- [ ] Switch the form from the team's email to the client's and activate FormSubmit
- [ ] Confirm phone (07781 154764) and email (loveridgejamie@yahoo.co.uk); get the client to sign off the services wording
- [ ] Assumptions to check: the services list is built from the bio ("domestic & commercial installations") and the one warehouse post; "single and three-phase" boards, LED lighting for homes and the domestic wording are reasonable readings, not stated. Photos `img-006` and `img-008` are from the photos tab and are not claimed as the warehouse job.
- [ ] Left out of the pack: follower counts, the "not yet rated" line, Messenger, the van banner and the workbench photo (`img-007`)
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
