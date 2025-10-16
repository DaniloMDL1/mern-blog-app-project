import { setCredentials } from "@/app/features/auth/authSlice"
import { useRegisterUserMutation } from "@/app/features/users/usersApiSlice"
import { Box, Button, Link, Paper, Stack, TextField, Typography } from "@mui/material"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { Link as RouterLink, useNavigate } from "react-router"
import { toast } from "react-toastify"

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    })

    const navigate = useNavigate()

    const dispatch = useDispatch()

    const [registerUser, { isLoading }] = useRegisterUserMutation()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await registerUser(formData).unwrap()

            dispatch(setCredentials(response))

            toast.success("You've been successfully registered")

            navigate("/")

        } catch(error) {
            toast.error(error?.data?.message || "Failed to register")
        }
    }

    return (
        <Box display={"flex"} justifyContent={"center"} pt={10}>
            <Paper sx={{ p: 3, maxWidth: "380px", width: "100%", borderRadius: "14px" }}>
                <Typography variant="h5">Register</Typography>
                <Stack onSubmit={handleSubmit} component={"form"} gap={2} pt={3} pb={1} autoComplete="off">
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

                    <Button type="submit" loading={isLoading} variant="contained">Register</Button>
                </Stack>

                <Typography variant="body1">
                    You already have an account? <Link component={RouterLink} to={"/login"}>Login</Link>
                </Typography>
            </Paper>
        </Box>
    )
}
export default RegisterPage