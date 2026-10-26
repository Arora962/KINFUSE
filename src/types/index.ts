export interface Location {
  lat: number;
  lon: number;
  speed_kmph: number;
}

export interface RoadSenseEvent {
  eventId: string;
  timestamp: number;
  severity: number;
  object_class: string;
  distance_cm: number;
  jerk: number;
  location: Location | null;
  place?: string; // demo only: readable location name
}