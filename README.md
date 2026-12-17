# Entre — website

Static, dependency-free storefront for Entre sleepwear: soft paper background,
serif type, framed product cards, a draggable "Lazy Sunday" bedroom and an
Awake/Dreaming (light/dark) toggle.

## Brand
Brand assets from the "BPD x Entre" Drive folder live in `assets/brand/`:
the Entre wordmark (`entre-logo.png`, recoloured with a CSS mask so it follows
the text colour), and two illustrations (`wildflower.svg`, `bud.svg`) used as
ornaments. Colours come from the Entre palette and are set as CSS variables at
the top of `assets/style.css`.

## Edit content
Everything brand-specific lives in `assets/data.js`:
- `BRAND`: name, tagline, intro copy, location, email, currency
- `COLLECTIONS`: the collection list used in the Index and shop filters
- `PRODUCTS`: products (name, price, colours, fabric, collection, description)
- `JOURNAL`: journal entries

Page `<title>`s are in each `.html` file.

## Images
All imagery is placeholder (gradient blocks with labels and line drawings).
Drop photos into `/images` and replace the `ph(...)` calls in `assets/site.js`
with `<img>` tags, or add an `image` field to products.

## Not wired up yet
Cart is a local counter only; checkout, search, accounts and the newsletter /
wholesale forms show a message instead of sending anything. Connect a commerce
backend (for example Shopify Storefront API) and a form/email provider to go live.

## Run locally
    python3 -m http.server 8080
Then open http://localhost:8080 (use `/shop.html` style paths locally; Vercel
serves clean URLs like `/shop`).

## Share image
`og.png` (1200×630) is rendered from `og/og.html`. Edit the HTML, serve the site
(`npx serve -l 8767 .`) and run `sh og/render.sh`. The `og:image` tags in each page
point at https://entre-sleepwear.vercel.app/og.png; update them if the site moves
to a custom domain.
