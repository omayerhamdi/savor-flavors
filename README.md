# Savor

A small global pantry storefront. Plain HTML, CSS and JavaScript: no framework, no build step, no backend.

**Live:** https://omayerhamdi.github.io/savor-flavors/

## Features

- Shop with category, search and sort filters, synced to the URL
- Product pages rendered from a single data file
- Cart persisted in `localStorage`
- Responsive, accessible (WCAG 2.1 AA), reduced-motion aware

## Structure

```
css/style.css   Design tokens and components
js/data.js      Products, producers, categories
js/art.js       SVG product illustrations
js/app.js       Cart, filters, page rendering
assets/         Fonts, icons, images
```

## Development

```bash
python3 -m http.server 4321
```

## Credits

Photos: [Unsplash](https://unsplash.com/license). Icons: [Phosphor](https://phosphoricons.com). Producers and products are fictional.
