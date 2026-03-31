# Kisan Sathi

Kisan Sathi is a farming support web app built with Vite, React, TypeScript, Tailwind CSS, and shadcn-ui. It provides a strong frontend foundation for features like dashboard analytics, weather updates, crop recommendations, pest advisory, schemes, and expense tracking.

## Features

- Dashboard overview with crop and farm metrics
- Weather information page
- Recommendations and crop planning
- Pest advisory and diagnosis guidance
- Government schemes and help information
- Knowledge resources for farmers
- Expense tracking interface
- Authentication / login flow structure
- Responsive layout with sidebar navigation

## Tech stack

- Vite
- React 18
- TypeScript
- Tailwind CSS
- shadcn-ui + Radix UI components
- React Router DOM
- Recharts
- React Query
- Zod + React Hook Form

## Project structure

- `src/pages/` – main application pages
- `src/components/` – UI elements and layout components
- `src/contexts/` – React context providers
- `src/data/` – seed data and content data
- `src/hooks/` – custom React hooks
- `src/lib/` – utility helpers
- `src/types/` – TypeScript types

## Getting started

### Install dependencies

```bash
npm install
```

### Development server

```bash
npm run dev
```

Open the local URL shown in the terminal to preview the app.

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Scripts

- `npm run dev` – start development server
- `npm run build` – build production output
- `npm run preview` – preview production build
- `npm run lint` – run ESLint
- `npm run test` – run Vitest
- `npm run test:watch` – watch tests during development

## Notes

- The app is currently a frontend prototype. Additional functionality and backend integration can be added later.
- Update this README later with deployment steps, live demo link, and any environment variables if you connect APIs.

## License

This repository is currently unlicensed. Add a license file if you want to publish or share the project publicly.
