import type { ScreenSizeType } from './hooks/useLayoutHook';

export const KEY = 'memory-game-id';

export const GAME_MAX_WIDTH = 1080;

export const CARD_WIDTH = 100;
export const CARD_HEIGHT = 150;
export const CARD_GAP = 20;
export const CARD_WIDTH_WITH_GAP = CARD_WIDTH + CARD_GAP;

export const DEF_FLIP_BACK_DELAY_MS = 1000;

export const DEF_PAIRS = 12;
export const MIN_PAIRS = 4;
export const MAX_PAIRS = 36;

export const DEF_COUNTDOWN = 60;
export const MIN_COUNTDOWN_SECONDS = 1;
export const MAX_COUNTDOWN_SECONDS = 9999;

export const screenSizes: Record<ScreenSizeType, number> = {
    xl: 1280,
    l: 860,
    m: 640,
    s: 480,
};

export const customColors = {
    white: '#FFFFFF',
    black: '#000000',
    red: '#FF3F56',
    grayDark: '#AAAAAA',
    grayLight: '#F5F5F5',
    grayMedium: '#D5D5D5',
    greenLight: '#EBF5F3',
    greenDark: '#B6E9DE',
    linearCard: 'linear-gradient(180deg, rgba(220,220,220,0.1) 0%, rgba(223,190,156,0.1) 100%)',
};

export type CustomColorVariants = keyof typeof customColors;
