// Type definitions for converter units
export type LengthUnit = 'mm' | 'cm' | 'm' | 'km' | 'in' | 'ft' | 'yd' | 'mi';
export type WeightUnit = 'mg' | 'g' | 'kg' | 'oz' | 'lb' | 'ton';
export type SpeedUnit = 'mps' | 'kmh' | 'mph' | 'knot' | 'fps';
export type TimeUnit = 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year';

export interface ConversionResult {
  value: number;
  unit: string;
}

// Length conversion factors (all to meters)
const lengthFactors: Record<LengthUnit, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mi: 1609.344,
};

// Weight conversion factors (all to grams)
const weightFactors: Record<WeightUnit, number> = {
  mg: 0.001,
  g: 1,
  kg: 1000,
  oz: 28.3495,
  lb: 453.592,
  ton: 1000000,
};

// Speed conversion factors (all to meters per second)
const speedFactors: Record<SpeedUnit, number> = {
  mps: 1,
  kmh: 1 / 3.6,
  mph: 0.44704,
  knot: 0.514444,
  fps: 0.3048,
};

// Time conversion factors (all to seconds)
const timeFactors: Record<TimeUnit, number> = {
  second: 1,
  minute: 60,
  hour: 3600,
  day: 86400,
  week: 604800,
  month: 2629746, // Average month (30.44 days)
  year: 31556952, // Average year (365.24 days)
};

// Generic converter function
function convert<T extends string>(
  value: number,
  fromUnit: T,
  toUnit: T,
  factors: Record<T, number>
): number {
  if (value === 0) return 0;
  if (fromUnit === toUnit) return value;
  
  // Convert to base unit, then to target unit
  const baseValue = value * factors[fromUnit];
  return baseValue / factors[toUnit];
}

// Length converter
export function convertLength(value: number, fromUnit: LengthUnit, toUnit: LengthUnit): number {
  return convert(value, fromUnit, toUnit, lengthFactors);
}

// Weight converter
export function convertWeight(value: number, fromUnit: WeightUnit, toUnit: WeightUnit): number {
  return convert(value, fromUnit, toUnit, weightFactors);
}

// Speed converter
export function convertSpeed(value: number, fromUnit: SpeedUnit, toUnit: SpeedUnit): number {
  return convert(value, fromUnit, toUnit, speedFactors);
}

// Time converter
export function convertTime(value: number, fromUnit: TimeUnit, toUnit: TimeUnit): number {
  return convert(value, fromUnit, toUnit, timeFactors);
}

// Unit display names
export const lengthUnits: Record<LengthUnit, string> = {
  mm: 'Millimeters',
  cm: 'Centimeters',
  m: 'Meters',
  km: 'Kilometers',
  in: 'Inches',
  ft: 'Feet',
  yd: 'Yards',
  mi: 'Miles',
};

export const weightUnits: Record<WeightUnit, string> = {
  mg: 'Milligrams',
  g: 'Grams',
  kg: 'Kilograms',
  oz: 'Ounces',
  lb: 'Pounds',
  ton: 'Tons',
};

export const speedUnits: Record<SpeedUnit, string> = {
  mps: 'Meters/Second',
  kmh: 'Kilometers/Hour',
  mph: 'Miles/Hour',
  knot: 'Knots',
  fps: 'Feet/Second',
};

export const timeUnits: Record<TimeUnit, string> = {
  second: 'Seconds',
  minute: 'Minutes',
  hour: 'Hours',
  day: 'Days',
  week: 'Weeks',
  month: 'Months',
  year: 'Years',
};

// Helper function to format numbers with appropriate precision
export function formatNumber(value: number): string {
  if (value === 0) return '0';
  
  // For very small numbers, use scientific notation
  if (Math.abs(value) < 0.001) {
    return value.toExponential(3);
  }
  
  // For very large numbers, use scientific notation
  if (Math.abs(value) > 1000000) {
    return value.toExponential(3);
  }
  
  // For normal numbers, use appropriate decimal places
  if (Math.abs(value) >= 1) {
    return value.toFixed(Math.max(0, 6 - Math.floor(Math.log10(Math.abs(value)))));
  } else {
    return value.toFixed(6);
  }
}
