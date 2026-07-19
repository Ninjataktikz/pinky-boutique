# PINKY · House of Manpreet Kaur

A luxury boutique website for traditional Indian fashion, built as a fully static site for GitHub Pages. No build step, no dependencies, no framework. Open `index.html` in a browser and it works.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: hero, golden thread, collections, featured pieces, story, testimonials |
| `collections.html` | Full catalogue with category filters (supports `?filter=Jewellery` deep links) |
| `product.html` | Product detail, driven by `?piece=<id>` from `js/products.js` |
| `bridal.html` | Bridal atelier lookbook |
| `story.html` | Brand story for Manpreet "Pinky" Kaur |
| `visit.html` | Appointment request form (demo only, does not send yet) |
| `404.html` | Custom not-found page (GitHub Pages picks this up automatically) |

## Publish to GitHub Pages (step by step)

1. Go to https://github.com/new and create a repository. Name it `pinky-boutique` (or anything you like). Public. Do not add a README (this folder already has one).
2. On your computer, open a terminal in this folder and run:

   ```
   git init
   git add .
   git commit -m "Launch Pinky boutique"
   git branch -M main
   git remote add origin https://github.com/ninjataktikz/pinky-boutique.git
   git push -u origin main
   ```

3. On GitHub, open the repository, then Settings, then Pages (left sidebar).
4. Under "Build and deployment", set Source to "Deploy from a branch", Branch to `main`, folder `/ (root)`. Save.
5. Wait one to two minutes. The site will be live at:
   `https://ninjataktikz.github.io/pinky-boutique/`

## One find-and-replace before launch

The SEO files contain a placeholder URL. Search the whole folder for `ninjataktikz` and replace with your actual GitHub username. It appears in: every `.html` file (canonical and Open Graph tags), `robots.txt`, and `sitemap.xml`. Any text editor with "find in files" (VS Code: Ctrl+Shift+H) does this in seconds.

## Editing the catalogue

All products live in one file: `js/products.js`. Each piece has a name, category, price, description, fabric, care notes, and two hex colours (`silk`) plus a `motif` (`phool`, `jaal`, `paisley`, or `bandhani`) that generate its woven artwork. Add, remove, or edit entries there and every page updates automatically.

To feature different pieces on the homepage, edit the four ids at the bottom of `index.html`.

## Photography

Every image slot shows a curated **placeholder photo** layered over the generated
"woven silk" art. The photos live in `img/` (one per category: `suits.jpg`,
`partywear.jpg`, `bridal.jpg`, `bridal2.jpg`, `jewellery.jpg`, `bangles.jpg`,
`dupatta.jpg`, `accessories.jpg`, `gifts.jpg`, `seasonal.jpg`, `boutique.jpg`).
If a photo ever fails to load it removes itself and the woven art shows through,
so a visual is always present. The placeholders are free stock from Pexels
(no attribution required) — meant to be replaced with your own shots.

**To swap in real photography:**

- **A whole category at once** — just overwrite the matching file in `img/`
  (e.g. drop your bridal photo in as `img/bridal.jpg`). Keep a portrait 3:4 shape.
- **One specific piece** — give that product an `image` field in `js/products.js`,
  e.g. `image: "img/noor-suit.jpg"`. A product's own `image` always wins over the
  category default. Decorative panels (homepage, bridal, story, visit) pick their
  photo with a `data-img="<name>"` attribute in the HTML, pointing at `img/<name>.jpg`.

The category → filename mapping lives at the top of `js/main.js` (`PHOTO_BY_CATEGORY`).

## Making the appointment form actually send

GitHub Pages is static, so the form is a demonstration. The quickest real option is Formspree: create a free form at formspree.io, then in `visit.html` change `<form id="bookingForm">` to `<form id="bookingForm" action="https://formspree.io/f/YOUR-ID" method="POST">` and delete the `e.preventDefault()` line in the inline script.

## Design system

The site ships in the light **Ivory & Rani** palette — a warm ivory ground, deep
plum-ink text, antique gold, and a rani-pink accent. Colours, type, and spacing all
live as CSS variables at the top of `css/main.css`; the token *names* are kept from the
original dark scheme (Kajal, Sheesham, Gold, Gilt, Rani, Ivory) but their *values* are
light, and an "on-light overrides" block at the very bottom of the file fixes the few
components that sit over photos. To go back to the dark look, restore the original token
values in `:root` and remove that bottom block. Fonts are Marcellus, Cormorant Garamond,
and Jost. Accessibility is built in: skip link, keyboard focus styles, aria labels, and
`prefers-reduced-motion` support throughout.
