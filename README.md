# Satellite Map Application - Flowbit Assignment

A single-page React application for displaying satellite/drone imagery with interactive map features, built for the Frontend Engineer Internship position at Flowbit Private Limited.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## 📋 Table of Contents

- [Technical Stack](#technical-stack)
- [Map Library Choice](#map-library-choice)
- [Architecture Decisions](#architecture-decisions)
- [Performance Considerations](#performance-considerations)
- [Testing Strategy](#testing-strategy)
- [Tradeoffs Made](#tradeoffs-made)
- [Production Readiness](#production-readiness)
- [Time Spent](#time-spent)
- [Features](#features)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)

## 🛠 Technical Stack

- **React 18.2** - UI library
- **TypeScript 5.2** - Type safety
- **Vite 5.0** - Build tool and dev server
- **Tailwind CSS 3.3** - Styling
- **Leaflet 1.9** - Map library
- **React-Leaflet 4.2** - React bindings for Leaflet
- **Zustand 4.4** - State management
- **Playwright 1.40** - E2E testing
- **Vitest 1.0** - Unit testing
- **ESLint & Prettier** - Code quality

## 🗺 Map Library Choice

### Why Leaflet?

I chose **Leaflet** as the map library for this project for the following reasons:

1. **WMS Support**: Leaflet has excellent built-in support for WMS (Web Map Service) layers through `L.tileLayer.wms()`, which is essential for displaying the required satellite imagery from the NRW WMS service.

2. **Lightweight & Performant**: Leaflet is significantly smaller (~38KB gzipped) compared to alternatives like MapLibre GL JS (~200KB) or OpenLayers (~200KB+). This results in faster initial load times.

3. **Mature Ecosystem**: Leaflet has been around since 2011 and has a vast plugin ecosystem. React-Leaflet provides excellent React bindings.

4. **Ease of Use**: Leaflet's API is intuitive and well-documented, making it easier to implement custom controls and drawing tools.

5. **Mobile Support**: Excellent touch support out of the box, which is crucial for responsive design.

6. **No API Keys Required**: Unlike Google Maps or Mapbox, Leaflet works with open-source tile providers without requiring API keys.

### Alternatives Considered

- **MapLibre GL JS**: Modern, WebGL-based, but larger bundle size and more complex setup. Better for 3D/terrain features, but overkill for this 2D satellite imagery use case.

- **OpenLayers**: Very powerful and feature-rich, but has a steeper learning curve and larger bundle size. Better suited for complex GIS applications.

- **react-map-gl (Mapbox)**: Excellent React integration, but requires API keys and has usage limits. Not ideal for a demo application.

- **Google Maps API**: Requires API keys, has usage limits, and is more expensive. Less flexible for custom drawing tools.

## 🏗 Architecture Decisions

### Component Structure

The application follows a modular, component-based architecture:

```
src/
├── components/
│   ├── map/           # Map-related components (Leaflet integration)
│   │   ├── MapContainer.tsx      # Main map wrapper
│   │   ├── WMSTileLayer.tsx      # WMS layer component
│   │   ├── DrawingHandler.tsx    # Drawing interaction logic
│   │   ├── FeatureLayers.tsx     # Rendered features layer
│   │   ├── CustomControls.tsx     # Custom zoom/fullscreen controls
│   │   └── MapSearchBar.tsx       # Geocoding search
│   └── ui/            # UI components
│       ├── Toolbar.tsx            # Drawing tools toolbar
│       ├── LayerPanel.tsx        # Layer visibility controls
│       └── FeatureList.tsx       # Feature management panel
├── store/
│   └── mapStore.ts   # Zustand state management
├── types/
│   └── index.ts      # TypeScript type definitions
└── utils/
    ├── geocoding.ts  # Geocoding utilities
    └── featureUtils.ts # Feature creation utilities
```

### State Management: Zustand

I chose **Zustand** over Redux or Context API because:

- **Simplicity**: Minimal boilerplate, easy to understand
- **Performance**: No unnecessary re-renders, fine-grained subscriptions
- **Persistence**: Built-in middleware for localStorage persistence
- **TypeScript**: Excellent TypeScript support out of the box
- **Bundle Size**: Very small (~1KB), perfect for this use case

The store manages:
- Drawing mode state
- Feature collection (points, lines, polygons)
- Layer visibility toggles
- Selected feature state

### Separation of Concerns

- **Map Components**: Handle all Leaflet-specific logic and map interactions
- **UI Components**: Pure React components for UI elements, no map dependencies
- **Store**: Centralized state management, no UI logic
- **Utils**: Pure functions for feature creation and geocoding

### Performance Optimizations

1. **Debouncing**: Map click events and search queries are debounced to prevent excessive API calls
2. **Virtual Rendering**: Features are only rendered when visible (Leaflet handles this automatically)
3. **Memoization**: React components use proper memoization where needed
4. **Lazy Loading**: Map components are loaded only when needed

## ⚡ Performance Considerations

### Current Implementation

The current implementation handles features efficiently through:

1. **Leaflet's Built-in Optimization**: Leaflet automatically handles viewport-based rendering, only rendering features visible in the current map bounds.

2. **Efficient Data Structures**: Features are stored as simple objects with coordinates, minimizing memory footprint.

3. **Debounced Interactions**: Map clicks and search queries are debounced to reduce unnecessary computations.

4. **LocalStorage Persistence**: Features are persisted client-side, avoiding server round-trips.

### Scaling to 1000s of Points/Polygons

For handling 1000s of features, I would implement:

1. **Clustering**: Use Leaflet.markercluster plugin to group nearby points into clusters, reducing DOM nodes and improving rendering performance.

2. **Spatial Indexing**: Implement an R-tree or quadtree data structure to quickly query features within the current viewport, only rendering visible features.

3. **Canvas Rendering**: For large datasets, switch from SVG (default) to Canvas rendering using Leaflet's Canvas renderer, which is more performant for many features.

4. **Level of Detail (LOD)**: Implement different detail levels based on zoom - show simplified versions at low zoom, full detail at high zoom.

5. **Web Workers**: Move feature processing (filtering, searching) to Web Workers to keep the main thread responsive.

6. **Pagination/Virtualization**: For the feature list UI, implement virtual scrolling to handle large lists efficiently.

7. **Data Compression**: Compress feature coordinates using techniques like Douglas-Peucker simplification for lines/polygons.

8. **Server-Side Rendering**: For production, consider server-side tile generation for static features, reducing client-side rendering load.

**Example Implementation Snippet**:
```typescript
// Pseudo-code for viewport-based rendering
const visibleFeatures = useMemo(() => {
  const bounds = map.getBounds();
  return features.filter(feature => 
    bounds.contains([feature.lat, feature.lng])
  );
}, [features, mapBounds]);
```

## 🧪 Testing Strategy

### E2E Tests (Playwright)

I've implemented 3 strategic E2E test suites:

1. **map-interactions.spec.ts**: Tests core map functionality
   - Map loading and WMS layer display
   - Drawing mode activation
   - Location search and navigation
   - Layer visibility toggles
   - Feature list interactions
   - Custom controls functionality

2. **drawing-tools.spec.ts**: Tests drawing functionality
   - Point drawing
   - Line drawing (multi-click)
   - Polygon drawing (multi-click)
   - Drawing cancellation (Escape key)
   - Feature clearing

3. **accessibility.spec.ts**: Tests accessibility features
   - ARIA labels and roles
   - Keyboard navigation
   - Focus indicators
   - Semantic HTML structure

**Why These Tests?**

- **Strategic Coverage**: These tests cover the critical user flows and interactions
- **Regression Prevention**: They catch breaking changes in core functionality
- **Accessibility**: Ensures the app remains accessible as features are added
- **Quality over Quantity**: Focus on meaningful tests rather than 100% coverage

### Unit Tests (Vitest)

Unit tests are implemented for utility functions:

- **featureUtils.test.ts**: Tests feature creation and type guards
  - Point, line, and polygon creation
  - Type guard functions (isPoint, isLine, isPolygon)

**Why Unit Test Utilities?**

- Utilities are pure functions, easy to test
- They're used throughout the app, so bugs here would be widespread
- Fast execution, can run on every commit

### What Would I Test With More Time?

1. **Component Tests**: Test React components in isolation using React Testing Library
2. **Integration Tests**: Test component interactions (e.g., drawing a feature and seeing it in the list)
3. **Performance Tests**: Measure rendering performance with 1000s of features
4. **Visual Regression Tests**: Use Playwright's screenshot comparison to catch UI regressions
5. **Cross-Browser Tests**: More extensive testing across different browsers
6. **Mobile Tests**: Test touch interactions on mobile devices
7. **Error Handling**: Test error scenarios (API failures, invalid coordinates, etc.)

### Running Tests

```bash
# Run E2E tests
npm test

# Run E2E tests with UI
npm run test:ui

# Run unit tests
npm run test:unit

# Run unit tests with UI
npm run test:unit:ui
```

## ⚖️ Tradeoffs Made

### 1. WMS Layer Implementation

**Decision**: Used Leaflet's built-in WMS support instead of custom tile fetching.

**Tradeoff**: 
- ✅ Simpler implementation, less code to maintain
- ❌ Less control over tile caching and error handling

**Rationale**: For this assignment, the built-in support is sufficient. In production, I might implement custom tile fetching with retry logic and better error handling.

### 2. Feature Persistence

**Decision**: Used localStorage via Zustand's persist middleware.

**Tradeoff**:
- ✅ Simple, works offline, no backend needed
- ❌ Limited storage (~5-10MB), not suitable for very large datasets
- ❌ No sync across devices

**Rationale**: For a demo application, localStorage is perfect. In production, I'd add backend persistence with sync capabilities.

### 3. Drawing Interaction Model

**Decision**: Click to place points, double-click to finish lines/polygons.

**Tradeoff**:
- ✅ Intuitive for users familiar with GIS software
- ❌ Might be confusing for users expecting drag-to-draw

**Rationale**: This is a common pattern in GIS applications. Could add a toggle for different interaction modes in production.

### 4. Geocoding Service

**Decision**: Used Nominatim (OpenStreetMap) instead of paid services.

**Tradeoff**:
- ✅ Free, no API keys needed
- ❌ Rate limits (1 request/second), less accurate than Google/Mapbox
- ❌ Requires proper User-Agent header

**Rationale**: Perfect for a demo. In production, I'd use a more robust service or implement caching.

### 5. Testing Coverage

**Decision**: Focused on strategic E2E tests rather than 100% coverage.

**Tradeoff**:
- ✅ Tests cover critical paths, faster test suite
- ❌ Some edge cases not covered

**Rationale**: Quality over quantity. Better to have meaningful tests that run quickly than exhaustive tests that take hours.

### 6. Bundle Size vs. Features

**Decision**: Used Leaflet instead of heavier alternatives, implemented custom controls instead of using heavy UI libraries.

**Tradeoff**:
- ✅ Smaller bundle, faster load times
- ❌ More custom code to maintain

**Rationale**: Performance is important, especially for map applications. Custom controls also allow for better design consistency.

## 🚢 Production Readiness

### What's Missing for Production?

1. **Error Handling & Monitoring**
   - Add error boundaries for React components
   - Implement error logging (e.g., Sentry)
   - Add retry logic for failed API calls
   - Better error messages for users

2. **Backend Integration**
   - API endpoints for feature persistence
   - User authentication and authorization
   - Feature sharing and collaboration
   - Export functionality (GeoJSON, KML, etc.)

3. **Performance Monitoring**
   - Add performance metrics (Web Vitals)
   - Monitor map rendering performance
   - Track feature count and rendering times

4. **Security**
   - Input validation and sanitization
   - XSS prevention
   - CSRF protection for API calls
   - Rate limiting on client-side

5. **Accessibility Improvements**
   - Screen reader announcements for map interactions
   - Keyboard shortcuts documentation
   - High contrast mode support
   - Reduced motion support

6. **Internationalization (i18n)**
   - Multi-language support
   - Locale-specific number/date formatting
   - RTL language support

7. **Progressive Web App (PWA)**
   - Service worker for offline functionality
   - App manifest for installability
   - Background sync for feature persistence

8. **Advanced Features**
   - Feature editing (move, resize, delete individual points)
   - Undo/redo functionality
   - Feature grouping and organization
   - Measurement tools (distance, area)
   - Print/export functionality

9. **Documentation**
   - User guide
   - API documentation
   - Developer documentation
   - Video tutorials

10. **CI/CD Pipeline**
    - Automated testing on PRs
    - Automated deployments
    - Performance regression testing
    - Visual regression testing

### Code Quality Improvements

- Add more comprehensive TypeScript types
- Implement stricter ESLint rules
- Add pre-commit hooks (Husky)
- Code coverage reporting
- Dependency vulnerability scanning

## ⏱ Time Spent

Here's a rough breakdown of where time was invested:

- **Project Setup & Configuration**: 1 hour
  - Vite, TypeScript, Tailwind, ESLint, Prettier setup
  - Playwright and Vitest configuration

- **Map Integration**: 2 hours
  - Leaflet setup and WMS layer integration
  - Custom controls implementation
  - Map event handling

- **Drawing Tools**: 3 hours
  - Point, line, and polygon drawing logic
  - Interaction handling (click, double-click, Escape)
  - Visual feedback during drawing

- **State Management**: 1.5 hours
  - Zustand store setup
  - Feature persistence with localStorage
  - State synchronization

- **UI Components**: 2.5 hours
  - Toolbar, Layer Panel, Feature List
  - Search bar with geocoding
  - Responsive design and styling

- **Performance Optimizations**: 1 hour
  - Debouncing implementation
  - Efficient rendering strategies
  - Code optimization

- **Accessibility**: 1.5 hours
  - ARIA labels and roles
  - Keyboard navigation
  - Focus management

- **Testing**: 3 hours
  - E2E test implementation (Playwright)
  - Unit test implementation (Vitest)
  - Test debugging and refinement

- **Documentation**: 2 hours
  - Comprehensive README
  - Code comments
  - API documentation

- **Bug Fixes & Refinement**: 1.5 hours
  - Fixing TypeScript errors
  - Resolving linting issues
  - UI/UX improvements

**Total Estimated Time**: ~19 hours

## ✨ Features

### Core Features

- ✅ Interactive map with WMS satellite imagery layer
- ✅ Drawing tools for points, lines, and polygons
- ✅ Layer visibility toggles (WMS and features)
- ✅ Feature list with management capabilities
- ✅ Geocoding/search integration
- ✅ Persistent feature storage (localStorage)
- ✅ Custom map controls (zoom, fullscreen)
- ✅ Responsive design

### Bonus Features Implemented

- ✅ **Interactive Drawing Tools**: Points, lines, and polygons with visual feedback
- ✅ **Layer Management UI**: Sidebar panel to toggle layer visibility
- ✅ **Geocoding/Search Integration**: Nominatim-based location search
- ✅ **Persistent Features**: localStorage persistence with Zustand
- ✅ **Performance Optimization**: Debouncing, efficient rendering
- ✅ **Custom Map Controls**: Styled zoom and fullscreen controls
- ✅ **Advanced Testing**: Unit tests + comprehensive E2E tests
- ✅ **Accessibility (A11Y)**: ARIA labels, keyboard navigation, focus management
- ✅ **Code Quality**: ESLint and Prettier configuration

## 📡 API Documentation

### WMS Service

**Endpoint**: `https://www.wms.nrw.de/geobasis/wms_nw_dop`

**Parameters**:
- `layers`: `nw_dop` (North Rhine-Westphalia Digital Orthophoto)
- `format`: `image/png`
- `transparent`: `true`

**Usage**: Integrated via Leaflet's `L.tileLayer.wms()`

### Geocoding Service

**Endpoint**: `https://nominatim.openstreetmap.org/search`

**Parameters**:
- `q`: Search query string
- `format`: `json`
- `limit`: `5`
- `addressdetails`: `1`

**Response Format**:
```json
[
  {
    "display_name": "Berlin, Germany",
    "lat": "52.5200",
    "lon": "13.4050",
    "place_id": 123456
  }
]
```

**Rate Limits**: 1 request per second (requires User-Agent header)

### Internal State API

The application uses Zustand for state management. Key state properties:

- `drawingMode`: `'point' | 'line' | 'polygon' | null`
- `features`: Array of Feature objects
- `layerVisibility`: `{ wms: boolean, features: boolean }`
- `selectedFeature`: `string | null` (feature ID)

## 📁 Project Structure

```
flowbit-satellite-map-app/
├── src/
│   ├── components/
│   │   ├── map/              # Map components
│   │   └── ui/               # UI components
│   ├── store/                # State management
│   ├── types/                # TypeScript types
│   ├── utils/                # Utility functions
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
├── tests/
│   └── e2e/                  # Playwright E2E tests
├── public/                   # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── playwright.config.ts
├── vitest.config.ts
└── README.md
```

## 🎯 Acceptance Criteria Checklist

- ✅ **UI Accuracy**: Matches design requirements with responsive styling
- ✅ **Map Functionality**: WMS layer loads correctly, supports zooming/panning
- ✅ **Technical Stack**: React, TypeScript, Vite, Playwright, Tailwind CSS
- ✅ **Code Quality**: Clean, typed, modular code with separation of concerns
- ✅ **Performance**: README documents performance considerations for 1000s of features
- ✅ **Testing**: 3+ strategic Playwright tests demonstrating testing approach
- ✅ **Documentation**: Comprehensive README covering all required sections
- ✅ **Deliverables**: Application runs with `npm install && npm run dev`

## 📝 Environment Variables

No environment variables are required for this application. All services used are publicly accessible.

## 🤝 Contributing

This is an assignment submission. For questions or feedback, please contact recruit@flowbitai.com

## 📄 License

This project is created for the Frontend Engineer Internship assignment at Flowbit Private Limited.

---

**Built with ❤️ for Flowbit Private Limited**
