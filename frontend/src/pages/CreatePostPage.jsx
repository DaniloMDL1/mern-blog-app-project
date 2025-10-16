import { AddPhotoAlternate, Clear } from "@mui/icons-material"
import { Box, Button, FormControl, IconButton, InputLabel, MenuItem, Paper, Select, Stack, TextField, Typography } from "@mui/material"
import { BLOG_CATEGORIES as categories } from "@/constants/categories"
import { useRef, useState } from "react"
import usePreviewImg from "@/hooks/usePreviewImg"
import { useCreatePostMutation } from "@/app/features/posts/postsApiSlice"
import { toast } from "react-toastify"
import { useNavigate } from "react-router"

const CreatePostPage = () => {
    const [formData, setFormData] = useState({
        title: "",
        category: "",
        content: ""
    })

    const navigate = useNavigate()

    const postPictureRef = useRef(null)

    const { handleImgChange, previewImg, setPreviewImg } = usePreviewImg()

    const [createPost, { isLoading }] = useCreatePostMutation()

    const handleCreatePost = async (e) => {
        e.preventDefault()
        try {
            const response = await createPost({ ...formData, postPicture: previewImg }).unwrap()

            toast.success("Post has been created successfully")

            navigate(`/posts/${response.slug}`)

            setFormData({
                title: "",
                content: "",
                category: ""
            })
            setPreviewImg(null)


        } catch(error) {
            toast.error(error?.data?.message || "Failed to create the post")
        }
    }


    return (
        <Box display={"flex"} justifyContent={"center"} py={6}>
            <Paper sx={{ p: 2, maxWidth: "600px", width: "100%"}}>
                <Typography variant="h5">Create Post</Typography>
                <Stack onSubmit={handleCreatePost} autoComplete="off" component={"form"} gap={3}>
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
                                        maxHeight: 160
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
                        <Box position={"relative"} mt={2}>
                            <Box position={"absolute"} top={"-35px"} right={5}>
                                <IconButton onClick={() => setPreviewImg(null)}>
                                    <Clear />
                                </IconButton>
                            </Box>
                            <img src={previewImg} style={{ borderRadius: "8px", width: "100%" }}/>
                        </Box>
                    )}
                    <Button loading={isLoading} type="submit" variant="contained" sx={{ py: 1.5 }}>
                        Add Post
                    </Button>
                </Stack>
            </Paper>
        </Box>
    )
}
export default CreatePostPage