# Keyboard Tester

A modern, interactive keyboard testing application built with SvelteKit. Test your physical keyboard functionality with a beautiful, realistic visual keyboard interface.

## Features

- **Multiple Keyboard Layouts**: Support for various keyboard layouts including ANSI 104, ISO 105, 60% keyboards, and more
- **Real-time Testing**: Visual feedback shows which keys are pressed and tested
- **Progress Tracking**: Visual progress bar showing testing completion

## Getting Started

### Prerequisites

- Node.js 18+
- npm, pnpm, or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd keyboard-tester
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Select Layout**: Choose your keyboard layout from the dropdown
2. **Start Testing**: Click on the keyboard area to focus it
3. **Press Keys**: Use your physical keyboard to test keys
4. **Visual Feedback**:
   - Blue highlight: Key is currently pressed
   - Green highlight: Key has been tested
   - Progress bar shows completion percentage
5. **Reset**: Use the "Reset Test" button to clear all tested keys

## Development

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```
