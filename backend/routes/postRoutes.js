import express from "express"
import { protect } from "../middleware/authMiddleware.js"
import { createPost, deletePost, getAllPosts, getPost, getPostsByUserId, updatePost } from "../controllers/postController.js"

const router = express.Router()

router.get("/", getAllPosts)
router.get("/user/:userId", protect, getPostsByUserId)
router.get("/:slugOrId", getPost)
router.post("/", protect, createPost)
router.put("/:postId", protect, updatePost)
router.delete("/:postId", protect, deletePost)

export default router