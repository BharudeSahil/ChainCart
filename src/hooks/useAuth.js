import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { login, register, logout, clearError } from '../features/auth/authSlice';

/**
 * Custom hook wrapping authSlice state and dispatchers.
 * Returns { user, isAuthenticated, login, logout, register, error }
 */
const useAuth = () => {
    const dispatch = useDispatch();
    const { user, isAuthenticated, error } = useSelector((state) => state.auth);

    const handleLogin = useCallback(
        (credentials) => dispatch(login(credentials)),
        [dispatch]
    );

    const handleRegister = useCallback(
        (userData) => dispatch(register(userData)),
        [dispatch]
    );

    const handleLogout = useCallback(() => dispatch(logout()), [dispatch]);

    const handleClearError = useCallback(() => dispatch(clearError()), [dispatch]);

    return {
        user,
        isAuthenticated,
        error,
        login: handleLogin,
        logout: handleLogout,
        register: handleRegister,
        clearError: handleClearError,
    };
};

export default useAuth;
