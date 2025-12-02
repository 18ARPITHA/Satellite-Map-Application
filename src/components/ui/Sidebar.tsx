import { useState, useEffect, useRef } from 'react';
import { geocodeLocation, debounce } from '@/utils/geocoding';
import { useMapStore } from '@/store/mapStore';
import { parseGeoJSON, readFileAsText } from '@/utils/geojsonParser';
import { createPolygon } from '@/utils/featureUtils';
import type { GeocodingResult } from '@/types';

function Sidebar() {
  const navigateToLocation = useMapStore((state) => state.navigateToLocation);
  const features = useMapStore((state) => state.features);
  const setLayerVisibility = useMapStore((state) => state.setLayerVisibility);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const debouncedSearch = debounce(
    async (searchQuery: string) => {
      if (searchQuery.trim().length < 3) {
        setResults([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      const geocodeResults = await geocodeLocation(searchQuery);
      setResults(geocodeResults);
      setIsLoading(false);
    },
    300
  );

  useEffect(() => {
    if (query) {
      debouncedSearch(query);
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const addFeature = useMapStore((state) => state.addFeature);
  const removeFeature = useMapStore((state) => state.removeFeature);
  const resetAll = useMapStore((state) => state.resetAll);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [outlineId, setOutlineId] = useState<string | null>(null);
  const [hasOutline, setHasOutline] = useState(false);
  const [outlineApplied, setOutlineApplied] = useState(false);
  const [view, setView] = useState<'aoi' | 'scope'>('aoi');

  const handleSelectResult = (result: GeocodingResult) => {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    
    // Enable WMS satellite layer when searching for a city
    setLayerVisibility({ wms: true });
    
    navigateToLocation(lat, lng, 13);
    setQuery(result.display_name);
    setIsOpen(false);

    // Auto-generate an outline polygon around the searched area (similar to Figma example)
    const latDelta = 0.06;
    const lngDelta = 0.09;

    // Remove previous auto outline if it exists
    if (outlineId) {
      removeFeature(outlineId);
    }

    const coords: [number, number][] = [
      [lat + latDelta, lng - lngDelta],
      [lat + latDelta, lng + lngDelta],
      [lat - latDelta, lng + lngDelta],
      [lat - latDelta, lng - lngDelta],
      [lat + latDelta, lng - lngDelta],
    ];

    const outline = createPolygon(coords);
    addFeature(outline);
    setOutlineId(outline.id);
    setHasOutline(true);
    setOutlineApplied(false);
    setView('aoi');
  };

  const handleResetFlow = () => {
    resetAll();
    setQuery('');
    setResults([]);
    setIsOpen(false);
    setIsLoading(false);
    setOutlineId(null);
    setHasOutline(false);
    setOutlineApplied(false);
    setView('aoi');
  };

  // Keyboard shortcut: Press 'R' to reset after searching
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Only trigger if 'r' or 'R' is pressed and user is not typing in an input field
      if (
        (event.key === 'r' || event.key === 'R') &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement)
      ) {
        // Prevent default browser behavior
        event.preventDefault();
        handleResetFlow();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleResetFlow]);

  const handleUploadShapeFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file extension
    const fileName = file.name.toLowerCase();
    const isGeoJSON = fileName.endsWith('.geojson') || fileName.endsWith('.json');
    const isKML = fileName.endsWith('.kml') || fileName.endsWith('.kmz');

    if (!isGeoJSON && !isKML) {
      alert('Please upload a GeoJSON (.geojson, .json) or KML (.kml, .kmz) file.');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
      return;
    }

    setIsUploading(true);

    try {
      if (isGeoJSON) {
        const fileContent = await readFileAsText(file);
        const features = parseGeoJSON(fileContent);

        if (features.length === 0) {
          alert('No valid features found in the GeoJSON file.');
        } else {
          // Add all features to the map
          features.forEach((feature) => {
            addFeature(feature);
          });
          alert(`Successfully imported ${features.length} feature(s) from ${file.name}`);
        }
      } else if (isKML) {
        // KML support would require additional parsing library
        alert('KML file support is coming soon. Please use GeoJSON format for now.');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert(`Error uploading file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const renderAOIPanel = () => (
    <div className="px-5 md:px-6 py-6 flex-1 overflow-y-auto">
      <p className="text-sm md:text-base font-semibold text-gray-900 mb-2">
        Define the area(s) where you will apply your object count & detection
        model
      </p>
      <h3 className="text-xs md:text-sm font-medium text-gray-700 mb-3 md:mb-4">
        Options:
      </h3>

      {/* Search Card */}
      <div ref={searchRef} className="relative mb-4">
        <button
          type="button"
          className="w-full text-left"
          onClick={() => {
            // focus the input when the card is clicked
            const input = searchRef.current?.querySelector('input');
            input?.focus();
          }}
        >
          <div className="relative rounded-xl border border-sand-300 bg-sand-100 px-4 py-3 flex items-center gap-3">
            <span className="text-sand-500 text-lg" aria-hidden="true">
              🔍
            </span>
            <div className="flex-1">
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsOpen(true);
                }}
                onFocus={() => setIsOpen(true)}
                placeholder="Search for a city, town... or draw area on map"
                className="w-full bg-transparent placeholder:text-gray-500 text-sm md:text-base focus:outline-none"
                aria-label="Search for a city, town or draw area on map"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                role="combobox"
              />
            </div>
            {isLoading && (
              <span className="text-sand-500 text-sm" aria-hidden="true">
                ⏳
              </span>
            )}
          </div>
        </button>

        {/* Search Results Dropdown */}
        {isOpen && (results.length > 0 || query.length >= 3) && (
          <div
            className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto custom-scrollbar"
            role="listbox"
          >
            {results.length > 0 ? (
              results.map((result) => (
                <button
                  key={result.place_id}
                  onClick={() => handleSelectResult(result)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                  role="option"
                  aria-selected="false"
                >
                  <div className="text-sm text-gray-900">
                    {result.display_name}
                  </div>
                </button>
              ))
            ) : (
              <div className="px-4 py-2 text-sm text-gray-500">
                No results found
              </div>
            )}
          </div>
        )}
      </div>

      {/* Apply outline as base image button (enabled when auto-outline exists) */}
      {hasOutline && (
        <div className="mb-6">
          <button
            type="button"
            onClick={() => {
              setOutlineApplied(true);
              setView('scope');
            }}
            disabled={outlineApplied}
            className={`w-full px-4 py-3 rounded-md text-sm md:text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              outlineApplied
                ? 'bg-gray-400 text-white cursor-default'
                : 'bg-[#d98a55] text-white hover:bg-[#c8703e]'
            }`}
          >
            Apply outline as base image
          </button>
          <p className="mt-1 text-xs text-gray-600">
            You can always edit the shape of the area later
          </p>
        </div>
      )}

      {/* Upload Shape File Card */}
      <div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".geojson,.json,.kml,.kmz"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload shape file input"
        />
        <button
          onClick={handleUploadShapeFile}
          disabled={isUploading}
          className={`w-full rounded-xl border border-sand-300 bg-sand-100 px-4 py-3 flex items-center gap-3 text-left transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
            isUploading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-sand-50'
          }`}
          aria-label="Upload shape file"
        >
          <span className="text-sand-500" aria-hidden="true">
            📄
          </span>
          <span className="text-sm md:text-base font-medium text-gray-800">
            {isUploading ? 'Uploading...' : 'Uploading a shape file'}
          </span>
        </button>
      </div>
    </div>
  );

  const renderScopePanel = () => (
    <div className="px-5 md:px-6 py-6 flex-1 overflow-y-auto">
      <p className="text-sm md:text-base font-semibold text-gray-900 mb-4">
        Define Project Scope
      </p>

      {/* Select Base Image row */}
      <div className="flex items-center justify-between py-2 border-b border-gray-200">
        <span className="text-sm text-gray-800">Select Base Image</span>
        <button
          type="button"
          className="h-6 w-6 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 text-sm"
          aria-label="Add base image"
        >
          +
        </button>
      </div>

      {/* Define Area of Interest section */}
      <div className="mt-3 border-b border-gray-200 pb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-800">Define Area of Interest</span>
          <button
            type="button"
            className="h-6 w-6 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 text-sm"
            aria-label="Add area of interest"
          >
            +
          </button>
        </div>

        <div className="space-y-2">
          {features.map((feature, index) => (
            <div
              key={feature.id}
              className="flex items-center justify-between text-sm text-gray-800"
            >
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-sm bg-sand-200 border border-sand-400" />
                <span>{`Area ${index + 1}`}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <button
                  type="button"
                  className="hover:text-gray-700"
                  aria-label="Delete area"
                  onClick={() => removeFeature(feature.id)}
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Define Objects placeholder */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm text-gray-800">Define Objects</span>
        <button
          type="button"
          className="h-6 w-6 flex items-center justify-center rounded-full border border-gray-300 text-gray-600 text-sm"
          aria-label="Add object"
        >
          +
        </button>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={handleResetFlow}
          className="w-full px-4 py-3 rounded-md bg-[#d98a55] text-white font-medium text-sm md:text-base hover:bg-[#c8703e] focus:outline-none focus:ring-2 focus:ring-primary-500"
        >
          Confirm Area of Interest
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="w-full md:w-[320px] bg-white h-full flex flex-col border-r border-gray-200">
        {/* Header - matches Figma style */}
        <div className="flex items-center gap-3 px-5 md:px-6 py-4 bg-sand-50 border-b border-sand-100">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-sand-200 text-sand-500 text-lg"
            aria-label="Go back"
            onClick={() => setView('aoi')}
          >
            ←
          </button>
          <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900">
          {}
            </h2>
          </div>
        </div>

        {view === 'aoi' ? renderAOIPanel() : renderScopePanel()}
      </div>

      {/* Map hint overlays to mimic Figma tooltips */}
      {view === 'aoi' && hasOutline && !outlineApplied && (
        <div className="pointer-events-none fixed inset-y-0 right-12 flex items-center">
          <div className="bg-black/70 text-white text-sm md:text-base px-4 py-3 rounded-lg max-w-xs shadow-lg">
            Outlined city area as your base shape.
          </div>
        </div>
      )}

      {view === 'aoi' && outlineApplied && (
        <div className="pointer-events-none fixed inset-y-0 right-12 flex items-center">
          <div className="bg-black/70 text-white text-sm md:text-base px-4 py-3 rounded-lg max-w-xs shadow-lg">
            Create your own vector shape.
          </div>
        </div>
      )}

      {view === 'scope' && (
        <div className="pointer-events-none fixed inset-y-0 right-12 flex items-center">
          <div className="bg-black/70 text-white text-sm md:text-base px-4 py-3 rounded-lg max-w-xs shadow-lg">
            Areas created.
          </div>
        </div>
      )}
    </>
  );
}

export default Sidebar;

