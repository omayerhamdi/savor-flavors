# Savor — a small global pantry

A static, dependency-free storefront design study: olive oil, saffron, tea, honey and spices
from eight (fictional) producers, each traced back to a named farm.

No framework, no build step, no backend. Plain HTML, CSS and ES modules.

## Pages

| Page | File | Notes |
| --- | --- | --- |
| Home | `index.html` | Hero, promises, categories, bestsellers, sourcing story, featured producer, newsletter |
| Shop | `shop.html` | Category chips, search, sort; state kept in the URL (`?category=`, `?producer=`, `?q=`, `?sort=`) |
| Product | `product.html?p=<id>` | Packshot, facts, quantity, add to bag, accordion, related products |
| Producers | `producers.html` | Producer cards linking to filtered shop |
| Our story | `about.html` | Why, numbers, process, photo credits |
| Help | `help.html` | FAQ and a contact form (client-side validation only) |
| Bag | `cart.html` | Cart stored in `localStorage`; checkout opens a "demo store" dialog |
| 404 | `404.html` | |

## Structure

```
css/style.css        design tokens + all components
js/data.js           categories, producers, products
js/art.js            SVG packshot / seal / empty-state illustrations
js/app.js            header, cart, shop filters, product page, forms
assets/fonts/        Cormorant Garamond + DM Sans (self-hosted woff2)
assets/icons/        Phosphor (light) icon sprite
assets/img/          Unsplash photos, WebP at 640/1200 px
```

To add a product, add an entry to `PRODUCTS` in `js/data.js`. The illustration is drawn
from its `shape` and `colors`.

## Run locally

ES modules need a server (opening the file directly won't work):

```bash
python3 -m http.server 4321
```

## Credits

Photos from [Unsplash](https://unsplash.com/license) (listed on the Our story page).
Icons from [Phosphor](https://phosphoricons.com). Producers and products are fictional.
