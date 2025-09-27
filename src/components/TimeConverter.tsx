import Converter from './Converter';
import { timeUnits, TimeUnit } from '@/lib/converters';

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

export default function TimeConverter() {
  return (
    <Converter<TimeUnit>
      title="Time Converter"
      units={timeUnits}
      conversionFactors={timeFactors}
      defaultFromUnit="second"
      defaultToUnit="year"
    />
  );
}
