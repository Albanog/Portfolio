# Portfolio

Personal portfolio of Albano Galiana. React, TypeScript and Vite.

```
npm install
npm run dev      # local development
npm run build    # type check and production build in dist/
npm run preview  # serve the production build
```

- `src/content.ts`: all the text, in English and Spanish. A missing translation fails the build.
- `src/styles.css`: layout and colours.
- `src/pathfinding.ts`: dungeon generation and Dijkstra. `src/Dungeon.tsx` draws and animates it.

English is the default language. Add `?lang=es` to a link to open the site in Spanish.
