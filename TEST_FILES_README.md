# Test GeoJSON Files for Upload

I've created sample GeoJSON files that you can use to test the upload functionality. These files are located in the `public/` folder.

## Available Test Files

### 1. `sample-aoi.geojson`
**Location**: `public/sample-aoi.geojson`

Contains:
- 1 Polygon (rectangular area)
- 1 Point (single location)
- 1 LineString (path/route)

**Use this to test**: Multiple feature types in one file

### 2. `sample-polygon.geojson`
**Location**: `public/sample-polygon.geojson`

Contains:
- 1 large Polygon covering a bigger area

**Use this to test**: Single large area import

### 3. `sample-multi-features.geojson`
**Location**: `public/sample-multi-features.geojson`

Contains:
- 3 separate polygons (multiple areas)

**Use this to test**: Multiple areas import

## How to Use

1. **Start the dev server** (if not running):
   ```bash
   npm run dev
   ```

2. **Access the files**:
   - Option 1: Download from `http://localhost:3000/sample-aoi.geojson`
   - Option 2: Copy files from `public/` folder to your Downloads
   - Option 3: Right-click the file in your IDE and "Copy Path" or "Reveal in File Explorer"

3. **Upload in the app**:
   - Click "Uploading a shape file" button in the sidebar
   - Select one of the sample `.geojson` files
   - Features should appear on the map!

## File Locations

The files are in: `D:\unstop_project\public\`

You can:
- Copy them to your Downloads folder
- Access them via browser at `http://localhost:3000/sample-aoi.geojson`
- Use them directly from the public folder

## Expected Results

After uploading:
- ✅ Features appear on the map
- ✅ Features are added to the feature list
- ✅ You can see polygons, points, and lines
- ✅ Success message shows number of imported features

## Troubleshooting

If upload doesn't work:
1. Check browser console for errors
2. Make sure file extension is `.geojson` or `.json`
3. Verify the file is valid JSON (not corrupted)
4. Check that coordinates are in [longitude, latitude] format

