# Universal Converter

A comprehensive unit conversion application built with Next.js, TypeScript, and Tailwind CSS. Convert between different units of measurement including length, weight, speed, and time.

## Features

### 🔧 Four Converter Types

1. **Length Converter**
   - Millimeters, Centimeters, Meters, Kilometers
   - Inches, Feet, Yards, Miles

2. **Weight Converter**
   - Milligrams, Grams, Kilograms, Tons
   - Ounces, Pounds

3. **Speed Converter**
   - Meters/Second, Kilometers/Hour, Miles/Hour
   - Knots, Feet/Second

4. **Time Converter**
   - Seconds, Minutes, Hours, Days
   - Weeks, Months, Years

### ✨ Key Features

- **Real-time conversion** - Results update as you type
- **Swap units** - Easily switch between from/to units
- **Smart number formatting** - Automatic precision and scientific notation for very large/small numbers
- **Responsive design** - Works on desktop and mobile devices
- **Dark mode support** - Automatic theme detection
- **Type-safe** - Built with TypeScript for reliability

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd some-converter
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint
- `npm test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode

## Testing

The application includes comprehensive unit tests for all conversion functions:

```bash
npm test
```

Tests cover:
- Conversion accuracy for all unit types
- Edge cases (zero values, same unit conversions)
- Number formatting functionality

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main converter page
├── components/            # React components
│   ├── Converter.tsx      # Generic converter component
│   ├── LengthConverter.tsx
│   ├── WeightConverter.tsx
│   ├── SpeedConverter.tsx
│   └── TimeConverter.tsx
└── lib/                   # Utility functions
    ├── converters.ts      # Conversion logic and types
    └── __tests__/         # Test files
        └── converters.test.ts
```

## Technology Stack

- **Framework**: Next.js 15.5.4 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Testing**: Jest with Testing Library
- **Build Tool**: Turbopack
- **Fonts**: Geist Sans & Geist Mono

## Conversion Accuracy

All conversions use precise conversion factors:
- Length conversions are based on the international meter
- Weight conversions use exact gram-based factors
- Speed conversions account for precise m/s relationships
- Time conversions use standard calendar averages (365.24 days/year, 30.44 days/month)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
