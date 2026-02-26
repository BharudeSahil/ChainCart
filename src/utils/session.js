import { SESSION_DURATION, STORAGE_KEYS } from '../constants';
import { getItem, setItem, removeItem } from './storage';

/**
 * Creates a new session object, stores it in localStorage, and returns it.
 */
export const createSession = (email) => {
    const now = Date.now();
    const session = {
        userId: email,
        createdAt: now,
        expiresAt: now + SESSION_DURATION,
    };
    setItem(STORAGE_KEYS.SESSION, session);
    return session;
};

/**
 * Reads the session object from localStorage.
 * Returns the session object or null.
 */
export const getSession = () => {
    return getItem(STORAGE_KEYS.SESSION);
};

/**
 * Returns true if a session exists and has not expired.
 */
export const isSessionValid = () => {
    const session = getSession();
    if (!session) return false;
    return session.expiresAt > Date.now();
};

/**
 * Removes the session from localStorage.
 */
export const clearSession = () => {
    removeItem(STORAGE_KEYS.SESSION);
};

/**
 * Returns the number of seconds remaining in the session.
 * Returns 0 if session is expired or does not exist.
 */
export const getRemainingTime = () => {
    const session = getSession();
    if (!session) return 0;
    const remaining = Math.max(0, Math.floor((session.expiresAt - Date.now()) / 1000));
    return remaining;
};
