# CASTLE Co. – Finishing & Decorations website

A bilingual (Arabic RTL / English LTR) single-page website with light and dark themes. Plain HTML, CSS and JavaScript: no framework, no build step, no external requests.

## Before publishing

| What | Where | Status |
|---|---|---|
| WhatsApp number | `WHATSAPP_NUMBER` at the top of `js/contact.js` | set: 201011106272 |
| Phone, Facebook, Instagram, directions, Google Maps link | `SITE_CONFIG` in `js/contact.js` | set |
| Email, written address | `SITE_CONFIG` | empty, so hidden |
| Embedded map | `mapEmbedUrl` in `SITE_CONFIG` | empty: only the directions button shows |
| Real project photos | `assets/images/` | stock photos, labelled "illustrative" |
| Services and "Why us" text | `index.html` + `js/translations.js` | suggested copy, confirm it |
| Social preview image URL | `og:image` in `index.html` | change to a full `https://` address |
| Logo | header and footer in `index.html` | typographic wordmark, not an official logo |

## Project structure

```
CASTLE/
├── index.html           page markup (Arabic is the built-in default)
├── css/style.css        colours, layout, both themes, responsive rules
├── css/fonts.css        self-hosted font declarations
├── js/theme.js          light/dark mode
├── js/translations.js   all text in Arabic and English
├── js/contact.js        company configuration, form, WhatsApp, map
├── js/main.js           language switch, menu, gallery, lightbox, reveal
└── assets/              images, icons, fonts (with their licences)
```

## Run it

Double-click `index.html`. No server or installation is needed.

## Update the WhatsApp number

In `js/contact.js`, use digits only, starting with the country code, without `+` or a leading `00`. Egypt example format: `20` followed by the mobile number without its first `0`.

```js
const WHATSAPP_NUMBER = '20XXXXXXXXXX';
```

## Update company information

Fill in `SITE_CONFIG` in the same file. Social links:

```js
social: [ { name: 'Facebook', url: 'https://...' } ],
```

For the map: Google Maps → your business → Share → Embed a map, and copy only the address inside `src="..."` into `mapEmbedUrl`.

**Text:** change it in `js/translations.js`, in both `ar` and `en`. Arabic text also appears in `index.html`; update it there too, so search engines and visitors without JavaScript see the same wording.

**Services:** delete the `<li class="room">` block and the matching `<option>` in `index.html` for any service you do not offer.

**Reviews:** none are included. Add a testimonials section only with real reviews.

## Replace images

Each photo has two sizes: `name.jpg` (large) and `name-800.jpg` (phones). The quickest way is to overwrite both files, keeping the names. Keep large images around 1800px wide and under about 400 KB.

| File | Used in |
|---|---|
| `living-sunlit-open-plan` | hero (tablet and desktop), gallery |
| `living-evening-double-height` | hero (phones), gallery |
| `interior-wood-screen` | About, gallery |
| `living-coffered-ceiling` | gallery |
| `living-neutral-rattan` | gallery |
| `living-tan-sofa` | gallery |
| `og-cover.jpg` | social sharing preview |

After replacing a photo, also update:
1. `width` and `height` on its `<img>` tags, and the large size in `srcset`.
2. Its caption/alt text (`gallery.*` in `translations.js` and `index.html`).
3. `data-category` on its gallery `<figure>`: `living`, `interior` or `finishing`.
4. Once they are genuinely CASTLE projects, remove the "illustrative" labels and the notice (`projects.notice`).

There are no exterior photos yet, so there is no exterior filter. To add one, add a button with `data-filter="exterior"`, its text in both languages, and figures with `data-category="exterior"`.

Current photos are from Unsplash, taken from the supplied files. Photographers according to the file names: Clay Banks, Lotus Design N Print, Puscas Adryan, Roberto Nickson, Spacejoy.

## Deploy with GitHub Pages

1. Create a repository and upload the **contents** of the `CASTLE` folder, so `index.html` is at the top level.
2. Settings → Pages → Source: "Deploy from a branch".
3. Choose `main` and `/ (root)`, then Save. The site appears at `https://USERNAME.github.io/REPOSITORY/`.

## Deploy with Netlify

1. Sign in at netlify.com.
2. Add a new site → "Deploy manually".
3. Drag the `CASTLE` folder onto the page. No build command is needed.
