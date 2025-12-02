# Setup Guide

## Prerequisites

- Node.js 18 or higher
- npm 9 or higher (comes with Node.js)

## Installation Steps

1. **Clone or download the repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't, manually navigate to that URL

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run Playwright E2E tests
- `npm run test:ui` - Run Playwright tests with UI
- `npm run test:unit` - Run Vitest unit tests
- `npm run lint` - Check for linting errors
- `npm run lint:fix` - Fix linting errors automatically
- `npm run format` - Format code with Prettier

## Environment Variables

No environment variables are required. The application uses publicly available services:
- WMS service: `https://www.wms.nrw.de/geobasis/wms_nw_dop`
- Geocoding service: `https://nominatim.openstreetmap.org/search`

## Troubleshooting

### Port 3000 is already in use
- Change the port in `vite.config.ts` or use a different port:
  ```bash
  npm run dev -- --port 3001
  ```

### Dependencies installation fails
- Clear npm cache and try again:
  ```bash
  npm cache clean --force
  npm install
  ```

### Map doesn't load
- Check your internet connection (WMS service requires internet)
- Check browser console for errors
- Ensure you're using a modern browser (Chrome, Firefox, Safari, or Edge)

### Tests fail
- Make sure the dev server is running before running E2E tests
- For Playwright tests, browsers need to be installed:
  ```bash
  npx playwright install
  ```

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Next Steps

After setup, refer to the [README.md](./README.md) for:
- Feature documentation
- Architecture details
- Testing strategy
- Performance considerations

