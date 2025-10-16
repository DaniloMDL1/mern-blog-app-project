import { setCredentials } from "@/app/features/auth/authSlice"
import { useLoginUserMutation } from "@/app/features/users/usersApiSlice"
import { Box, Button, Paper, Stack, TextField, Typography, Link } from "@mui/material"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { Link as RouterLink, useNavigate } from "react-router"
import { toast } from "react-toastify"

const LoginPage = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const navigate = useNavigate()

    const dispatch = useDispatch()

    const [loginUser, { isLoading }] = useLoginUserMutation()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await loginUser(formData).unwrap()

            dispatch(setCredentials(response))

            toast.success("You've been successfully logged in")

            navigate("/")

        } catch(error) {
            toast.error(error?.data?.message || "Failed to login")
        }
    }

    return (
        <Box display={"flex"} justifyContent={"center"} pt={12}>
            <Paper sx={{ p: 3, maxWidth: "380px", width: "100%", borderRadius: "14px" }}>
                <Typography variant="h5">Login</Typography>
                <Stack onSubmit={handleSubmit} component={"form"} gap={2} pt={3} pb={1} autoComplete="off">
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

                    <Button type="submit" loading={isLoading}  variant="contained">Login</Button>
                </Stack>

                <Typography variant="body1">
                    Don't have an account? <Link component={RouterLink} to={"/register"}>Register</Link>
                </Typography>
            </Paper>
        </Box>
    )
}
export default LoginPage