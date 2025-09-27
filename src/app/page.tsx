import LengthConverter from '@/components/LengthConverter';
import WeightConverter from '@/components/WeightConverter';
import SpeedConverter from '@/components/SpeedConverter';
import TimeConverter from '@/components/TimeConverter';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Universal Converter
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Convert between different units of measurement with ease
          </p>
        </div>

        {/* Converter Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <LengthConverter />
          <WeightConverter />
          <SpeedConverter />
          <TimeConverter />
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-500 dark:text-gray-400">
          <p className="text-sm">
            Built with Next.js, TypeScript, and Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}
