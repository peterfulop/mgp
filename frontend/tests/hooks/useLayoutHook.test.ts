import { renderHook, act } from '@testing-library/react';
import useLayoutHook from '../../src/hooks/useLayoutHook';
import { screenSizes } from '../../src/constants';

describe('useLayoutHook', () => {
    const setWidth = (width: number) => {
        Object.defineProperty(window, 'innerWidth', {
            writable: true,
            configurable: true,
            value: width,
        });

        window.dispatchEvent(new Event('resize'));
    };

    it('should return xl for large screens', () => {
        setWidth(screenSizes.xl);

        const { result } = renderHook(() => useLayoutHook());

        expect(result.current).toBe('xl');
    });

    it('should return l for large screens', () => {
        setWidth(screenSizes.l);

        const { result } = renderHook(() => useLayoutHook());

        expect(result.current).toBe('l');
    });

    it('should return m for medium screens', () => {
        setWidth(screenSizes.m);

        const { result } = renderHook(() => useLayoutHook());

        expect(result.current).toBe('m');
    });

    it('should return s for small screens', () => {
        setWidth(screenSizes.m - 1);

        const { result } = renderHook(() => useLayoutHook());

        expect(result.current).toBe('s');
    });

    it('should update when window resizes', () => {
        setWidth(screenSizes.m);

        const { result } = renderHook(() => useLayoutHook());

        expect(result.current).toBe('m');

        act(() => {
            setWidth(screenSizes.xl);
        });

        expect(result.current).toBe('xl');
    });
});
