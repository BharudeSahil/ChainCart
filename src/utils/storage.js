/**
 * Typed localStorage helpers with JSON serialization.
 */
export const getItem = (key) => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
};

export const setItem = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Storage full or unavailable — fail silently
    }
};

export const removeItem = (key) => {
    try {
        localStorage.removeItem(key);
    } catch {
        // fail silently
    }
};
