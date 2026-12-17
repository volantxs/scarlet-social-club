# Scarlet Social Club website

Static one-page site for [@scarlet.socialclub](https://www.instagram.com/scarlet.socialclub/), women-only social club in Bangalore.

- `index.html`: the whole site (brand: Caslon italic headings, Lato body, #B6001C and #FFFAE3)
- `img/`: placeholder photos from Instagram; swap in high-resolution versions with the same file names
- `google-sheet-script.gs`: sends "join the WhatsApp community" sign-ups (name, Instagram, phone) to a Google Sheet. Setup steps are at the top of the file.

## Updating the next event
Edit the "Next event" section in `index.html` (title, date, time, place, price, Offlyn link) and replace `img/xmas.jpg`. The countdown date is `new Date(2026,11,20)` in the script (months count from 0).

## Hosting
Works on GitHub Pages, Netlify or Vercel as is. No build step.
