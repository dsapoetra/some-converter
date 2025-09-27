import Converter from './Converter';
import { speedUnits, SpeedUnit } from '@/lib/converters';

// Speed conversion factors (all to meters per second)
const speedFactors: Record<SpeedUnit, number> = {
  mps: 1,
  kmh: 1 / 3.6,
  mph: 0.44704,
  knot: 0.514444,
  fps: 0.3048,
};

export default function SpeedConverter() {
  return (
    <Converter<SpeedUnit>
      title="Speed Converter"
      units={speedUnits}
      conversionFactors={speedFactors}
      defaultFromUnit="kmh"
      defaultToUnit="mph"
    />
  );
}
