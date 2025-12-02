# Data Model & Schema

## Overview

This application uses client-side state management with localStorage persistence. The data model is simple and designed for client-side storage.

## Data Structures

### Feature Types

```
Point
├── id: string (unique identifier)
├── lat: number (latitude)
├── lng: number (longitude)
└── createdAt: number (timestamp)

Line
├── id: string (unique identifier)
├── points: [number, number][] (array of [lat, lng] coordinates)
└── createdAt: number (timestamp)

Polygon
├── id: string (unique identifier)
├── coordinates: [number, number][] (array of [lat, lng] coordinates, closed)
└── createdAt: number (timestamp)
```

### State Schema

```
MapState
├── drawingMode: 'point' | 'line' | 'polygon' | null
├── features: Feature[] (array of Point | Line | Polygon)
├── layerVisibility: {
│   ├── wms: boolean
│   └── features: boolean
│   }
└── selectedFeature: string | null (feature ID)
```

## Storage

### localStorage Structure

**Key**: `flowbit-map-features`

**Value**: JSON string containing persisted state

```json
{
  "state": {
    "features": [
      {
        "id": "1234567890-abc123",
        "lat": 52.5200,
        "lng": 13.4050,
        "createdAt": 1701234567890
      },
      {
        "id": "1234567891-def456",
        "points": [[52.5, 13.4], [52.6, 13.5]],
        "createdAt": 1701234567891
      }
    ]
  },
  "version": 0
}
```

**Note**: Only `features` are persisted. Other state (drawingMode, layerVisibility, selectedFeature) is session-only.

## Data Flow

```
User Interaction
    ↓
Component Event Handler
    ↓
Zustand Store Action
    ↓
State Update
    ↓
localStorage Persistence (for features only)
    ↓
Component Re-render
    ↓
Map Update (Leaflet)
```

## API Data Structures

### Geocoding Response (Nominatim)

```typescript
GeocodingResult {
  display_name: string;
  lat: string;
  lon: string;
  place_id: number;
}
```

### WMS Service

The WMS service doesn't return structured data - it serves map tiles as images. Configuration:

- **URL**: `https://www.wms.nrw.de/geobasis/wms_nw_dop`
- **Layer**: `nw_dop`
- **Format**: `image/png`
- **Transparent**: `true`

## Relationships

```
Application State
    ├── Drawing Mode (temporary, session-only)
    ├── Features (persisted to localStorage)
    │   ├── Points
    │   ├── Lines
    │   └── Polygons
    ├── Layer Visibility (session-only)
    └── Selected Feature (session-only)
```

## Constraints

1. **Feature IDs**: Must be unique (generated using timestamp + random string)
2. **Coordinates**: 
   - Latitude: -90 to 90
   - Longitude: -180 to 180
3. **Polygon**: Must have at least 3 points, coordinates array should be closed (first point = last point)
4. **Line**: Must have at least 2 points
5. **Storage Limit**: localStorage typically limited to 5-10MB

## Future Enhancements

For production, consider:

1. **Backend Storage**: Move features to a database (PostgreSQL with PostGIS for spatial queries)
2. **User Authentication**: Associate features with users
3. **Sharing**: Add sharing capabilities with unique URLs
4. **Versioning**: Track feature history and changes
5. **Export Formats**: Support GeoJSON, KML, Shapefile exports

