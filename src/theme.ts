import { ViewStyle } from 'react-native';

export const colors = {
  bg: '#0A0E14',
  surface: '#121821',
  surfaceAlt: '#1A2330',
  border: '#243042',
  text: '#EAF0F7',
  muted: '#8795A8',
  accent: '#22D3A0',
  accentSoft: 'rgba(34,211,160,0.14)',
  blue: '#4C9AFF',
  amber: '#FFB020',
  red: '#FF4D5E',
  green: '#2ED47A',
};

export const card: ViewStyle = {
  backgroundColor: colors.surface,
  borderRadius: 18,
  borderWidth: 1,
  borderColor: colors.border,
  padding: 16,
};

export const severityColor = (s: number): string => {
  if (s <= 2) return colors.green;
  if (s === 3) return colors.amber;
  return colors.red;
};

export const severityLabel = (s: number): string =>
  (({ 1: 'Minor', 2: 'Low', 3: 'Moderate', 4: 'High', 5: 'Critical' } as Record<number, string>)[s] ?? 'Unknown');

export const classLabel = (c: string): string =>
  c === 'none' ? 'Unidentified' : c.replace('-', ' ');

export const classIcon = (c: string): string => {
  switch (c) {
    case 'pedestrian':
      return '🚶';
    case 'two-wheeler':
      return '🏍️';
    case 'vehicle':
      return '🚗';
    default:
      return '❓';
  }
};

export const timeAgo = (ts: number): string => {
  const s = Math.floor(Date.now() / 1000) - ts;
  if (s < 60) return 'just now';
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
};

export const formatTime = (ts: number): string =>
  new Date(ts * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });