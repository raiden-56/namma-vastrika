# Namma Vastrika — Handloom Silk House

A single-page saree showcase: a peacock-and-marigold landing page, followed by
the interactive sections (Six Moods, Try the Look, Pick a Silk, The Rack,
The Muse film and reels, Bridal, The Weave).

It is a plain static site. There is nothing to install and nothing to build.

**Live site:** <https://raiden-56.github.io/namma-vastrika/>

## Run it

Any static file server works. With Python:

```powershell
python -m http.server 4173
```

Run it from this folder (the one that holds `index.html`), then open
<http://localhost:4173>.

The site was checked through a local server like this one. Opening
`index.html` by double-click should also work, but that was not tested.
The lifestyle photos and the fonts load from the internet, so it needs a connection.

## Publishing

The live site is served by GitHub Pages from the `gh-pages` branch of this
repository; `master` holds the same files. To publish a change, commit it on
`master` and push both branches together:

```powershell
git push origin master master:gh-pages
```

GitHub rebuilds the site in about a minute. The empty `.nojekyll` file tells
GitHub Pages to serve the files exactly as they are, so keep it.

The folder also works as it is on any other static host (Netlify, Vercel,
cPanel, Azure Static Web Apps).

## Booking on WhatsApp

Customers book through WhatsApp; the site takes no payment and stores nothing
on a server. Each button writes the message and opens WhatsApp with it ready,
so the customer presses send and you answer in the same chat.

| Where | What it sends |
| --- | --- |
| Bag → **Book on WhatsApp** | Every piece with its size and price, the total, delivery or collection, the name and a note |
| **Book a visit** (top bar, footer, wishlist) | Day, time, occasion, name, and the saved pieces to keep ready |
| The Rack → **Check availability on WhatsApp** | A one-line question about that piece and size |

The number that receives the bookings is `store.whatsapp` in `js/data.js`:
digits only, country code first (91 for India, then the ten-digit number).
Every booking button messages that number, so it must be one you answer; a
wrong number would deliver your customers' messages to a stranger. Set it to
`''` and WhatsApp opens and asks the sender which chat to use instead.

The visit times, the occasions, and the delivery rule (free from ₹5,000,
otherwise ₹250) are in `booking`, just below it.

## What is where

| File | What it holds |
| --- | --- |
| `index.html` | The page markup, section by section |
| `js/data.js` | **All content**: brand name, headings data, photos, products, prices, store details |
| `js/art.js` | The drawn sarees, half sarees and blouses on hangers, thumbnails, arches, icons |
| `js/cutout.js` | Fallback only: removes a studio backdrop in the browser for a model photo that has no ready-made cut-out |
| `js/app.js` | Navigation, bag and wishlist, ticker, hero, sound |
| `js/book.js` | Booking on WhatsApp: the booking sheet and the messages it writes |
| `js/sections.js` | The carousels, card tilt, rack, film, reels, bridal |
| `css/base.css` | Theme colours and fonts (the `:root` block at the top), nav, buttons, footer |
| `css/hero.css` | The landing page |
| `css/sections.css` | Every other section |
| `assets/looks/`, `assets/silks/` | The models for "Try the Look" and "Pick a Silk", already cut out on a transparent background |
| `tools/cutout.py` | The script that made those cut-outs (optional, needs Python) |

## Things to change before it goes live

Everything below is in `js/data.js`.

1. **Store details** — `store`: address, hours, phone and email are made-up
   placeholders. `whatsapp` is the number bookings are sent to; check that it
   is right.
2. **Products and prices** — `looks`, `silks`, `rack`, `bridal`: names and
   prices are sample values.
3. **Photos** — every photo is a free Unsplash image and a stand-in for your own.
   - The lifestyle photos (landing page, Six Moods, film, reels, bridal) load from
     Unsplash by id. To use your own, put the files in `assets/` and change
     `NV.img` at the top of `data.js` to return your path, or replace individual ids.
   - The models in "Try the Look" and "Pick a Silk" are files in `assets/looks/`
     and `assets/silks/`, named by each item's `file`. They were cut out of the
     Unsplash photo named in `photo`.
   - To use your own model, the best result comes from a transparent PNG or WebP
     of the full figure: save it in `assets/looks/` and point `file` at it.
   - Only have a studio photo? If it is shot on a **flat, single-colour
     backdrop**, `python tools/cutout.py photo.jpg assets/looks/name.webp` cuts it
     out (the options are listed at the top of that file). Garments close to the
     backdrop colour may need the `keep` option, so pick a backdrop colour your
     sarees do not use.
   - With no `file` at all, the browser tries to remove the backdrop itself. That
     is slower and rougher, so treat it as a preview only.
4. **Rack pieces** — the 25 pieces on the rail are drawn in code from the
   colours and weave in each `rack` entry (`art`). Change the colours there,
   or swap in product photos later.
5. **Film** — `film.video` is empty, so the Muse film plays a slow photo
   slideshow with a soft ambient tone for "Sound on". Put an `.mp4` path
   there to play a real film instead.
6. **Bag and wishlist** — kept in the visitor's own browser (`localStorage`),
   so they are still there on the next visit. There is no online payment:
   the bag is booked on WhatsApp, as described above.

## Theme

Colours and fonts are CSS variables at the top of `css/base.css`
(`--pk-*` peacock teal, `--gold-*` marigold, `--lotus`, `--ivory`, `--sand`,
`--serif`, `--sans`). Change them there and the whole site follows.

## Credits

Built as an original take on the section ideas shown in the
`noolam-saree-showcase` repository (which publishes screenshots and notes,
not source code). Photos: Unsplash contributors, under the Unsplash licence.
Fonts: Fraunces, Plus Jakarta Sans and Anton from Google Fonts.
