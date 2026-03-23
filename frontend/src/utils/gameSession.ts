import { KEY } from '../constants';

export function saveGameId(id: string) {
    localStorage.setItem(KEY, id);
}

export function getGameId() {
    return localStorage.getItem(KEY);
}

export function clearGameId() {
    localStorage.removeItem(KEY);
}
