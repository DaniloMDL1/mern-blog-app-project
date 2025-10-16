import { Box, Button, FormControl, IconButton, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography } from "@mui/material"
import { BLOG_CATEGORIES as categories } from "@/constants/categories"
import { AddPhotoAlternate, Clear } from "@mui/icons-material"
import { useEffect, useRef, useState } from "react"
import usePreviewImg from "@/hooks/usePreviewImg"
import { useNavigate, useParams } from "react-router"
import { useGetPostQuery, useUpdatePostMutation } from "@/app/features/posts/postsApiSlice"
import { toast } from "react-toastify"

const UpdatePostPage = () => {
    const [formData, setFormData] = useState({
        title: "",
        category: "",
        content: ""
    })

    const postPictureRef = useRef(null)

    const { handleImgChange, previewImg, setPreviewImg } = usePreviewImg()

    const { postId } = useParams()

    const navigate = useNavigate()

    const { data: post } = useGetPostQuery({ slugOrId: postId })

    useEffect(() => {
        if(post) {
            setFormData({
                title: post.title,
                category: post.category,
                content: post.content
            })
            setPreviewImg(post.postPicture)
        }

    }, [post])

    const [updatePost, { isLoading }] = useUpdatePostMutation()

    const handleUpdatePost = async (e) => {
        e.preventDefault()
        try {
            const response = await updatePost({ formData, postId, postPicture: previewImg }).unwrap()

            toast.success("Post has been updated successfully")

            navigate(`/posts/${response.slug}`)

        } catch(error) {
            toast.error(error?.data?.message || "Failed to update the psot")
        }
    }
 
    return (
        <Box display={"flex"} justifyContent={"center"} py={6}>
            <Paper sx={{ p: 2, maxWidth: "600px", width: "100%"}}>
                <Typography variant="h5">Update Post</Typography>
                <Stack onSubmit={handleUpdatePost} autoComplete="off" component={"form"} gap={3}>
                    <FormControl>
                        <InputLabel sx={{ mx: "-10px"}}>Post Title</InputLabel>
                        <TextField 
                            type="text"
                            placeholder="Post Title"
                            sx={{ mt: 6 }}
                            value={formData.title}
                            onChange={(e) => setFormData((prevFormData) => ({ ...prevFormData, title: e.target.value }))}
                        />
                    </FormControl>
                    <FormControl sx={{ maxWidth: "250px"}}>
                        <InputLabel id="category-select-label">Post Category</InputLabel>
                        <Select
                            labelId="category-select-label"
                            id="category-select"
                            label="Post Category"
                            MenuProps={{
                                PaperProps: {
                                    style: {
                                        maxHeight: 120
                                    }
                                }
                            }}
                            value={formData.category}
                            onChange={(e) => setFormData((prevFormData) => ({ ...prevFormData, category: e.target.value }))}
                        >
                            {categories.map((category) => (
                                <MenuItem key={category.id} value={category.slug}>
                                    {category.name}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl>
                        <InputLabel sx={{ mx: "-10px"}}>Post Content</InputLabel>
                        <TextField
                            placeholder="Post Content" 
                            multiline
                            rows={4}
                            sx={{ mt: 6 }}
                            value={formData.content}
                            onChange={(e) => setFormData((prevFormData) => ({ ...prevFormData, content: e.target.value }))}
                        />
                    </FormControl>
                    <IconButton onClick={() => postPictureRef.current.click()} sx={{ alignSelf: "flex-start" }}>
                        <AddPhotoAlternate sx={{ width: "45px", height: "45px" }}/>
                    </IconButton>
                    <input type="file" hidden onChange={handleImgChange} ref={postPictureRef}/>
                    {previewImg && (
                        <img src={previewImg} style={{ borderRadius: "8px", width: "100%" }}/>
                    )}
                    <Button loading={isLoading} type="submit" variant="contained" sx={{ py: 1.5 }}>
                        Update Post
                    </Button>
                </Stack>
            </Paper>
        </Box>
    )
}
export default UpdatePostPage