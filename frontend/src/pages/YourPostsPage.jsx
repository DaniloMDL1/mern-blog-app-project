import { selectUserInfo } from "@/app/features/auth/authSlice"
import { useGetUserPostsQuery } from "@/app/features/posts/postsApiSlice"
import PostCard from "@/components/PostCard"
import { Alert, Box, Container, Pagination, Typography } from "@mui/material"
import { useSelector } from "react-redux"
import { useSearchParams } from "react-router"

const YourPostsPage = () => {
    const [searchParams, setSearchParams] = useSearchParams()

    const page = Number(searchParams.get("page")) || 1

    const userInfo = useSelector(selectUserInfo)

    const { data, isLoading, isError, error } = useGetUserPostsQuery({ userId: userInfo._id, page, limit: 8 })

    const handlePageChange = (e, value) => {
        const searchParamsObj = Object.fromEntries(searchParams.entries())
        const newParams = { ...searchParamsObj, page: value }
        setSearchParams(newParams)
    }

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            {isError && (
                <Box display={"flex"} justifyContent={"center"}>
                    <Alert variant="filled" severity="error">{error}</Alert>
                </Box>
            )}

            {!isError && data?.posts && data?.posts?.length === 0 && (
                <Typography textAlign={"center"} variant="h6">
                    You haven't created any posts yet.
                </Typography>
            )}

            <Box display={"grid"} gridTemplateColumns={"repeat(auto-fill, minmax(280px, 1fr))"} gap={2}>
                {data?.posts && data?.posts?.length > 0 && data?.posts?.map((post) => (
                    <PostCard key={post._id} post={post} isLoading={isLoading}/>
                ))}
            </Box>

            {data?.totalPages > 1 && (
                <Box display={"flex"} justifyContent={"center"} mt={3}>
                    <Pagination 
                        color="primary"
                        count={data.totalPages}
                        page={page}
                        onChange={handlePageChange}
                    />
                </Box>
            )}
        </Container>
    )
}
export default YourPostsPage