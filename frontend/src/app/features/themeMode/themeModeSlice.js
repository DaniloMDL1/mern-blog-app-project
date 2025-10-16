import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    themeMode: localStorage.getItem("themeMode") || "light"
}

const themeModeSlice = createSlice({
    name: "themeMode",
    initialState,
    reducers: {
        toggleThemeMode: (state, action) => {
            state.themeMode = state.themeMode === "light" ? "dark" : "light"
            localStorage.setItem("themeMode", state.themeMode)
        }
    }
})

export const selectThemeMode = (state) => state.themeMode.themeMode

export const { toggleThemeMode } = themeModeSlice.actions

export default themeModeSlice.reducer