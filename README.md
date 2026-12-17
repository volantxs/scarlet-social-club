# Scarlet Social Club website

Static one-page site for [@scarlet.socialclub](https://www.instagram.com/scarlet.socialclub/), women-only social club in Bangalore.

- `index.html`: home page for the community
- `brands.html`: page for brands: past collabs, partner logos, ideas by category
- `css/site.css`: shared styles (brand: Caslon italic headings, Lato body, #B6001C and #FFFAE3)
- `js/partners.js`: list of partner brands; logos live in `img/logos/<instagram handle>.jpg`
- `img/`: placeholder photos from Instagram; swap in high-resolution versions with the same file names
- `google-sheet-script.gs`: sends "join the WhatsApp community" sign-ups (name, Instagram, phone) to a Google Sheet. Setup steps are at the top of the file.

## Updating the next event
Edit the "Next event" section in `index.html` (title, date, time, place, price, Offlyn link) and replace `img/xmas.jpg`. The countdown date is `new Date(2026,11,20)` in the script (months count from 0).

## Hosting
Hosted on Vercel, connected to this repo: every push to main redeploys. Also works on GitHub Pages or Netlify. No build step.
