# React Learnings

This is a small React learning hub that brings several practice components
together behind a home page and React Router navigation. It uses Tailwind CSS
for styling.

## Learning pages

The home page links to examples for:

- **Tailwind CSS:** a styled page with notes about installing and enabling
  Tailwind.
- **First Counter:** incrementing and decrementing a number with `useState`.
- **Text Number Calculator:** editing text, changing its case, clearing it,
  and displaying its character count.
- **Password Generator:** configuring a generated password and copying it,
  demonstrating state and other Hooks.
- **Navbar and Routing:** a nested React Router example with Home, About,
  Login, a URL parameter for a user ID, and a GitHub profile page that fetches
  public profile data.

The main route configuration is in [`src/main.jsx`](./src/main.jsx). The
outer [`src/Layout.jsx`](./src/Layout.jsx) provides the learning hub's header
and route outlet; the examples are grouped under `src/Components/`.
[`src/Components/React-Router/RLayout.jsx`](./src/Components/React-Router/RLayout.jsx)
demonstrates a second layout for the nested routing example.

## Run it

```sh
npm install
npm run dev
```

Other scripts are `npm run build`, `npm run preview`, and `npm run lint`.
