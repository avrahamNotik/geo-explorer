export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export type GeoFeatureType = "Point" | "LineString" | "Polygon";

export type Position = [longitude: number, latitude: number];

export interface GeoFeature {
  id: string;
  type: GeoFeatureType;
  coordinates: Position | Position[] | Position[][];
  properties: Record<string, unknown>;
}
