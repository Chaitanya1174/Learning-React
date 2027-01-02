# Currency Converter

This project is a React currency-converter interface built with Vite and
Tailwind CSS. Its intended flow is to enter an amount, choose source and target
currencies, swap them, and submit a conversion using exchange-rate data.

## Project structure

- [`src/App.jsx`](./src/App.jsx) holds the conversion form, amount/currency
  state, swap handler, and conversion handler.
- [`src/components/InputBox.jsx`](./src/components/InputBox.jsx) defines the
  reusable amount-and-currency input used for the **From** and **To** fields.
- [`src/hooks/UseCurrencyInfo.js`](./src/hooks/UseCurrencyInfo.js) is intended
  to fetch rates for a selected currency.
- [`currency.md`](./currency.md) contains notes and example snippets for the
  converter and its API.
- [`src/main.jsx`](./src/main.jsx) mounts the app, while [`vite.config.js`](./vite.config.js)
  configures the React and Tailwind Vite plugins.

## Current implementation status

The UI and conversion flow are not fully connected yet. In `App.jsx`, the
currency hook and currency options are commented out, but the conversion
handler still reads `currencyInfo`; submitting the form therefore cannot
currently complete a conversion. The hook's fetch/JSON handling and the
select's change handler in `InputBox.jsx` also need to be completed before
currency selection and live rates work end to end.

## Run it

```sh
npm install
npm run dev
```

Other scripts are `npm run build`, `npm run preview`, and `npm run lint`.
