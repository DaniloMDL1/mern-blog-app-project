import { useGetPostsQuery } from "@/app/features/posts/postsApiSlice"
import PostCard from "@/components/PostCard"
import { Alert, Box, Container, Pagination, Typography } from "@mui/material"
import { useSearchParams } from "react-router"

const HomePage = () => {
    const [searchParams, setSearchParams] = useSearchParams()

    const page = Number(searchParams.get("page")) || 1

    const { data, isLoading, isError, error } = useGetPostsQuery({ page, limit: 8, sort: "newest" })

    const handlePageChange = (e, value) => {
        const searchParamsObj = Object.fromEntries(searchParams.entries())
        const newParams = { ...searchParamsObj, page: value}
        setSearchParams(newParams)
    }

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            {isError && (
                <Box display={"flex"} justifyContent={"center"}>
                    <Alert variant="filled" severity="error">{error?.data?.message || "Something went wrong"}</Alert>
                </Box>
            )}

            {!isError && data?.posts?.length === 0 && (
                <Typography variant="h6" textAlign={"center"}>
                    No posts yet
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
                        count={data.totalPages}
                        page={page}
                        color="primary"
                        onChange={handlePageChange}
                    />
                </Box>
            )}
        </Container>
    )
}
export default HomePage