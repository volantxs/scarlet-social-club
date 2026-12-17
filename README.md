# Scarlet Social Club website (trial template)

**Live site:** https://scarlet-social-club.vercel.app
**For brands:** https://scarlet-social-club.vercel.app/brands

A trial website for [@scarlet.socialclub](https://www.instagram.com/scarlet.socialclub/), a women-only social club in Bangalore. It is a working draft: the photos are Instagram placeholders, and some parts (sign-ups, one review) are still waiting on real inputs. You can also reuse it as a template for any community or event club that lives mostly on Instagram.

## How this one was created

1. **Reference.** Started from the club's existing Framer site (scarletsocial.framer.website) for structure and copy, then rebuilt it as plain HTML, CSS and JS with no builder or build step.
2. **Brand rules.** Taken from the club's brand notes: Caslon #3 italic for headings and the wordmark (Libre Caslon Text italic as the web font), Lato for body text, red `#B6001C` and cream `#FFFAE3`.
3. **Logo.** The "scarlet social club" wordmark is live SVG text, with letter spacing traced against the Instagram profile picture so the cramped logo look matches.
4. **Content from Instagram.** Used Apify actors (`instagram-profile-scraper`, `instagram-post-scraper`, `instagram-scraper`) to pull the profile, recent posts, likes and comments, and the profile pictures of tagged partner brands. Photos were resized with macOS `sips`.
5. **Pages.**
   - Home: next event with a live countdown, what a first event is like, activities, reviews, photo gallery, partner logos, and a form to join the WhatsApp community.
   - For brands: past collaborations with real numbers from posts, all partner logos, collab ideas by category, and how to work together.
6. **Sign-ups.** The join form collects name, Instagram handle and phone number, then sends them to a Google Sheet through a small Google Apps Script. There is no public WhatsApp link.
7. **Hosting.** Pushed to GitHub and deployed on Vercel, which redeploys on every push to `main`.

Built with Claude Code.

## Files

- `index.html`: home page
- `brands.html`: page for brands
- `css/site.css`: shared styles and brand variables (`--red`, `--cream`, fonts)
- `js/partners.js`: list of partner brands; logos live in `img/logos/<instagram handle>.jpg`
- `img/`: placeholder photos from Instagram. Swap in high-resolution versions with the same file names.
- `google-sheet-script.gs`: receives join-form sign-ups into a Google Sheet. Setup steps are at the top of the file.
- `vercel.json`: clean URLs (`/brands` instead of `/brands.html`)

## Still to do on this trial

- [ ] Deploy `google-sheet-script.gs` and paste its `/exec` URL into `SHEET_URL` in `index.html`. Until then the form tells people to DM on Instagram.
- [ ] Replace the placeholder photos with high-resolution ones.
- [ ] Add Anuradhika's review once her words are in.
- [ ] Add a custom domain in Vercel (Settings → Domains).

## Using it as a template

1. Fork or copy this repo.
2. Change the colours and fonts in `:root` at the top of `css/site.css`.
3. Replace the logo SVG text in the nav, hero and footer of both pages.
4. Edit the copy in `index.html` and `brands.html`, and the partner list in `js/partners.js`.
5. Drop your own photos into `img/` and logos into `img/logos/`.
6. Import the repo in Vercel (framework preset "Other", no build command), or turn on GitHub Pages.

## Updating the next event

Edit the "Next event" section in `index.html` (title, date, time, place, price, ticket link) and replace `img/xmas.jpg`. The countdown date is `new Date(2026,11,20)` in the script (months count from 0).
