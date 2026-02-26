import { createSlice } from '@reduxjs/toolkit';
import { getItem, setItem, removeItem } from '../../utils/storage';
import { createSession, isSessionValid, clearSession, getSession } from '../../utils/session';
import { STORAGE_KEYS } from '../../constants';

// Initialize state from localStorage on app load
const storedUser = getItem(STORAGE_KEYS.USER);
const session = getSession();
const sessionValid = isSessionValid();

const initialState = {
    user: sessionValid && storedUser ? { name: storedUser.name, email: storedUser.email } : null,
    isAuthenticated: sessionValid && !!storedUser,
    sessionExpiry: sessionValid && session ? session.expiresAt : null,
    error: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            const { email, password } = action.payload;
            const storedUser = getItem(STORAGE_KEYS.USER);

            if (!storedUser) {
                state.error = 'No account found. Please register first.';
                return;
            }

            if (storedUser.email !== email || storedUser.password !== password) {
                state.error = 'Invalid email or password.';
                return;
            }

            const session = createSession(email);
            state.user = { name: storedUser.name, email: storedUser.email };
            state.isAuthenticated = true;
            state.sessionExpiry = session.expiresAt;
            state.error = null;
        },
        register: (state, action) => {
            const { name, email, password } = action.payload;
            const existingUser = getItem(STORAGE_KEYS.USER);

            if (existingUser && existingUser.email === email) {
                state.error = 'An account with this email already exists.';
                return;
            }

            setItem(STORAGE_KEYS.USER, { name, email, password });
            state.error = null;
        },
        logout: (state) => {
            clearSession();
            state.user = null;
            state.isAuthenticated = false;
            state.sessionExpiry = null;
            state.error = null;
        },
        refreshSession: (state) => {
            const session = getSession();
            if (session && isSessionValid()) {
                state.sessionExpiry = session.expiresAt;
            } else {
                clearSession();
                state.user = null;
                state.isAuthenticated = false;
                state.sessionExpiry = null;
            }
        },
        clearError: (state) => {
            state.error = null;
        },
    },
});

export const { login, register, logout, refreshSession, clearError } = authSlice.actions;
export default authSlice.reducer;
