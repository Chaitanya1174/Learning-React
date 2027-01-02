# React Router

This project is a small React site demonstrating client-side page navigation
with React Router. A shared layout keeps the header and footer on screen while
the selected route renders in the layout's `<Outlet />`.

## Pages and routes

The route tree is created in [`src/main.jsx`](./src/main.jsx):

- `/` renders the Home page.
- `/about` renders an About page.
- `/login` renders a simple sign-in form.

The route layout is defined in [`src/Layout.jsx`](./src/Layout.jsx). The
navigation and shared page sections live in `src/components/header/` and
`src/components/footer/`; route content is in `src/components/Home/`,
`src/components/About/`, and `src/components/Login/`.

Navigation uses React Router `Link` and `NavLink` components to change routes
without a full-page browser reload. The login page is only a visual form; this
project does not implement authentication or submit credentials to a server.

## Run it

```sh
npm install
npm run dev
```

Other scripts are `npm run build`, `npm run preview`, and `npm run lint`.
