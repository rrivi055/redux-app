import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    language: 'en',
    theme: 'light',
    fontSize: 20
};

const settingsSlice = createSlice({
    name: 'settings',
    initialState,
    reducers: {
        changeLanguage(state) {
            state.language = state.language === 'en' ? 'he' : 'en';
        },
        changeTheme(state) {
            state.theme = state.theme === 'light' ? 'dark' : 'light';
        },
        changeSizeFont(state, action) {
            if (action.payload >= 10 && action.payload <= 30) {
                state.fontSize = action.payload;
            }
        },
        reset() {
            return initialState;
        }
    }
});

export const { changeLanguage, changeTheme, changeSizeFont, reset } = settingsSlice.actions;

export default settingsSlice.reducer;