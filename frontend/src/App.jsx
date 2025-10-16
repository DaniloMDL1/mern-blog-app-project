import { createBrowserRouter, createRoutesFromElements, Route } from "react-router"
import { RouterProvider } from "react-router/dom"
import HomePage from "./pages/HomePage"
import RegisterPage from "./pages/RegisterPage"
import LoginPage from "./pages/LoginPage"
import { CssBaseline } from "@mui/material"
import { createTheme, ThemeProvider } from "@mui/material/styles"
import HeaderLayout from "./layouts/HeaderLayout"
import { ToastContainer } from "react-toastify"
import UpdateProfilePage from "./pages/UpdateProfilePage"
import ProtectedRoute from "./components/ProtectedRoute"
import { useSelector } from "react-redux"
import { selectThemeMode } from "./app/features/themeMode/themeModeSlice"
import { useMemo } from "react"
import { themeSettings } from "./theme/theme"
import CreatePostPage from "./pages/CreatePostPage"
import YourPostsPage from "./pages/YourPostsPage"
import PostPage from "./pages/PostPage"
import UpdatePostPage from "./pages/UpdatePostPage"
import PostsPage from "./pages/PostsPage"

const App = () => {
    const themeMode = useSelector(selectThemeMode)
    const theme = useMemo(() => createTheme(themeSettings(themeMode)), [themeMode])

    const router = createBrowserRouter(
        createRoutesFromElements(
            <Route element={<HeaderLayout />}>
                <Route path="/" element={<HomePage />}/>
                <Route element={<ProtectedRoute />}>
                    <Route path="/profile/:username" element={<UpdateProfilePage />}/>
                    <Route path="/create-post" element={<CreatePostPage />}/>
                    <Route path="/your-posts" element={<YourPostsPage />}/>
                    <Route path="/posts/update/:postId" element={<UpdatePostPage />}/>
                </Route>
                <Route path="/posts">
                    <Route index element={<PostsPage />}/>
                    <Route path=":slug" element={<PostPage />}/>
                </Route>
                <Route path="/register" element={<RegisterPage />}/>
                <Route path="/login" element={<LoginPage />}/>
            </Route>
        )
    )

    return (
        <>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <RouterProvider router={router}/>
            </ThemeProvider>
            <ToastContainer theme={themeMode === "dark" ? "dark" : "light"} autoClose={3000} position="top-center"/>
        </>
    )
}
export default App