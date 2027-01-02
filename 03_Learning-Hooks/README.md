# Learning Hooks

This is a small React counter app demonstrating how the `useState` Hook keeps
component data and the displayed UI in sync.

## What it does

The `App` component starts a counter at `0`. The **Add value** and **Remove
value** buttons update the count, and React renders the new value after each
state update. The file also contains a commented-out version using a regular
local variable to contrast it with state: changing a local variable does not
by itself tell React to render again.

## Project structure

- [`src/App.jsx`](./src/App.jsx) contains the counter and its state.
- [`src/main.jsx`](./src/main.jsx) mounts `App` into the page using React's
  `createRoot` API.
- [`index.html`](./index.html) provides the root element for React.
- [`package.json`](./package.json) defines the Vite development, build, preview,
  and Oxlint scripts.

## Run it

```sh
npm install
npm run dev
```

Use `npm run build` to create a production build, `npm run preview` to serve
that build locally, and `npm run lint` to run Oxlint.
