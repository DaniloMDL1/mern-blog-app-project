import express from "express"
import { deleteUser, getAllUsers, getUser, login, logout, register, updateUserProfile } from "../controllers/userController.js"
import { protect } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/all", protect, getAllUsers)
router.get("/:userId", getUser)
router.post("/register", register)
router.post("/login", login)
router.post("/logout", logout)
router.put("/profile", protect, updateUserProfile)
router.delete("/profile/:userId", protect, deleteUser)

export default router