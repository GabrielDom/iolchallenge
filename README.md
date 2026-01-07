# Currency Converter

A modern currency converter application built with React, TypeScript, and Vite. Convert between different currencies using real-time exchange rates.

## Features

- Real-time currency conversion using vatcomply.com API
- Support for multiple currencies worldwide
- Clean and modern UI design
- Responsive layout
- Exchange rate history and inverse conversion display
- Swap currencies functionality

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation and Setup

1. Clone the repository:

```bash
git clone <repository-url>
cd your-folder
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## Technologies Used

- **React 18** - Frontend library
- **TypeScript** - Type safety
- **Vite** - Build tool and development server
- **TanStack Query** - Data fetching and caching
- **CSS3** - Styling

## Design Decisions & Architecture

### Styling Approach

**Decision**: Pure CSS instead of component libraries (Material-UI, Chakra UI, etc.)
**Rationale**: Given the relatively simple UI requirements, using vanilla CSS provided:

- Full control over the design
- No external dependencies or bundle bloat
- Better performance with minimal CSS footprint
- Easier customization and maintenance for this specific use case

### State Management

**Decision**: React built-in state (`useState`) + TanStack Query
**Rationale**:

- The application has minimal local state requirements
- TanStack Query handles server state efficiently with built-in caching
- Avoided complexity of Redux/Zustand for this scope
- React's built-in state is sufficient for form inputs and UI state

### Data Fetching

**Decision**: TanStack Query (React Query)
**Rationale**:

- Automatic caching and background refetching
- Built-in loading and error states
- Optimistic updates and stale-while-revalidate pattern
- Better UX with minimal code compared to plain fetch/axios

### Component Architecture

**Decision**: Single component approach with custom hooks
**Rationale**:

- Simple application scope doesn't require complex component hierarchy
- Custom hooks (`useCurrencies`, `useExchangeRate`) provide reusability
- Separation of concerns between UI and data logic
- Easy to refactor into multiple components if needed

## API

This application uses the [vatcomply.com](https://www.vatcomply.com/documentation) API for currency exchange rates.

---

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
