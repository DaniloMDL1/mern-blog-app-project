import { logout, selectUserInfo, setCredentials } from "@/app/features/auth/authSlice"
import { useDeleteUserProfileMutation, useLogoutUserMutation, useUpdateUserProfileMutation } from "@/app/features/users/usersApiSlice"
import ConfirmDialog from "@/components/ConfirmDialog"
import usePreviewImg from "@/hooks/usePreviewImg"
import { Avatar, Box, Button, Paper, Stack, TextField, Typography } from "@mui/material"
import { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { toast } from "react-toastify"

const UpdateProfilePage = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    })

    const [openDeleteDialog, setOpenDeleteDialog] = useState(false)

    const handleOpenDeleteDialog = () => {
        setOpenDeleteDialog(true)
    }

    const handleCloseDeleteDialog = () => {
        setOpenDeleteDialog(false)
    }

    const avatarRef = useRef(null)

    const { handleImgChange, previewImg } = usePreviewImg()

    const userInfo = useSelector(selectUserInfo)

    useEffect(() => {
        if(userInfo) {
            setFormData({
                username: userInfo.username,
                email: userInfo.email,
                password: ""
            })
        }

    }, [userInfo])

    const dispatch = useDispatch()

    const [updateProfile, { isLoading }] = useUpdateUserProfileMutation()

    const handleUpdateProfile = async (e) => {
        e.preventDefault()
        try {
            const response = await updateProfile({ ...formData, avatar: previewImg }).unwrap()

            dispatch(setCredentials(response))

            toast.success("Profile has been updated successfully")

        } catch(error) {
            toast.error(error?.data?.message || "Failed to update profile")
        }

    }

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

    const [deleteUserProfile, { isLoading: isDeleteUserProfileLoading }] = useDeleteUserProfileMutation()

    const handleDeleteProfile = async () => {
        try {
            const response = await deleteUserProfile({ userId: userInfo._id }).unwrap()

            dispatch(logout())

            toast.success(response.message)

        } catch(error) {
            toast.error(error?.data?.message || "Failed to delete account")
        }
    }

    return (
        <Box display={"flex"} justifyContent={"center"} pt={10}>
            <Paper sx={{ p: 3, maxWidth: "380px", width: "100%", borderRadius: "14px" }}>
                <Typography variant="h5">Update Profile</Typography>
                <Stack onSubmit={handleUpdateProfile} component={"form"} gap={2} pt={3} pb={1} autoComplete="off">
                    <Stack flexDirection={"row"} alignItems={"center"} gap={4}>
                        <Avatar src={previewImg || userInfo.avatar} sx={{ width: 64, height: 64}}></Avatar>
                        <input 
                            type="file" 
                            hidden 
                            ref={avatarRef}
                            onChange={handleImgChange}
                        />
                        <Button onClick={() => avatarRef.current.click()} variant="contained">
                            Change Avatar
                        </Button>
                    </Stack>
                    <TextField 
                        id="username-input" 
                        size="small" 
                        label="Username" 
                        variant="outlined"
                        value={formData.username}
                        onChange={(e) => setFormData((prevFormData) => ({ ...prevFormData, username: e.target.value }))}
                    />
                    <TextField 
                        id="email-input" 
                        size="small" 
                        label="Email Address" 
                        variant="outlined"
                        value={formData.email}
                        onChange={(e) => setFormData((prevFormData) => ({ ...prevFormData, email: e.target.value }))}
                    />
                    <TextField 
                        id="password-input" 
                        size="small"
                        type="password" 
                        label="Password" 
                        variant="outlined"
                        value={formData.password}
                        onChange={(e) => setFormData((prevFormData) => ({ ...prevFormData, password: e.target.value }))}
                    />

                    <Button loading={isLoading} type="submit" variant="contained">Update Profile</Button>
                </Stack>

                <Stack flexDirection={"row"} justifyContent={"space-between"} pt={1}>
                    <Typography onClick={handleOpenDeleteDialog} variant="body2" component={"button"} sx={{ cursor: "pointer", background: "none", border: "none", p: 0 }} color="#ef9a9a">
                        Delete Account
                    </Typography>
                    <ConfirmDialog 
                        open={openDeleteDialog} 
                        handleClose={handleCloseDeleteDialog} 
                        title={"Delete Account"}
                        message={"Are you sure you want to delete the account?"}
                        handleConfirm={handleDeleteProfile}
                        isLoading={isDeleteUserProfileLoading}
                    />
                    <Typography onClick={handleLogout} variant="body2" component={"p"} sx={{ cursor: "pointer" }}>
                        Logout
                    </Typography>
                </Stack>
            </Paper>
        </Box>
    )
}
export default UpdateProfilePage