import { useDeletePostMutation, useGetPostQuery, useGetPostsQuery } from "@/app/features/posts/postsApiSlice"
import { useGetUserQuery } from "@/app/features/users/usersApiSlice"
import { Alert, Avatar, Box, CircularProgress, Container, IconButton, Stack, Tooltip, Typography } from "@mui/material"
import { skipToken } from "@reduxjs/toolkit/query"
import { formatDistanceToNow } from "date-fns"
import { useParams, Link as RouterLink, useNavigate } from "react-router"
import { BLOG_CATEGORIES as categories } from "@/constants/categories"
import { Delete, Edit } from "@mui/icons-material"
import { useSelector } from "react-redux"
import { selectUserInfo } from "@/app/features/auth/authSlice"
import PostCard from "@/components/PostCard"
import { toast } from "react-toastify"
import ConfirmDialog from "@/components/ConfirmDialog"
import { useState } from "react"

const PostPage = () => {
    const [openDeletePostDialog, setOpenDeletePostDialog] = useState(false)

    const handleOpenDeletePostDialog = () => {
        setOpenDeletePostDialog(true)
    }

    const handleCloseDeletePostDialog = () => {
        setOpenDeletePostDialog(false)
    }

    const navigate = useNavigate()

    const userInfo = useSelector(selectUserInfo)

    const { slug } = useParams()

    const { data: post, isLoading: isPostLoading, isError, error } = useGetPostQuery({ slugOrId: slug })

    const { data: postUser, isLoading: isPostUserLoading } = useGetUserQuery(post ? { userId: post.userId } : skipToken)

    const { data, isLoading: isRelatedPostsLoading } = useGetPostsQuery(post ? { category: post.category, limit: 5, excludeId: post._id } : skipToken)

    const [deletePost, { isLoading: isDeletePostLoading }] = useDeletePostMutation()

    const handleDeletePost = async () => {
        try {
            const response = await deletePost({ postId: post?._id }).unwrap()

            toast.success(response.message)

            navigate(userInfo?.isAdmin ? "/" : "/your-posts", { replace: true })

        } catch(error) {
            toast.error(error?.data?.message || "Failed to delete the post")
        }
    }

    return (
        <Container maxWidth="sm" sx={{ py: 2 }}>
            {(isPostLoading || isPostUserLoading) && (
                <Box display={"flex"} justifyContent={"center"}>
                    <CircularProgress size={"3rem"}/>
                </Box>
            )}
            {isError && (
                <Box display={"flex"} justifyContent={"center"}>
                    <Alert variant="filled" severity="error">{error?.data?.message || "Something went wrong"}</Alert>
                </Box>
            )}
            {!isPostLoading && !isError && !post && (
                <Typography textAlign={"center"} variant="h5">
                    Post Not Found
                </Typography>
            )}
            {post && (
                <Stack gap={2}>
                    <Box>
                        <img width="100%" style={{ borderRadius: 7 }} src={post.postPicture || "https://placehold.co/600x500?text=No+Post+Picture"}/>
                        {(userInfo?.isAdmin || userInfo?._id === post.userId) && (
                            <Stack flexDirection={"row"} justifyContent={"flex-end"}>
                                <Tooltip title="Edit Post">
                                    <IconButton component={RouterLink} to={`/posts/update/${post._id}`}>
                                        <Edit color="primary"/>
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Delete Post">
                                    <IconButton onClick={handleOpenDeletePostDialog}>
                                        <Delete sx={{ color: "#da1d1dff" }}/>
                                    </IconButton>
                                </Tooltip>
                                <ConfirmDialog 
                                    open={openDeletePostDialog}
                                    handleClose={handleCloseDeletePostDialog}
                                    title={"Delete Post"}
                                    message={"Are you sure you want to delete the post?"}
                                    handleConfirm={handleDeletePost}
                                    isLoading={isDeletePostLoading}
                                />
                            </Stack>
                        )}
                        <Stack flexDirection={"row"} alignItems={"center"} justifyContent={"space-between"} px={1} mb={2}>
                            <Stack flexDirection={"row"} alignItems={"center"} gap={2}>
                                <Avatar src={postUser?.avatar}>
                                    {!postUser?.avatar && postUser?.username?.[0]}
                                </Avatar>
                                <Typography>{postUser?.username}</Typography>
                            </Stack>
                            <Typography variant="body2">
                                {`${formatDistanceToNow(new Date(post.createdAt))} ago`}
                            </Typography>
                        </Stack>
                        <Box py={2}>
                            <Typography sx={{ bgcolor: "primary.main", display: "inline", color: "primary.contrastText", p: 1, borderRadius: "999px"}}>
                                {categories.find((category) => category.slug === post.category)?.name}
                            </Typography>
                        </Box>
                        <Typography variant="h6">
                            {post.title}
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>
                            {post.content}
                        </Typography>
                    </Box>
                    <Box>
                        <Typography variant="h6" textAlign={"center"} sx={{ my: 4 }}>
                            Related Posts
                        </Typography>
                        {!isRelatedPostsLoading && data?.posts?.length === 0 && (
                            <Typography variant="body1" textAlign={"center"} sx={{ mt: 2 }}>No related posts</Typography>
                        )}

                        <Stack gap={2}>
                            {data?.posts?.length > 0 && data?.posts?.map((post) => (
                                <PostCard key={post._id} post={post} isLoading={isRelatedPostsLoading}/>
                            ))} 
                        </Stack>
                    </Box>
                </Stack>
            )}
        </Container>
    )
}
export default PostPage