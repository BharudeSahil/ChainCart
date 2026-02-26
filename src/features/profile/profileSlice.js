import { createSlice } from '@reduxjs/toolkit';
import { getItem, setItem } from '../../utils/storage';
import { STORAGE_KEYS } from '../../constants';

const storedUser = getItem(STORAGE_KEYS.USER);

const initialState = {
    name: storedUser?.name || '',
    email: storedUser?.email || '',
    isEditing: false,
};

const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        loadProfile: (state) => {
            const user = getItem(STORAGE_KEYS.USER);
            if (user) {
                state.name = user.name;
                state.email = user.email;
            }
        },
        updateProfile: (state, action) => {
            const { name, email, password } = action.payload;
            const storedUser = getItem(STORAGE_KEYS.USER);
            const updatedUser = {
                ...storedUser,
                name: name || storedUser.name,
                email: email || storedUser.email,
                password: password || storedUser.password,
            };
            setItem(STORAGE_KEYS.USER, updatedUser);
            state.name = updatedUser.name;
            state.email = updatedUser.email;
            state.isEditing = false;
        },
        toggleEditMode: (state) => {
            state.isEditing = !state.isEditing;
        },
    },
});

export const { loadProfile, updateProfile, toggleEditMode } = profileSlice.actions;
export default profileSlice.reducer;
