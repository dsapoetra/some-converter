import Converter from './Converter';
import { weightUnits, WeightUnit } from '@/lib/converters';

// Weight conversion factors (all to grams)
const weightFactors: Record<WeightUnit, number> = {
  mg: 0.001,
  g: 1,
  kg: 1000,
  oz: 28.3495,
  lb: 453.592,
  ton: 1000000,
};

export default function WeightConverter() {
  return (
    <Converter<WeightUnit>
      title="Weight Converter"
      units={weightUnits}
      conversionFactors={weightFactors}
      defaultFromUnit="kg"
      defaultToUnit="lb"
    />
  );
}
