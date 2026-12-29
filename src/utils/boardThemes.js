export const BOARD_THEME_STORAGE_KEY = 'schach_v4_board_theme';
export const LEGACY_OPENINGS_THEME_KEY = 'uom_board_theme_v1';

const LIGHT_GRAIN =
  'repeating-linear-gradient(12deg, rgba(120, 74, 30, 0.03) 0px, rgba(120, 74, 30, 0.03) 2px, transparent 2px, transparent 7px), linear-gradient(135deg, rgba(255, 255, 255, 0.14) 0%, rgba(120, 72, 24, 0.06) 100%)';

const DARK_GRAIN =
  'repeating-linear-gradient(12deg, rgba(35, 16, 4, 0.06) 0px, rgba(35, 16, 4, 0.06) 2px, transparent 2px, transparent 8px), linear-gradient(135deg, rgba(255, 232, 198, 0.06) 0%, rgba(28, 12, 3, 0.14) 100%)';

export const BOARD_THEMES = {
  walnut: {
    id: 'walnut',
    name: 'Walnuss',
    subtitle: 'Klassisches Turnier-Holz',
    lightColor: '#f0d9b5',
    darkColor: '#b58863',
    lightSquareStyle: { backgroundColor: '#f0d9b5', backgroundImage: LIGHT_GRAIN },
    darkSquareStyle: { backgroundColor: '#b58863', backgroundImage: DARK_GRAIN },
    frameStyle: {
      background: 'linear-gradient(145deg, #543620 0%, #2c1a0e 52%, #422816 100%)',
      boxShadow:
        '0 22px 50px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 224, 178, 0.22), inset 0 -1px 0 rgba(0, 0, 0, 0.55)'
    },
    lightNotationColor: '#8c6239',
    darkNotationColor: '#f3e2c7'
  },
  oak: {
    id: 'oak',
    name: 'Honig-Eiche',
    subtitle: 'Warmes helles Holz',
    lightColor: '#f4e6cc',
    darkColor: '#c59259',
    lightSquareStyle: { backgroundColor: '#f4e6cc', backgroundImage: LIGHT_GRAIN },
    darkSquareStyle: { backgroundColor: '#c59259', backgroundImage: DARK_GRAIN },
    frameStyle: {
      background: 'linear-gradient(145deg, #694322 0%, #3a2310 52%, #523217 100%)',
      boxShadow:
        '0 22px 50px rgba(0, 0, 0, 0.58), inset 0 1px 0 rgba(255, 232, 190, 0.25), inset 0 -1px 0 rgba(0, 0, 0, 0.5)'
    },
    lightNotationColor: '#916332',
    darkNotationColor: '#f7ebd5'
  },
  mahogany: {
    id: 'mahogany',
    name: 'Mahagoni',
    subtitle: 'Tiefes Edelholz',
    lightColor: '#ebd4b2',
    darkColor: '#8d5336',
    lightSquareStyle: { backgroundColor: '#ebd4b2', backgroundImage: LIGHT_GRAIN },
    darkSquareStyle: { backgroundColor: '#8d5336', backgroundImage: DARK_GRAIN },
    frameStyle: {
      background: 'linear-gradient(145deg, #472115 0%, #220e08 52%, #38180f 100%)',
      boxShadow:
        '0 22px 50px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 210, 175, 0.2), inset 0 -1px 0 rgba(0, 0, 0, 0.6)'
    },
    lightNotationColor: '#763e24',
    darkNotationColor: '#f2dfc2'
  },
  olive: {
    id: 'olive',
    name: 'Olivenholz',
    subtitle: 'Mediterran & kontrastreich',
    lightColor: '#ece1c6',
    darkColor: '#8f784c',
    lightSquareStyle: { backgroundColor: '#ece1c6', backgroundImage: LIGHT_GRAIN },
    darkSquareStyle: { backgroundColor: '#8f784c', backgroundImage: DARK_GRAIN },
    frameStyle: {
      background: 'linear-gradient(145deg, #453924 0%, #231d12 52%, #362c1b 100%)',
      boxShadow:
        '0 22px 50px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(246, 229, 186, 0.2), inset 0 -1px 0 rgba(0, 0, 0, 0.55)'
    },
    lightNotationColor: '#6d5a34',
    darkNotationColor: '#f2e8cf'
  },
  slate: {
    id: 'slate',
    name: 'Schiefer-Modern',
    subtitle: 'Kühles Turnier-Schiefer',
    lightColor: '#e2e8f0',
    darkColor: '#64748b',
    lightSquareStyle: { backgroundColor: '#e2e8f0' },
    darkSquareStyle: { backgroundColor: '#64748b' },
    frameStyle: {
      background: 'linear-gradient(145deg, #334155 0%, #1e293b 55%, #0f172a 100%)',
      boxShadow:
        '0 22px 50px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(226, 232, 240, 0.18), inset 0 -1px 0 rgba(0, 0, 0, 0.6)',
      borderColor: 'rgba(148, 163, 184, 0.3)'
    },
    lightNotationColor: '#475569',
    darkNotationColor: '#e2e8f0'
  }
};

export const BOARD_THEME_LIST = Object.values(BOARD_THEMES);

export const getBoardTheme = (id) => BOARD_THEMES[id] || BOARD_THEMES.walnut;
