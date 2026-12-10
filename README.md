# Michael Stroud Studio

A responsive, editorial art-print storefront built with semantic HTML, modern CSS, vanilla JavaScript, and Vite.

**Live demo:** https://nodnarb999.github.io/michael-stroud-studio/

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or serve it locally with `npm run preview`.

## Included

- Artwork filtering, sorting, and live search
- Sliding hover/focus details for every artwork
- Product detail dialogs with four sizes and size-based pricing
- Persistent shopping bag, quantity controls, and shipping progress
- Email-based order enquiry flow (no payments are processed)
- Responsive mobile navigation and touch-friendly product selection
- Scroll reveals, subtle hero parallax, and reduced-motion support
- Newsletter validation and local demo persistence

## Personalization

Artwork data, titles, descriptions, and prices live in `src/main.js`. Replace the sample images in `public/art/` with Michael's actual artwork while retaining the filenames, or update each artwork's `image` path. The studio email is currently `hello@michaelstroud.art`; replace it with the preferred address in `index.html` and `src/main.js`.

Before a public launch, connect the newsletter form to an email platform and replace the email order enquiry with a payment provider such as Stripe or Shopify if direct checkout is required.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and publishes it with GitHub Pages. The workflow retrieves the sample artwork assets before building.
