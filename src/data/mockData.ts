import { RoadSenseEvent } from '../types';
import type { IconName } from '../components/Icon';

const now = () => Math.floor(Date.now() / 1000);
const ago = (min: number) => now() - min * 60;

export const MOCK_EVENTS: RoadSenseEvent[] = [
  { eventId: 'a1f3c9d2-0001', timestamp: ago(2), severity: 4, object_class: 'pedestrian', distance_cm: 18.4, jerk: 21.7, place: 'MG Road', location: { lat: 12.9756, lon: 77.6068, speed_kmph: 32.5 } },
  { eventId: 'b7e41a55-0002', timestamp: ago(11), severity: 2, object_class: 'two-wheeler', distance_cm: 41.2, jerk: 9.3, place: 'Indiranagar', location: { lat: 12.9784, lon: 77.6408, speed_kmph: 24.1 } },
  { eventId: 'c92d0b7e-0003', timestamp: ago(26), severity: 5, object_class: 'vehicle', distance_cm: 9.6, jerk: 31.4, place: 'Silk Board', location: { lat: 12.9177, lon: 77.6233, speed_kmph: 38.9 } },
  { eventId: 'd04ac6f1-0004', timestamp: ago(44), severity: 3, object_class: 'pedestrian', distance_cm: 27.8, jerk: 15.2, place: 'Koramangala', location: { lat: 12.9352, lon: 77.6245, speed_kmph: 19.7 } },
  { eventId: 'e55b19a3-0005', timestamp: ago(63), severity: 1, object_class: 'none', distance_cm: 48.9, jerk: 6.1, place: 'Jayanagar', location: { lat: 12.925, lon: 77.5938, speed_kmph: 15.3 } },
  { eventId: 'f6c8d2e0-0006', timestamp: ago(95), severity: 4, object_class: 'two-wheeler', distance_cm: 14.3, jerk: 24.8, place: 'Silk Board', location: { lat: 12.9181, lon: 77.6241, speed_kmph: 35.2 } },
  { eventId: '17a0be94-0007', timestamp: ago(130), severity: 3, object_class: 'vehicle', distance_cm: 22.1, jerk: 17.9, place: 'Hebbal', location: { lat: 13.0358, lon: 77.597, speed_kmph: 41.0 } },
  { eventId: '28b3c7d5-0008', timestamp: ago(180), severity: 2, object_class: 'pedestrian', distance_cm: 36.5, jerk: 10.4, place: 'MG Road', location: { lat: 12.9749, lon: 77.6055, speed_kmph: 21.8 } },
  { eventId: '39d4e8a6-0009', timestamp: ago(260), severity: 5, object_class: 'pedestrian', distance_cm: 7.9, jerk: 33.6, place: 'Majestic', location: { lat: 12.9767, lon: 77.5713, speed_kmph: 29.4 } },
  { eventId: '4ae5f9b7-0010', timestamp: ago(340), severity: 3, object_class: 'two-wheeler', distance_cm: 25.0, jerk: 14.7, place: 'Marathahalli', location: { lat: 12.9569, lon: 77.7011, speed_kmph: 33.6 } },
  { eventId: '5bf60ac8-0011', timestamp: ago(480), severity: 1, object_class: 'vehicle', distance_cm: 45.3, jerk: 5.8, place: 'Indiranagar', location: null },
  { eventId: '6c071bd9-0012', timestamp: ago(720), severity: 4, object_class: 'vehicle', distance_cm: 16.7, jerk: 22.9, place: 'Koramangala', location: { lat: 12.9361, lon: 77.6231, speed_kmph: 36.4 } },
];

const PLACES = [
  { name: 'MG Road', lat: 12.9756, lon: 77.6068 },
  { name: 'Silk Board', lat: 12.9177, lon: 77.6233 },
  { name: 'Indiranagar', lat: 12.9784, lon: 77.6408 },
  { name: 'Koramangala', lat: 12.9352, lon: 77.6245 },
  { name: 'Hebbal', lat: 13.0358, lon: 77.597 },
  { name: 'Majestic', lat: 12.9767, lon: 77.5713 },
];

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

// Replaces POST /api/simulate (same logic as your backend, but local)
export const createSimulatedEvent = (): RoadSenseEvent => {
  const classes = ['pedestrian', 'two-wheeler', 'vehicle', 'none'];
  const p = PLACES[Math.floor(Math.random() * PLACES.length)];
  const hasGps = Math.random() > 0.15;
  return {
    eventId: `sim-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    timestamp: now(),
    severity: Math.floor(Math.random() * 5) + 1,
    object_class: classes[Math.floor(Math.random() * classes.length)],
    distance_cm: parseFloat(rand(5, 50).toFixed(1)),
    jerk: parseFloat(rand(5, 33).toFixed(1)),
    place: hasGps ? p.name : undefined,
    location: hasGps
      ? {
          lat: parseFloat((p.lat + (Math.random() - 0.5) * 0.004).toFixed(4)),
          lon: parseFloat((p.lon + (Math.random() - 0.5) * 0.004).toFixed(4)),
          speed_kmph: parseFloat(rand(10, 45).toFixed(1)),
        }
      : null,
  };
};

// Hardcoded weekly chart for Insights screen
export const WEEKLY = [
  { d: 'Mon', n: 9 },
  { d: 'Tue', n: 6 },
  { d: 'Wed', n: 11 },
  { d: 'Thu', n: 7 },
  { d: 'Fri', n: 14 },
  { d: 'Sat', n: 5 },
  { d: 'Sun', n: 3 },
];

// Hardcoded device info for Device screen (sample values)
export const MOCK_DEVICE: {
  name: string;
  id: string;
  battery: number;
  lastSync: string;
  sensors: { name: string; detail: string; icon: IconName; value: string }[];
} = {
  name: 'RoadSense Node',
  id: 'RS-001',
  battery: 87,
  lastSync: 'just now',
  sensors: [
    { name: 'Distance Sensor', detail: 'Obstacle ranging', icon: 'crosshair', value: 'Simulated' },
    { name: 'Motion Sensor (IMU)', detail: 'Jerk / braking detection', icon: 'activity', value: 'Simulated' },
    { name: 'GPS Module', detail: 'Location & speed', icon: 'navigation', value: 'Simulated' },
    { name: 'Wireless Link', detail: 'Device to cloud', icon: 'wifi', value: 'Simulated' },
  ],
};