import type { ScreenSizeType } from '../hooks/useLayoutHook';

export const calcResponsiveLayout = (screenSize: ScreenSizeType) => {
    switch (screenSize) {
        case 'xl':
            return { columns: 8, paddingY: 75, borderRadius: 50, gap: 20 };
        case 'l':
            return { columns: 6, paddingY: 50 };
        case 'm':
            return { columns: 4, paddingY: 50 };
        case 's':
            return { columns: 3, paddingY: 50 };
        default:
            return { columns: 4, paddingY: 35 };
    }
};
