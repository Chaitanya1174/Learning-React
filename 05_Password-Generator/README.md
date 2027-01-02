# Password Generator

This React app generates a password from a selectable length and character
options. It is also a hands-on example of React Hooks and Tailwind CSS.

## What it does

- Generates a password with uppercase and lowercase letters.
- Lets you choose a length from 6 to 100 characters.
- Provides checkboxes to include numbers and special characters.
- Regenerates the password when the length or options change.
- Provides a **Copy** button that copies the displayed password to the
  clipboard.

The UI and controls are implemented in [`src/App.jsx`](./src/App.jsx). The
component uses `useState` for its settings and generated password,
`useCallback` for its generator and copy handlers, `useEffect` to regenerate
after settings change, and `useRef` to select the password input. Tailwind CSS
is imported from [`src/index.css`](./src/index.css) and integrated with Vite
through [`vite.config.js`](./vite.config.js).

## Run it

```sh
npm install
npm run dev
```

Other scripts are `npm run build`, `npm run preview`, and `npm run lint`.

## Security note

This is a learning example. It uses `Math.random()` and should not be relied on
for passwords that need cryptographically secure randomness.
