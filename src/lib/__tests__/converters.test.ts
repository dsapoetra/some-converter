import {
  convertLength,
  convertWeight,
  convertSpeed,
  convertTime,
  formatNumber,
} from '../converters';

describe('Converter Functions', () => {
  describe('convertLength', () => {
    test('converts meters to feet correctly', () => {
      const result = convertLength(1, 'm', 'ft');
      expect(result).toBeCloseTo(3.28084, 4);
    });

    test('converts kilometers to miles correctly', () => {
      const result = convertLength(1, 'km', 'mi');
      expect(result).toBeCloseTo(0.621371, 4);
    });

    test('converts same unit returns same value', () => {
      const result = convertLength(5, 'm', 'm');
      expect(result).toBe(5);
    });

    test('converts zero returns zero', () => {
      const result = convertLength(0, 'km', 'mi');
      expect(result).toBe(0);
    });
  });

  describe('convertWeight', () => {
    test('converts kilograms to pounds correctly', () => {
      const result = convertWeight(1, 'kg', 'lb');
      expect(result).toBeCloseTo(2.20462, 4);
    });

    test('converts grams to ounces correctly', () => {
      const result = convertWeight(100, 'g', 'oz');
      expect(result).toBeCloseTo(3.5274, 4);
    });
  });

  describe('convertSpeed', () => {
    test('converts km/h to mph correctly', () => {
      const result = convertSpeed(100, 'kmh', 'mph');
      expect(result).toBeCloseTo(62.1371, 4);
    });

    test('converts m/s to km/h correctly', () => {
      const result = convertSpeed(10, 'mps', 'kmh');
      expect(result).toBeCloseTo(36, 4);
    });
  });

  describe('convertTime', () => {
    test('converts hours to minutes correctly', () => {
      const result = convertTime(1, 'hour', 'minute');
      expect(result).toBe(60);
    });

    test('converts days to hours correctly', () => {
      const result = convertTime(1, 'day', 'hour');
      expect(result).toBe(24);
    });

    test('converts seconds to years correctly', () => {
      const result = convertTime(31556952, 'second', 'year');
      expect(result).toBeCloseTo(1, 4);
    });
  });

  describe('formatNumber', () => {
    test('formats zero correctly', () => {
      expect(formatNumber(0)).toBe('0');
    });

    test('formats small numbers with scientific notation', () => {
      expect(formatNumber(0.0001)).toBe('1.000e-4');
    });

    test('formats large numbers with scientific notation', () => {
      expect(formatNumber(1000001)).toBe('1.000e+6');
    });

    test('formats normal numbers with appropriate precision', () => {
      expect(formatNumber(123.456789)).toBe('123.4568');
    });

    test('formats numbers less than 1 with fixed precision', () => {
      expect(formatNumber(0.123456)).toBe('0.123456');
    });
  });
});
