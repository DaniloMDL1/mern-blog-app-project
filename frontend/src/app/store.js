import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./features/auth/authSlice"
import { apiSlice } from "./api/apiSlice"
import themeModeReducer from "./features/themeMode/themeModeSlice"

const store = configureStore({
    reducer: {
        auth: authReducer,
        themeMode: themeModeReducer,
        [apiSlice.reducerPath]: apiSlice.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
    devTools: true
})

export default store