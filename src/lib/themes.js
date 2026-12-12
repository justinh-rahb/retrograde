// Stable IDs are persisted in each printer's Moonraker settings.
export const THEMES = [
    { id: 'retro', name: 'Retro', subtitle: 'The original', description: 'Phosphor green, tactile controls and CRT scanlines.', colors: ['#00ff00', '#ff6600', '#1a1a1a'] },
    { id: 'flight', name: 'Flight', subtitle: 'Everyday operations', description: 'Quiet green instrumentation with a compact, technical layout.', colors: ['#85e7a3', '#e2944e', '#101914'] },
    { id: 'eva-original', name: 'Evangelion', subtitle: 'Original', description: 'Amber command panels, condensed typography and hard-edged instrumentation.', colors: ['#f6a24b', '#ff5148', '#84f2bf'] },
    { id: 'eva-modern', name: 'Evangelion', subtitle: 'Modern', description: 'Charcoal surfaces, precise type and restrained signal colours.', colors: ['#ece9e4', '#c1b7fa', '#e4c776'] },
];
export const isTheme = id => THEMES.some(theme => theme.id === id);
export const DEFAULT_THEME = typeof __APP_THEME__ !== 'undefined' && isTheme(__APP_THEME__) ? __APP_THEME__ : 'flight';
export const resolveTheme = appearance => isTheme(appearance?.theme) ? appearance.theme : DEFAULT_THEME;

export const usesInstruments = appearance => resolveTheme(appearance).startsWith('eva-');
