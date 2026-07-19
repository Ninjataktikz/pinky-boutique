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

## Swapping in real photography later

The site currently uses a generated "woven silk" art direction so nothing depends on photos. When real product photography exists, replace each card's art by giving the product an `image` field and swapping the `PinkyArt.weave(...)` call in `js/main.js` (`renderCards`) and `product.html` for an `<img>` tag. The layout already reserves a 3:4 frame for every piece.

## Making the appointment form actually send

GitHub Pages is static, so the form is a demonstration. The quickest real option is Formspree: create a free form at formspree.io, then in `visit.html` change `<form id="bookingForm">` to `<form id="bookingForm" action="https://formspree.io/f/YOUR-ID" method="POST">` and delete the `e.preventDefault()` line in the inline script.

## Design system

Colours, type, and spacing all live as CSS variables at the top of `css/main.css` (Kajal, Sheesham, Old Gold, Gilt, Rani, Ivory). Fonts are Marcellus, Cormorant Garamond, and Jost via Google Fonts. Accessibility is built in: skip link, keyboard focus styles, aria labels, and `prefers-reduced-motion` support throughout.
