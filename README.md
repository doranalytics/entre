# Atelier — lighting studio site

A static, dependency-free storefront template: warm paper background, serif type,
framed product cards, a draggable "dinner party" room and an Awake/Dreaming
(light/dark) toggle.

## Rebrand it
Everything brand-specific lives in `assets/data.js`:
- `BRAND`: name, tagline, intro copy, location, email, currency
- `COLLECTIONS`: the collection list used in the Index and shop filters
- `PRODUCTS`: products (name, price, finishes, collection, description)
- `JOURNAL`: journal entries

Page `<title>`s are in each `.html` file.

## Images
All imagery is placeholder (gradient blocks with labels and line drawings).
Drop photos into `/images` and replace the `ph(...)` calls in `assets/site.js`
with `<img>` tags, or add an `image` field to products.

## Not wired up yet
Cart is a local counter only; checkout, search, accounts and the newsletter /
trade forms show a message instead of sending anything. Connect a commerce
backend (for example Shopify Storefront API) and a form/email provider to go live.

## Run locally
    python3 -m http.server 8080
Then open http://localhost:8080 (use `/shop.html` style paths locally; Vercel
serves clean URLs like `/shop`).
