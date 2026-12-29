# Jack Justin Studio website

A lightweight, mobile-first business website for Jack Justin Studio. Built with plain HTML, CSS and vanilla JavaScript — no framework, build step, database or admin panel.

## Files

- `index.html` — page structure, SEO metadata and Meta Pixel loader
- `style.css` — responsive visual design and animations
- `script.js` — mobile navigation, WhatsApp inquiry flow, reveal effects and Pixel configuration
- `logo.webp` — your supplied Jack Justin Studio logo
- `favicon.ico` — browser tab icon

## Before publishing

Open `script.js` and update the `JJS_CONFIG` object:

1. Set `whatsappNumber` to your WhatsApp number in international format, digits only. For a Kenyan number, use `2547XXXXXXXX` (replace the Xs with your actual digits). Do not include `+`, spaces or brackets.
2. Replace `YOUR_PIXEL_ID` with your Meta Pixel ID. If you do not have one yet, leave it as-is; Pixel tracking will remain inactive.

The form does not send data to a database or email service. It validates the fields and opens WhatsApp with a prepared message for the visitor to review and send. The visitor must press Send in WhatsApp.

## Test locally

Open `index.html` in a browser. Test:
- Navigation links and the mobile menu.
- WhatsApp direct link after setting your number.
- Form required fields and WhatsApp message preparation.
- Layout at narrow mobile widths and desktop widths.
- Browser console for missing files or JavaScript errors.

The Google Fonts stylesheet uses an online font service; system fallbacks are included.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `jack-justin-studio`.
2. Upload the contents of this folder to the repository root. Keep `index.html`, `style.css`, `script.js`, `logo.webp`, `favicon.ico` and `README.md` together in the repository root.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish. Open the URL shown in the Pages section.

Whenever you update the files, commit and push the changes to the same branch.

## Important

- Do not upload a `YOUR_PIXEL_ID` placeholder as if it were a working Pixel. Add the real ID when available.
- Add your real WhatsApp number before running ads.
- Test the live website and complete a WhatsApp inquiry from another device before sending paid traffic.
- No testimonials, client logos or performance claims are included.
