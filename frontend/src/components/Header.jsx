import { logout, selectUserInfo } from "@/app/features/auth/authSlice"
import { selectThemeMode, toggleThemeMode } from "@/app/features/themeMode/themeModeSlice"
import { useLogoutUserMutation } from "@/app/features/users/usersApiSlice"
import { DarkMode, LightMode, MenuOutlined } from "@mui/icons-material"
import { Avatar, Box, Container, IconButton, Link, Menu, MenuItem, Stack, Typography } from "@mui/material"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link as RouterLink, useLocation, useNavigate } from "react-router"
import { toast } from "react-toastify"
import SearchPostsBar from "./SearchPostsBar"

const Header = () => {
    const [userMenuAnchorEl, setUserMenuAnchorEl] = useState(null)
    const [navMenuAnchorEl, setNavMenuAnchorEl] = useState(null)

    const [guestNavMenuAnchorEl, setGuestNavMenuAnchorEl] = useState(null)

    const handleOpenNavMenu = (e) => {
        setNavMenuAnchorEl(e.currentTarget)
    }

    const handleCloseNavMenu = () => {
        setNavMenuAnchorEl(null)
    }

    const handleOpenGuestNavMenu = (e) => {
        setGuestNavMenuAnchorEl(e.currentTarget)
    }

    const handleCloseGuestNavMenu = () => {
        setGuestNavMenuAnchorEl(null)
    }

    const openNavMenu = Boolean(navMenuAnchorEl)
    const openGuestNavMenu = Boolean(guestNavMenuAnchorEl)

    const open = Boolean(userMenuAnchorEl)
    const handleOpen = (e) => {
        setUserMenuAnchorEl(e.currentTarget)
    }
    const handleClose = () => {
        setUserMenuAnchorEl(null)
    }

    const navigate = useNavigate()

    const { pathname } = useLocation()

    const userInfo = useSelector(selectUserInfo)

    const themeMode = useSelector(selectThemeMode)

    const dispatch = useDispatch()

    const [logoutUser] = useLogoutUserMutation()

    const handleLogout = async () => {
        try {
            const response = await logoutUser().unwrap()

            dispatch(logout())

            toast.success(response.message)

        } catch(error) {
            toast.error(error?.data?.message || "Failed to logout")
        }
    }

    return (
        <Box position={"fixed"} left={0} right={0} zIndex={100} bgcolor={"background.default"}>
            <Container maxWidth="xl">
                {userInfo ? (
                    <Box height={"80px"} display={"flex"} alignItems={"center"} justifyContent={"space-between"} gap={2}>
                        <Stack flexDirection={"row"} gap={2} alignItems={"center"}>
                            <IconButton onClick={handleOpenNavMenu} sx={{ display: { xs: "flex", md: "none"}}}>
                                <MenuOutlined />
                            </IconButton>
                            <Menu
                                anchorEl={navMenuAnchorEl}
                                elevation={3}
                                sx={{
                                    "& .MuiPaper-root": {
                                        p: 0.4,
                                        width: "120px",
                                        mt: 1
                                    },
                                    display: { xs: "block", md: "none" },
                                }}
                                open={openNavMenu}
                                onClose={handleCloseNavMenu}
                            >
                                <MenuItem 
                                    onClick={() => {
                                        navigate(`/`)
                                        handleCloseNavMenu()
                                    }}
                                >
                                    Home
                                </MenuItem>
                                <MenuItem 
                                    onClick={() => {
                                        navigate("/your-posts")
                                        handleCloseNavMenu()
                                    }}
                                >   
                                    Your Posts
                                </MenuItem>
                                <MenuItem 
                                    onClick={() => {
                                        navigate("/create-post")
                                        handleCloseNavMenu()
                                    }}
                                >   
                                    Create Post
                                </MenuItem>
                            </Menu>
                            <Typography sx={{ fontSize: { xs: "1rem", md: "1.25rem"}}}>BlogApp</Typography>
                            <Box display={{ md: "flex", xs: "none" }} alignItems={"center"} gap={2}>
                                <Link component={RouterLink} to={"/"}>Home</Link>
                                <Link component={RouterLink} to={"/your-posts"}>
                                    Your posts
                                </Link>
                                <Link component={RouterLink} to={"/create-post"}>Create Post</Link>
                            </Box>
                        </Stack>
                        {pathname !== "/posts" && (
                            <Box flex={1} maxWidth={"420px"}>
                                <SearchPostsBar />
                            </Box>
                        )}
                        <Box display={"flex"} alignItems={"center"} gap={2}>
                            <IconButton onClick={() => dispatch(toggleThemeMode())}>
                                {themeMode === "dark" ? <LightMode /> : <DarkMode />}
                            </IconButton>
                            <IconButton onClick={handleOpen} sx={{ p: 0 }}>
                                <Avatar src={userInfo.avatar}>
                                    {!userInfo.avatar && userInfo.username[0]}
                                </Avatar>
                            </IconButton>
                            <Menu
                                elevation={3}
                                anchorEl={userMenuAnchorEl}
                                sx={{
                                    "& .MuiPaper-root": {
                                        p: 0.4,
                                        width: "100px",
                                        mt: 1
                                    }
                                }}
                                open={open}
                                onClose={handleClose}
                            >
                                <MenuItem 
                                    onClick={() => {
                                        navigate(`/profile/${userInfo.username}`)
                                        handleClose()
                                    }}
                                >
                                    Profile
                                </MenuItem>
                                <MenuItem 
                                    onClick={() => {
                                        handleLogout()
                                        handleClose()
                                    }}
                                >   
                                    Logout
                                </MenuItem>
                            </Menu>
                        </Box>
                    </Box>
                ) : (
                    <>
                        <Box height={"80px"} display={"flex"} gap={3} justifyContent={"space-between"} alignItems={"center"}>
                            <Stack flexDirection={"row"} gap={2} alignItems={"center"}>
                                <IconButton onClick={handleOpenGuestNavMenu} sx={{ display: { xs: "flex", md: "none"}}}>
                                    <MenuOutlined />
                                </IconButton>
                                <Menu
                                    anchorEl={guestNavMenuAnchorEl}
                                    elevation={3}
                                    sx={{
                                        "& .MuiPaper-root": {
                                            p: 0.4,
                                            width: "120px",
                                            mt: 1
                                        },
                                        display: { xs: "block", md: "none" },
                                    }}
                                    open={openGuestNavMenu}
                                    onClose={handleCloseGuestNavMenu}
                                >
                                    <MenuItem 
                                        onClick={() => {
                                            navigate(`/`)
                                            handleCloseGuestNavMenu()
                                        }}
                                    >
                                        Home
                                    </MenuItem>
                                    <MenuItem 
                                        onClick={() => {
                                            navigate("/register")
                                            handleCloseGuestNavMenu()
                                        }}
                                    >   
                                        Register
                                    </MenuItem>
                                    <MenuItem 
                                        onClick={() => {
                                            navigate("/login")
                                            handleCloseGuestNavMenu()
                                        }}
                                    >   
                                        Login
                                    </MenuItem>
                                </Menu>
                                <Typography sx={{ fontSize: { xs: "1rem", md: "1.25rem"}}}>BlogApp</Typography>
                                <Link display={{ xs: "none", md: "inline-block" }} component={RouterLink} to={"/"}>Home</Link>
                            </Stack>
                            {pathname !== "/posts" && (
                                <Box flex={1} maxWidth={"420px"}>
                                    <SearchPostsBar />
                                </Box>
                            )}
                            <Box display={{ md: "flex", xs: "none" }} alignItems={"center"} gap={1}>
                                <Link component={RouterLink} to={"/register"}>Register</Link>
                                <Link component={RouterLink} to={"/login"}>Login</Link>
                            </Box>
                        </Box>
                    </>
                )}
            </Container>
        </Box>
    )
}
export default Header