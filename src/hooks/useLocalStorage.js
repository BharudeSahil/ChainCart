import { useState, useCallback } from 'react';
import { getItem, setItem, removeItem } from '../utils/storage';

/**
 * Custom hook for localStorage abstraction.
 * Returns { value, setValue, removeValue }
 */
const useLocalStorage = (key) => {
    const [value, setStoredValue] = useState(() => getItem(key));

    const setValue = useCallback(
        (newValue) => {
            setItem(key, newValue);
            setStoredValue(newValue);
        },
        [key]
    );

    const remove = useCallback(() => {
        removeItem(key);
        setStoredValue(null);
    }, [key]);

    return { value, setValue, removeValue: remove };
};

export default useLocalStorage;
