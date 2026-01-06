# DocGenie - Documentation Generator

A React application for creating beautiful, step-by-step technical documentation from screen recordings.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in the terminal).

### Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── App.jsx                    # Main application component
├── index.js                   # Entry point
├── components/
│   ├── common/               # Reusable UI components
│   ├── layout/               # Layout components
│   ├── landing/              # Landing page components
│   ├── dashboard/            # Dashboard components
│   ├── document/             # Document view components
│   └── modals/               # Modal components
├── data/                     # Mock data
└── styles/                   # Style constants
```

## Features

- Landing page with hero, features, and pricing sections
- User authentication (signup/login modals)
- Dashboard with document management
- Document capture and generation workflow
- Step-by-step document viewer

## Tech Stack

- React 18
- Vite
- Tailwind CSS (via classes)
- Lucide React (icons)

