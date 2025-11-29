# Quick Start Guide

## Installation (2 minutes)

```bash
npm install
npm run dev
```

Open browser: `http://localhost:5173`

## Common Commands

```bash
npm run dev           # Development server
npm run build         # Production build
npm run test:e2e      # Run tests
npm run lint          # Check code quality
npm run format        # Format code
```

## Features

- 🗺️ **Map**: Real satellite imagery
- 📍 **Drawing**: Point, Line, Polygon, Rectangle tools
- 🔍 **Search**: Location search (Nominatim)
- 💾 **Save**: Auto-saves to browser storage
- 📤 **Export**: Download as GeoJSON
- 📱 **Responsive**: Works on desktop, tablet, mobile

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| P | Point tool |
| L | Line tool |
| G | Polygon tool |
| R | Rectangle tool |
| C | Clear all |
| Esc | Cancel |

## Troubleshooting

**"npm not found"** - Install Node.js 18+
**"Port 5173 in use"** - Use `npm run dev -- --port 3000`
**"Map not loading"** - Check browser console for errors
**"Tests fail"** - Run `npm run test:e2e:debug`

## Documentation

- **README.md** - Full documentation
- **SETUP-GUIDE.md** - Repository structure
- **API-DOCUMENTATION.md** - API reference
- **SCHEMA-DOCUMENTATION.md** - Data models

## Next Steps

1. Explore the app at `http://localhost:5173`
2. Read **README.md** for architecture details
3. Run tests: `npm run test:e2e`
4. Read **SETUP-GUIDE.md** to understand the codebase
