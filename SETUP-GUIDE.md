# Setup Guide

## Directory Structure

```
satellite-aoi-creator/
├── src/
│   ├── components/        # React components
│   ├── hooks/             # Custom hooks
│   ├── context/           # State management
│   ├── types/             # TypeScript types
│   ├── utils/             # Utilities
│   ├── App.tsx            # Root component
│   └── main.tsx           # Entry point
├── tests/
│   └── e2e/
│       └── playwright.spec.ts
├── public/
│   └── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── playwright.config.ts
└── README.md
```

## Development Workflow

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# In another terminal, run tests
npm run test:e2e

# Check code quality
npm run lint
npm run type-check

# Format code
npm run format
```

## Adding a New Feature

1. Create component in `src/components/`
2. Create hook in `src/hooks/` if needed
3. Add types in `src/types/`
4. Write tests in `tests/e2e/`
5. Update documentation

## Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
git add .
git commit -m "feat: add my feature"

# Push and create PR
git push origin feature/my-feature
```

## Deployment

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm run build
git subtree push --prefix dist origin gh-pages
```

### Docker
```bash
docker build -t satellite-aoi-creator .
docker run -p 3000:3000 satellite-aoi-creator
```

## Performance Optimization

For 1000+ features:
- Use virtual scrolling for feature list
- Implement spatial indexing (RBush)
- Use feature clustering (Leaflet.markercluster)
- Implement web workers for heavy computation

## Scaling Strategy

1. **100-500 features**: Current implementation works well
2. **500-1000 features**: Add virtual scrolling to feature list
3. **1000+ features**: Implement clustering + spatial indexing
4. **Production**: Add backend database + real-time sync

## Documentation

All documentation is in markdown:
- **README.md** - Main documentation
- **QUICK-START.md** - Quick reference
- **SETUP-GUIDE.md** - This file
- **SCHEMA-DOCUMENTATION.md** - Data models
- **API-DOCUMENTATION.md** - API reference

## Support

For issues:
1. Check **QUICK-START.md** troubleshooting
2. Review browser console for errors
3. Check **SETUP-GUIDE.md** for configuration
4. Search existing GitHub issues
