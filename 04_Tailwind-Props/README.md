# Tailwind Props

This project is a small React app built with Vite and Tailwind CSS. Its current
UI is a single NFT-style card, styled mostly with Tailwind utility classes and
rendered inside the app's root element.

## What the app displays

[`src/App.jsx`](./src/App.jsx) defines the `App` component. It renders a card
with:

- An NFT animation loaded from a remote image URL.
- The title “Bored ape nft accidental”.
- A token number (`#345`) and a price (`0.01`).

The card's layout and spacing use Tailwind classes such as `flex`,
`flex-col`, `justify-between`, `p-4`, and `rounded-xl`. A few visual styles,
including the translucent background and blur, are written in the element's
inline `style` object.

Although the folder is named `Tailwind-Props`, the current card is hard-coded:
it is not yet a reusable component receiving values through React props.
`useState` is imported in `App.jsx` but is not currently used.

## How the project is wired

- [`index.html`](./index.html) provides the `#root` element and loads the
  application entry point.
- [`src/main.jsx`](./src/main.jsx) imports the CSS, creates a React root, and
  renders `App` inside `StrictMode`.
- [`src/index.css`](./src/index.css) imports Tailwind with
  `@import "tailwindcss";`.
- [`vite.config.js`](./vite.config.js) enables both the React and Tailwind Vite
  plugins.
- [`public/`](./public) contains static assets such as the favicon and icon
  sprite.
- [`package.json`](./package.json) defines the scripts and dependencies.

## Run it locally

From this directory, install dependencies and start Vite:

```sh
npm install
npm run dev
```

Other available scripts:

```sh
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build
npm run lint     # Run Oxlint
```

## Learning about props

A useful next step is to move the card into a component such as `NftCard` and
pass the title, image URL, token number, and price as props. That would make the
card reusable with different data while keeping its Tailwind styling in one
place.
