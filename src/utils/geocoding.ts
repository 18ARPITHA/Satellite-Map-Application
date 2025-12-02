import axios from 'axios';
import type { GeocodingResult } from '@/types';

const NOMINATIM_BASE_URL = 'https://nominatim.openstreetmap.org/search';

export async function geocodeLocation(
  query: string
): Promise<GeocodingResult[]> {
  try {
    const response = await axios.get<GeocodingResult[]>(NOMINATIM_BASE_URL, {
      params: {
        q: query,
        format: 'json',
        limit: 5,
        addressdetails: 1,
      },
      headers: {
        'User-Agent': 'Flowbit-Satellite-Map-App',
      },
    });

    return response.data;
  } catch (error) {
    console.error('Geocoding error:', error);
    return [];
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

