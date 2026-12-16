
![Image Description](https://github.com/Hithisismohit/Fashion_Darbaar/blob/main/Screenshot%202026-12-16%20095050.png?raw=true)
![Image Description](https://github.com/Hithisismohit/Fashion_Darbaar/blob/main/Screenshot%202026-12-16%20095106.png?raw=true)
![Image Description](https://github.com/Hithisismohit/Fashion_Darbaar/blob/main/Screenshot%202026-12-16%20095131.png?raw=true)


# Fashion Darbaar

A premium, fully responsive fashion storefront for a Bhopal-based multi-brand
fashion retailer, built with React, Vite, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev       # local development, http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

Requires Node.js 18+.

## Before you go live — fill these in

All business-specific details live in **`src/config/store.js`**:

- `WHATSAPP_NUMBER` — your real WhatsApp Business number (digits only, with country code)
- `EMAIL_ADDRESS` — your real store email
- `STORE_CITY` — replace with your exact address once ready
- `SOCIAL_LINKS` — your real Instagram / Facebook URLs

Nothing else in the app invents contact details, prices, or brand
partnerships — placeholders like "Price on request" appear until you add
real values in `src/data/products.js`.

## Adding / editing products

Edit `src/data/products.js`. Each product looks like:

```js
{
  id: 14,
  name: "Nike Air Sneakers",
  brand: "Nike",
  category: "shoes", // shoes | watches | tshirts | clothing | accessories
  price: "₹4,999",    // or null to show "Price on request"
  availability: "In Stock", // or null to show "Ask availability"
  description: "Premium lifestyle sneakers designed for everyday comfort.",
}
```

Categories and the brand list per category are defined at the top of the
same file (`CATEGORIES`, `BRANDS_BY_CATEGORY`, `FEATURED_BRANDS`).

## Product imagery

Product and category tiles currently use a generated, editorial-style
placeholder graphic (`src/components/ProductVisual.jsx`) instead of stock
photography, since no real product photos were provided. To use real
photos: add an `image` field to each product/category and swap the
`<ProductVisual />` usage for an `<img>` tag pointing at your own photography
(e.g. files placed in `public/images/`).

## Folder structure

```text
src/
├── components/   Navbar, Footer, Hero, cards, product grid, contact form...
├── pages/        Home, Shop, About, Contact, ProductDetails
├── data/         products.js — product & category data
├── config/       store.js — WhatsApp number, email, address, socials
└── hooks/        useScrollToTop.js
```

## Notes

- The contact form is front-end only right now (validates and shows a
  confirmation). Wire `handleSubmit` in `src/components/ContactForm.jsx`
  up to your email service or backend of choice.
- No brand affiliation, authorized-dealer, or partnership claims are made
  anywhere in the app — keep it that way unless that status is confirmed.
