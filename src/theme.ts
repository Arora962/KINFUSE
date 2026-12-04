
import { useColorScheme, ViewStyle } from 'react-native';
import type { IconName } from './components/Icon';

const light = {
  bg: '#EDF3F8',
  surface: '#FFFFFF',
  surfaceAlt: '#E3EDF5',
  border: '#D1DFEB',
  text: '#0B1726',
  muted: '#52677D',
  accent: '#007CA8',
  accentSoft: 'rgba(0,124,168,0.10)',
  onAccent: '#FFFFFF',
  brandWarm: '#D95717',
  green: '#12834E',
  amber: '#B66B00',
  red: '#D92D3A',
};

export type Palette = typeof light;

const dark: Palette = {
  bg: '#0B1726',
  surface: '#13263A',
  surfaceAlt: '#1B3047',
  border: '#28435C',
  text: '#EAF3FC',
  muted: '#9BAFC5',
  accent: '#60D9FF',
  accentSoft: 'rgba(96,217,255,0.12)',
  onAccent: '#0B1726',
  brandWarm: '#FF803D',
  green: '#51D99B',
  amber: '#FFB454',
  red: '#FF626E',
};

// Follow the phone's system appearance.
export const useTheme = () => {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return {
    colors: isDark ? dark : light,
    isDark,
  };
};

export const cardStyle = (c: Palette): ViewStyle => ({
  backgroundColor: c.surface,
  borderRadius: 14,
  borderWidth: 1,
  borderColor: c.border,
  padding: 16,
});

export const severityColor = (
  s: number,
  c: Palette,
): string => {
  if (s <= 2) return c.green;
  if (s === 3) return c.amber;
  return c.red;
};

export const severityLabel = (s: number): string =>
  ({
    1: 'Minor',
    2: 'Low',
    3: 'Moderate',
    4: 'High',
    5: 'Critical',
  } as Record<number, string>)[s] ?? 'Unknown';

export const classLabel = (c: string): string =>
  c === 'none'
    ? 'Unidentified'
    : c.replace('-', ' ');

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
  new Date(ts * 1000).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
