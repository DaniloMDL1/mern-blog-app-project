import { Alert, Box, Button, Container, FormControl, InputLabel, MenuItem, Pagination, Select, Stack, Typography } from "@mui/material"
import { BLOG_CATEGORIES as categories } from "@/constants/categories"
import { BLOG_SORTINGS as sortings } from "@/constants/categories"
import SearchPostsBar from "@/components/SearchPostsBar"
import { useSearchParams } from "react-router"
import { useGetPostsQuery } from "@/app/features/posts/postsApiSlice"
import PostCard from "@/components/PostCard"

const PostsPage = () => {
    const [searchParams, setSearchParams] = useSearchParams()

    const search = searchParams.get("search") || ""
    const page = Number(searchParams.get("page")) || 1
    const sort = searchParams.get("sort") || ""
    const category = searchParams.get("category") || ""

    const { data, isLoading, isError, error } = useGetPostsQuery({ page, limit: 8, search, sort, category})

    const handleCategoryChange = (e) => {
        const categoryValue = e.target.value

        const newParams = { ...Object.fromEntries(searchParams.entries()), category: categoryValue, page: 1 }
        setSearchParams(newParams)
    }

    const handleSortChange = (e) => {
        const sortValue = e.target.value

        const newParams = { ...Object.fromEntries(searchParams.entries()), sort: sortValue}
        setSearchParams(newParams)
    }

    const handlePageChange = (e, value) => {
        const newParams = { ...Object.fromEntries(searchParams.entries()), page: value }
        setSearchParams(newParams)
    }

    const handleClearFilters = () => {
        setSearchParams({})
    }

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            <Stack flexDirection={{ xs: "column", md: "row"}} gap={2}>
                <Box>
                    <SearchPostsBar size={"normal"}/>
                </Box>
                <FormControl sx={{ width: { md: "210px" }}}>
                    <InputLabel id="category-select-label">Category</InputLabel>
                    <Select
                        labelId="category-select-label"
                        id="category-select"
                        label="Category"
                        MenuProps={{
                            PaperProps: {
                                style: {
                                    maxHeight: 220
                                }
                            }
                        }}
                        value={category}
                        onChange={handleCategoryChange}
                    >
                        {categories.map((category) => (
                            <MenuItem key={category.id} value={category.slug}>
                                {category.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <FormControl sx={{ width: { md: "180px"}}}>
                    <InputLabel id="sort-select-label">Sort</InputLabel>
                    <Select
                        labelId="sort-select-label"
                        id="sort-select"
                        label="Sort"
                        MenuProps={{
                            PaperProps: {
                                style: {
                                    maxHeight: 100
                                }
                            }
                        }}
                        value={sort}
                        onChange={handleSortChange}
                    >
                        {sortings.map((sorting) => (
                            <MenuItem key={sorting.id} value={sorting.slug}>
                                {sorting.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>
                <Button onClick={handleClearFilters} variant="contained">
                    Clear Filters
                </Button>
            </Stack>
            {isError && (
                <Box display={"flex"} justifyContent={"center"} my={2}>
                    <Alert variant="filled" severity="error">{error?.data?.message || "Something went wrong"}</Alert>
                </Box>
            )}
            
            {!isError && data?.posts?.length === 0 && (
                <Typography variant="h6" textAlign={"center"} mt={4}>
                    No posts yet
                </Typography>
            )}
            <Box mt={4} display={"grid"} gridTemplateColumns={"repeat(auto-fill, minmax(280px, 1fr))"} gap={2}>
                {data?.posts && data?.posts?.length > 0 && data?.posts?.map((post) => (
                    <PostCard key={post._id} post={post} isLoading={isLoading}/>
                ))}
            </Box>

            {data?.totalPages > 1 && (
                <Box display={"flex"} justifyContent={"center"} mt={3}>
                    <Pagination 
                        count={data.totalPages}
                        page={page}
                        onChange={handlePageChange}
                        color="primary"
                    />
                </Box>
            )}
        </Container>
    )
}
export default PostsPage