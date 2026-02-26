# Local Business Website (React + Vite + Tailwind)

Production-ready front-end starter for a local business website, built with:

- React (Vite)
- React Router
- Tailwind CSS

## Structure

- `src/main.jsx` – App entry, wraps the app with `BrowserRouter`.
- `src/App.jsx` – Route configuration for all pages.
- `src/components/` – Shared UI:
  - `Layout.jsx` – Global shell (Navbar, main content, Footer).
  - `Navbar.jsx` – Responsive navigation with mobile menu.
  - `Footer.jsx` – Simple, reusable footer.
- `src/pages/` – Top-level pages:
  - `Home.jsx`
  - `About.jsx`
  - `Services.jsx`
  - `Contact.jsx`

Styling is handled via Tailwind CSS with a small custom `brand` color palette defined in `tailwind.config.js`.

## Getting started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## Production build

```bash
npm run build
npm run preview
```

This runs a Vite production build and then serves the optimized output from the `dist` folder.

## Customization

- Update copy, branding, and colors in:
  - Components in `src/components/`
  - Page content in `src/pages/`
  - Theme tokens in `tailwind.config.js`
- Add new pages by:
  1. Creating a new file in `src/pages/`.
  2. Adding a matching `<Route>` in `src/App.jsx`.
  3. Adding a new nav item in `src/components/Navbar.jsx` if needed.

There is intentionally **no backend** included; integrate your own API, form handler, or CMS as needed.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
