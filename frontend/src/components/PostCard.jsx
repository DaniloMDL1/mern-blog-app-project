import { useGetUserQuery } from "@/app/features/users/usersApiSlice"
import { Avatar, Button, Card, CardActions, CardContent, CardHeader, CardMedia, Skeleton, Typography } from "@mui/material"
import { formatDistanceToNow } from "date-fns"
import { Link as RouterLink } from "react-router"

const PostCard = ({ post, isLoading }) => {
    const { data: postUser, isLoading: isPostUserLoading } = useGetUserQuery({ userId: post.userId })

    const formattedCreateAt = `${formatDistanceToNow(new Date(post.createdAt))} ago`

    return (
        <Card elevation={2} sx={{ display: "flex", flexDirection: "column"}}>
            <CardHeader 
                avatar={
                    isPostUserLoading ? (
                        <Skeleton animation="wave" variant="circular" width={40} height={40}/>
                    ) : (
                        <Avatar src={postUser?.avatar}>
                            {!postUser?.avatar && postUser?.username?.[0]}
                        </Avatar>
                    )
                }
                title={
                    isPostUserLoading ? (
                        <Skeleton animation="wave" height={10} width={"80%"} sx={{ marginBottom: 1 }}/>
                    ) : (
                        `${postUser?.username}`                    
                    )
                }
                subheader={
                    isLoading ? (
                        <Skeleton animation="wave" height={10} width={"35%"} sx={{ marginBottom: 1 }}/>
                    ) : (
                        `${formattedCreateAt}`                    
                    )
                }
            />
            {isLoading ? (
                <Skeleton animation="wave" variant="rectangular" height={310}/>
            ) : (
                <CardMedia 
                    component={"img"}
                    height={"310"}
                    image={post.postPicture || "https://placehold.co/400?text=No+Post+Picture"}
                />
            )}
            <CardContent>
                {isLoading ? (
                    <>
                        <Skeleton animation="wave" height={12} sx={{ marginBottom: 1 }}/>
                        <Skeleton animation="wave" height={12} width={"70%"}/>
                    </>
                ) : (
                    <Typography variant="h6" sx={{ fontSize: "1rem", lineHeight: 1.2}}>
                        {post.title.length < 50 ? post.title : `${post.title.substring(0, 50)}...`}
                    </Typography>
                )}
            </CardContent>
            <CardActions sx={{ mt: "auto" }}>
                <Button size="small" component={RouterLink} to={`/posts/${post.slug}`}>
                    Read More
                </Button>
            </CardActions>
        </Card>
    )
}
export default PostCard