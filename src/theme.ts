import { useColorScheme, ViewStyle } from 'react-native';
import type { IconName } from './components/Icon';

const light = {
  bg: '#F3F4F6',
  surface: '#FFFFFF',
  surfaceAlt: '#F0F2F5',
  border: '#E3E6EB',
  text: '#12161C',
  muted: '#667085',
  accent: '#2457E6',
  accentSoft: 'rgba(36,87,230,0.10)',
  onAccent: '#FFFFFF',
  green: '#12A150',
  amber: '#D98A00',
  red: '#D92D3A',
};

export type Palette = typeof light;

const dark: Palette = {
  bg: '#0E1114',
  surface: '#161A1F',
  surfaceAlt: '#1E242B',
  border: '#2A313A',
  text: '#E9EDF2',
  muted: '#8B95A3',
  accent: '#6C95FF',
  accentSoft: 'rgba(108,149,255,0.16)',
  onAccent: '#0B1020',
  green: '#34C77B',
  amber: '#F5A524',
  red: '#F2555F',
};

// Follows the phone's system light/dark setting automatically
export const useTheme = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  return { colors: isDark ? dark : light, isDark };
};

export const cardStyle = (c: Palette): ViewStyle => ({
  backgroundColor: c.surface,
  borderRadius: 14,
  borderWidth: 1,
  borderColor: c.border,
  padding: 16,
});

export const severityColor = (s: number, c: Palette): string => {
  if (s <= 2) return c.green;
  if (s === 3) return c.amber;
  return c.red;
};

export const severityLabel = (s: number): string =>
  (({ 1: 'Minor', 2: 'Low', 3: 'Moderate', 4: 'High', 5: 'Critical' } as Record<number, string>)[s] ?? 'Unknown');

export const classLabel = (c: string): string =>
  c === 'none' ? 'Unidentified' : c.replace('-', ' ');

export const classIcon = (c: string): IconName => {
  switch (c) {
    case 'pedestrian':
      return 'user';
    case 'two-wheeler':
      return 'bike';
    case 'vehicle':
      return 'car';
    default:
      return 'help';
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