export const VIBES = {
  mint: {
    id: 'mint',
    label: 'Obsidian Mint',
    swatch: '#2ef2a0',
    dark: {
      accent: '#2ef2a0',
      secondary: '#ff7b39',
      hover: '#6effc2',
      soft: 'rgba(46, 242, 160, 0.12)',
      secondarySoft: 'rgba(255, 123, 57, 0.14)',
      buttonText: '#06120c',
    },
    light: {
      accent: '#047857',
      secondary: '#c2410c',
      hover: '#065f46',
      soft: '#e6f4ef',
      secondarySoft: '#fff0e8',
      buttonText: '#ffffff',
    },
  },
  volt: {
    id: 'volt',
    label: 'Volt & Rose',
    swatch: '#a3e635',
    dark: {
      accent: '#bef264',
      secondary: '#fb7185',
      hover: '#d9f99d',
      soft: 'rgba(190, 242, 100, 0.13)',
      secondarySoft: 'rgba(251, 113, 133, 0.14)',
      buttonText: '#0a1204',
    },
    light: {
      accent: '#4d7c0f',
      secondary: '#be123c',
      hover: '#3f6212',
      soft: '#eef7dc',
      secondarySoft: '#ffe9ee',
      buttonText: '#ffffff',
    },
  },
  solar: {
    id: 'solar',
    label: 'Solar Crimson',
    swatch: '#fbbf24',
    dark: {
      accent: '#fbbf24',
      secondary: '#f43f5e',
      hover: '#fcd34d',
      soft: 'rgba(251, 191, 36, 0.13)',
      secondarySoft: 'rgba(244, 63, 94, 0.14)',
      buttonText: '#140e02',
    },
    light: {
      accent: '#b45309',
      secondary: '#be123c',
      hover: '#92400e',
      soft: '#fef3c7',
      secondarySoft: '#ffe4e6',
      buttonText: '#ffffff',
    },
  },
  arctic: {
    id: 'arctic',
    label: 'Titanium Ice',
    swatch: '#e2e8f0',
    dark: {
      accent: '#e2e8f0',
      secondary: '#38bdf8',
      hover: '#ffffff',
      soft: 'rgba(226, 232, 240, 0.12)',
      secondarySoft: 'rgba(56, 189, 248, 0.14)',
      buttonText: '#090b0a',
    },
    light: {
      accent: '#0f172a',
      secondary: '#0284c7',
      hover: '#1e293b',
      soft: '#e2e8f0',
      secondarySoft: '#e0f2fe',
      buttonText: '#ffffff',
    },
  },
};

export function applyVibeTheme(vibeId, theme) {
  if (typeof document === 'undefined') return;
  const vibe = VIBES[vibeId] || VIBES.mint;
  const palette = theme === 'light' ? vibe.light : vibe.dark;
  const root = document.documentElement;
  root.style.setProperty('--accent-color', palette.accent);
  root.style.setProperty('--accent-secondary', palette.secondary);
  root.style.setProperty('--accent-hover', palette.hover);
  root.style.setProperty('--accent-soft', palette.soft);
  root.style.setProperty('--secondary-soft', palette.secondarySoft);
  root.style.setProperty('--button-primary-text', palette.buttonText);
  root.style.setProperty('--status-good', palette.accent);
  root.style.setProperty('--status-warn', palette.secondary);
}
