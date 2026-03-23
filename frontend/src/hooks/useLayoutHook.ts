import React from 'react';
import { screenSizes } from '../constants';

export type ScreenSizeType = 'xl' | 'l' | 'm' | 's';

const useLayoutHook = () => {
    const [screenSize, setScreenSize] = React.useState<ScreenSizeType>('l');

    React.useEffect(() => {
        const getScreenSize = (width: number): ScreenSizeType => {
            if (width >= screenSizes.xl) return 'xl';
            if (width >= screenSizes.l) return 'l';
            if (width >= screenSizes.m) return 'm';
            return 's';
        };

        const handleResize = () => {
            const newSize = getScreenSize(window.innerWidth);
            setScreenSize((prev) => (prev !== newSize ? newSize : prev));
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return screenSize;
};

export default useLayoutHook;
