'use client';

import { useState, useEffect } from 'react';

interface ConverterProps<T extends string> {
  title: string;
  units: Record<T, string>;
  conversionFactors: Record<T, number>;
  defaultFromUnit: T;
  defaultToUnit: T;
}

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

// Helper function to format numbers with appropriate precision
function formatNumber(value: number): string {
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

export default function Converter<T extends string>({
  title,
  units,
  conversionFactors,
  defaultFromUnit,
  defaultToUnit,
}: ConverterProps<T>) {
  const [inputValue, setInputValue] = useState<string>('1');
  const [fromUnit, setFromUnit] = useState<T>(defaultFromUnit);
  const [toUnit, setToUnit] = useState<T>(defaultToUnit);
  const [result, setResult] = useState<string>('');

  const unitKeys = Object.keys(units) as T[];

  useEffect(() => {
    const numValue = parseFloat(inputValue);
    if (!isNaN(numValue)) {
      const converted = convert(numValue, fromUnit, toUnit, conversionFactors);
      setResult(formatNumber(converted));
    } else {
      setResult('');
    }
  }, [inputValue, fromUnit, toUnit, conversionFactors]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleFromUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFromUnit(e.target.value as T);
  };

  const handleToUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setToUnit(e.target.value as T);
  };

  const swapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
        {title}
      </h2>
      
      <div className="space-y-4">
        {/* Input Section */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            From:
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={handleInputChange}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              placeholder="Enter value"
            />
            <select
              value={fromUnit}
              onChange={handleFromUnitChange}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {unitKeys.map((unit) => (
                <option key={unit} value={unit}>
                  {units[unit]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={swapUnits}
            className="p-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 transition-colors"
            title="Swap units"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
              />
            </svg>
          </button>
        </div>

        {/* Output Section */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            To:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={result}
              readOnly
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-gray-50 dark:bg-gray-600 text-gray-900 dark:text-white"
              placeholder="Result"
            />
            <select
              value={toUnit}
              onChange={handleToUnitChange}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {unitKeys.map((unit) => (
                <option key={unit} value={unit}>
                  {units[unit]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
