import { selectUserInfo } from "@/app/features/auth/authSlice"
import { useSelector } from "react-redux"
import { Navigate, Outlet } from "react-router"

const ProtectedRoute = () => {
    const userInfo = useSelector(selectUserInfo)

    return userInfo ? <Outlet /> : <Navigate to={"/login"} replace/>
}
export default ProtectedRoute