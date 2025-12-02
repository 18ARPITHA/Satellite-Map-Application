import { describe, it, expect } from 'vitest';
import {
  createPoint,
  createLine,
  createPolygon,
  isPoint,
  isLine,
  isPolygon,
} from '../featureUtils';

describe('featureUtils', () => {
  describe('createPoint', () => {
    it('should create a point with correct structure', () => {
      const point = createPoint(52.5, 13.4);
      expect(point).toHaveProperty('id');
      expect(point).toHaveProperty('lat', 52.5);
      expect(point).toHaveProperty('lng', 13.4);
      expect(point).toHaveProperty('createdAt');
      expect(typeof point.id).toBe('string');
      expect(typeof point.createdAt).toBe('number');
    });
  });

  describe('createLine', () => {
    it('should create a line with correct structure', () => {
      const points: [number, number][] = [
        [52.5, 13.4],
        [52.6, 13.5],
      ];
      const line = createLine(points);
      expect(line).toHaveProperty('id');
      expect(line).toHaveProperty('points', points);
      expect(line).toHaveProperty('createdAt');
    });
  });

  describe('createPolygon', () => {
    it('should create a polygon with correct structure', () => {
      const coordinates: [number, number][] = [
        [52.5, 13.4],
        [52.6, 13.4],
        [52.6, 13.5],
        [52.5, 13.5],
        [52.5, 13.4],
      ];
      const polygon = createPolygon(coordinates);
      expect(polygon).toHaveProperty('id');
      expect(polygon).toHaveProperty('coordinates', coordinates);
      expect(polygon).toHaveProperty('createdAt');
    });
  });

  describe('type guards', () => {
    it('should correctly identify points', () => {
      const point = createPoint(52.5, 13.4);
      expect(isPoint(point)).toBe(true);
      expect(isLine(point)).toBe(false);
      expect(isPolygon(point)).toBe(false);
    });

    it('should correctly identify lines', () => {
      const line = createLine([
        [52.5, 13.4],
        [52.6, 13.5],
      ]);
      expect(isPoint(line)).toBe(false);
      expect(isLine(line)).toBe(true);
      expect(isPolygon(line)).toBe(false);
    });

    it('should correctly identify polygons', () => {
      const polygon = createPolygon([
        [52.5, 13.4],
        [52.6, 13.4],
        [52.6, 13.5],
        [52.5, 13.5],
        [52.5, 13.4],
      ]);
      expect(isPoint(polygon)).toBe(false);
      expect(isLine(polygon)).toBe(false);
      expect(isPolygon(polygon)).toBe(true);
    });
  });
});

