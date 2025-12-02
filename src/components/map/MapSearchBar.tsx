import { useState, useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import { geocodeLocation, debounce } from '@/utils/geocoding';
import type { GeocodingResult } from '@/types';

function MapSearchBar() {
  const map = useMap();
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

  const handleSelectResult = (result: GeocodingResult) => {
    const lat = parseFloat(result.lat);
    const lng = parseFloat(result.lon);
    map.setView([lat, lng], 13);
    setQuery(result.display_name);
    setIsOpen(false);
  };

  return (
    <div ref={searchRef} className="absolute top-4 left-1/2 transform -translate-x-1/2 z-[1000] w-80">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search location..."
          className="w-full px-4 py-2 pl-10 pr-10 border border-gray-300 rounded-lg bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          aria-label="Search for location"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          role="combobox"
        />
        <span
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          aria-hidden="true"
        >
          🔍
        </span>
        {isLoading && (
          <span
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            aria-hidden="true"
          >
            ⏳
          </span>
        )}
      </div>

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
                <div className="text-sm text-gray-900">{result.display_name}</div>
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
  );
}

export default MapSearchBar;

