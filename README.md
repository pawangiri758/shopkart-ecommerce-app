# ShopKart — Frontend E-Commerce Demo

A simple, clean e-commerce web app built for learning purposes. No backend —
everything runs on local dummy data and `localStorage`.

**Styling note:** The UI is styled after the familiar layout patterns of
large online marketplaces (dark header, orange "Add to Cart" button,
overlapping category cards, deal badges) as a design exercise.

## Tech Stack

- React 19 + Vite
- React Router DOM (routing)
- Redux Toolkit (state management)
- Tailwind CSS v4 (styling)
- Axios (HTTP client, pre-configured for future real API use)
- React Hook Form (form validation)
- React Icons

## Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── assets/            Images and icons
├── components/
│   ├── common/         Small shared pieces (SectionHeading, QuantitySelector)
│   ├── layout/          Navbar, Footer
│   ├── product/          ProductCard, ProductGrid
│   ├── cart/              CartItem, CartSummary
│   └── ui/                 Button, Input, Spinner, Rating
├── pages/                   One folder per route/page
├── layouts/                  MainLayout (Navbar + Footer wrapper)
├── redux/
│   ├── slices/                 authSlice, productSlice, cartSlice, orderSlice
│   └── store.js
├── routes/                      ProtectedRoute
├── services/                     authService, productService, api (axios instance)
├── hooks/                         useAuth, useCart
├── utils/                          formatCurrency, constants
├── data/                            products.js, categories.js (dummy data)
├── App.jsx
└── main.jsx
```

## Features

- **Home** — hero banner, category shortcuts, featured products
- **Shop** — search, category filter, price sort, simple pagination
- **Product Details** — image, price, rating, quantity selector, add to cart
- **Cart** — update quantities, remove items, view total (persisted in localStorage)
- **Checkout** — 3-step flow: Shipping → Review → Success (protected route)
- **Login / Register** — dummy auth stored in localStorage, validated with React Hook Form
- **Profile** — editable name/email/address (protected route)
- **Orders** — history of placed dummy orders (protected route)
- **404** — friendly not-found page

## How Auth Works (No Backend)

Registering saves a user record to `localStorage` under `ecommerce_users`.
Logging in checks credentials against that list. The current session is
stored separately under `ecommerce_auth` so the app remembers you're logged
in across page reloads.

**Note:** This is for educational purposes only — passwords are stored in
plain text in localStorage, which is never appropriate for a real app.

## How the Cart & Orders Persist

`cartSlice` and `orderSlice` read from and write to `localStorage` on every
change, so your cart and order history survive a page refresh.

## Notes for Presentation

- All product data lives in `src/data/products.js` — swap this out for a real
  API call (see `src/services/productService.js` and `src/services/api.js`)
  without touching any components.
- Redux slices are the single source of truth; components read state with
  `useSelector`/custom hooks and write state by dispatching actions.
- `ProtectedRoute` demonstrates a common auth-guard pattern in React Router.
