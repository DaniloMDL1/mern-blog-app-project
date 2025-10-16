import Header from "@/components/Header"
import ScrollToTop from "@/components/ScrollToTop"
import { Box } from "@mui/material"
import { Outlet } from "react-router"

const HeaderLayout = () => {
    return (
        <>
            <Header />
            <ScrollToTop />
            <Box px={3} pt={12}>
                <Outlet />
            </Box>
        </>
    )
}
export default HeaderLayout