import '@testing-library/jest-dom';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// automatikus cleanup minden teszt után
afterEach(() => {
    cleanup();
});
