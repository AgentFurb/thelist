# THE LIST.

**A personal year in culture.**

THE LIST. is a responsive web application showcasing my personal Top 10 rankings of movies, TV shows, music albums, video games, and books. Explore favorites by year and category in a clean, editorial-inspired interface.

## Features

- **Annual rankings:** Browse lists for 2025, 2026, and 2027.
- **Five categories:** Movies, TV shows, music, games, and books.
- **Featured #1 pick:** A highlighted entry with portrait cover artwork.
- **Cover images and fallbacks:** Optional artwork with Font Awesome category icons when images are missing.
- **Light and dark themes:** Theme preference saved locally in the browser.
- **Responsive interface:** Navigation and layouts adapt to different screen sizes.
- **Category navigation:** Switch between Top 10 lists without reloading the page.
- **Metadata:** View creators and release years separately from the ranking year.

## Tech stack

- [Vue 3](https://vuejs.org/) with Composition API
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [daisyUI 5](https://daisyui.com/)
- [Font Awesome](https://fontawesome.com/)

## Getting started

### Prerequisites

Install a recent Node.js version and npm.

### Run locally

1. Clone the repository and open its directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal.

### Type-check and build

```bash
npm run type-check
npm run build
npm run preview
```

The production build is generated in `dist/`. If your `package.json` uses different script names, follow those scripts instead.

## Project structure

```text
public/
  images/               # Cover artwork
  robots.txt            # Crawler instructions
src/
  assets/main.css       # Global styles and daisyUI themes
  components/           # Navbar, hero, rankings, artwork, footer
  data/
    rankings.ts         # Year registry
    years/              # Ranking entries by year
  types/ranking.ts      # Shared TypeScript types
  App.vue                # Main application state and layout
  main.ts                # Vue and Font Awesome setup
```

## Customization

- **Edit rankings:** Update the appropriate file in `src/data/years/` and register new years in `src/data/rankings.ts`.
- **Add cover artwork:** Place images in `public/images/` and reference them with paths beginning `/images/`.
- **Adjust themes:** Edit the light and dark daisyUI theme definitions in `src/assets/main.css`.
- **Update social links:** Edit `src/components/AppFooter.vue`.
- **Change the default year:** Update the initial `year` ref in `src/App.vue` (currently 2026).

## Deployment

This Vite application can be deployed to a static hosting provider. Use `npm run build` as the build command and `dist` as the publish directory. Verify the year selector, theme persistence, artwork paths, and `/robots.txt` after deployment.

**Live demo:** Add your deployed URL here.  
**Screenshots:** Add screenshots of the desktop and mobile layouts here.

## Accessibility and performance

The interface uses semantic controls, descriptive image alternatives, and theme-aware colors. Before each release, check keyboard navigation, contrast, responsive overflow, image quality, and Lighthouse results.

## About

Created by **Ferdy Hommeles** as a personal web-development portfolio project and an evolving archive of favorite entertainment.

## Artwork and trademarks

Movie posters, album covers, book covers, game artwork, and third-party brand names belong to their respective rights holders. Review permissions and usage terms before publishing artwork.
