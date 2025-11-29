# API Documentation

## Feature Management

### Create Feature

```json
POST /features
{
  "geometry": {
    "type": "Point",
    "coordinates": [10.5, 50.5]
  },
  "properties": {
    "name": "Test Point"
  }
}
```

### Get Features

```json
GET /features
Response: FeatureCollection with all features
```

### Delete Feature

```json
DELETE /features/{id}
```

### Export Features

```json
GET /features/export
Response: GeoJSON file download
```

### Import Features

```json
POST /features/import
Body: GeoJSON file
```

## Geocoding

### Search Location

```json
GET /geocode?q=Berlin&limit=5
Response: Array of locations
```

## Demo Script

### Scene 1: Introduction (30s)
Show map loading, title visible

### Scene 2: Drawing Features (2 min)
Demo point, line, polygon drawing

### Scene 3: Search (1 min)
Show geocoding/search functionality

### Scene 4: Export (1 min)
Show feature export as GeoJSON

### Scene 5: Conclusion (1 min)
Summary and call-to-action
