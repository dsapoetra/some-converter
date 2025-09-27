import Converter from './Converter';
import { lengthUnits, LengthUnit } from '@/lib/converters';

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

export default function LengthConverter() {
  return (
    <Converter<LengthUnit>
      title="Length Converter"
      units={lengthUnits}
      conversionFactors={lengthFactors}
      defaultFromUnit="m"
      defaultToUnit="ft"
    />
  );
}
