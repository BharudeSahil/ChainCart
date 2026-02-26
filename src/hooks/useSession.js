import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { getRemainingTime, clearSession } from '../utils/session';

/**
 * Formats seconds into MM:SS string.
 */
const formatSeconds = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

/**
 * Custom hook for session timer. Mounted once in DashboardLayout.
 * Single setInterval fires every second, dispatches logout on expiry.
 * Returns { remaining, formattedTime, isExpired }
 */
const useSession = () => {
    const dispatch = useDispatch();
    const [remaining, setRemaining] = useState(getRemainingTime());

    useEffect(() => {
        const timer = setInterval(() => {
            const secs = getRemainingTime();
            setRemaining(secs);

            if (secs <= 0) {
                dispatch(logout());
                clearSession();
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [dispatch]);

    return {
        remaining,
        formattedTime: formatSeconds(remaining),
        isExpired: remaining <= 0,
    };
};

export default useSession;
