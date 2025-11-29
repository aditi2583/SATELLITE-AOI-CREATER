# Data Schema Documentation

## Feature Model (GeoJSON)

```typescript
interface Feature {
  id: string;                    // UUID
  type: 'Feature';
  geometry: {
    type: 'Point' | 'LineString' | 'Polygon';
    coordinates: number[] | number[][];
  };
  properties: {
    name?: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
    visible: boolean;
    color?: string;
    area?: number;
  };
}
```

## LocalStorage Structure

### `aoi_features`
Stores all drawn features as GeoJSON FeatureCollection.

### `aoi_settings`
Stores user preferences:
- Layer opacity
- Map center and zoom
- UI preferences

## WMS Layer

URL: `https://www.wms.nrw.de/geobasis/wms_nw_dop`

Parameters:
- Layer: `WMS_NW_DOP`
- Format: `image/jpeg`
- CRS: `EPSG:4326`

## Coordinates

All coordinates use [longitude, latitude] format (GeoJSON standard).

Example: Berlin = [13.405, 52.52]

## Storage Limits

- Max size: ~5MB
- Typical feature: 1-5KB
- Capacity: ~1000-5000 features

## Future Database Schema

```sql
CREATE TABLE features (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  geom GEOMETRY(GEOMETRY, 4326),
  properties JSONB,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

CREATE INDEX idx_features_geom ON features USING GIST(geom);
```
