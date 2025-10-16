import asyncHandler from "express-async-handler"
import User from "../models/userModel.js"
import generateToken from "../utils/generateToken.js"
import { v2 as cloudinary } from "cloudinary"
import Post from "../models/postModel.js"

const register = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body

    if(!username || !email || !password) {
        res.status(400)
        throw new Error("All fields are required")
    }

    if(password.length < 6) {
        res.status(400)
        throw new Error("Password must be at least 6 characters")
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if(!emailRegex.test(email)) {
        res.status(400)
        throw new Error("Provide a valid email address")
    }

    const user = await User.findOne({ $or: [{ email }, { username }]})
    if(user) {
        res.status(400)
        throw new Error("User with that email or username already exists")
    }

    const newUser = await User.create({
        username,
        email,
        password
    })

    if(newUser) {
        generateToken(res, newUser._id)

        res.status(201).json({
            _id: newUser._id,
            username: newUser.username,
            email: newUser.email
        })

    } else {
        res.status(400)
        throw new Error("User couldn't be created")
    }

})

const login = asyncHandler(async (req, res) => {
    const { email, password } = req.body

    if(!email || !password) {
        res.status(400)
        throw new Error("All fields are required")
    }

    const user = await User.findOne({ email })

    if(user && (await user.matchPassword(password))) {
        generateToken(res, user._id)

        const { password: hashedPassword, ...userInfo } = user._doc

        res.status(200).json(userInfo)

    } else {
        res.status(400)
        throw new Error("Invalid email or username")
    }
    
})

const logout = asyncHandler(async (req, res) => {
    res.cookie("token", "", {
        httpOnly: true,
        expires: new Date(0)
    })

    res.status(200).json({ message: "Logged out successfully" })
})

const updateUserProfile = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body
    let { avatar } = req.body
    const loggedInUserId = req.user._id

    const user = await User.findById(loggedInUserId)
    if(!user) {
        res.status(404)
        throw new Error("User not found")
    }

    if(password) {
        if(password.length < 6) {
            res.status(400)
            throw new Error("Password must be at least 6 characters")
        }
        user.password = password
    }

    if(avatar) {
        if(user.avatar) {
            await cloudinary.uploader.destroy(user.avatar.split("/").pop().split(".")[0])
        }
        const uploadedResponse = await cloudinary.uploader.upload(avatar)
        avatar = uploadedResponse.secure_url
    }

    if(email && email !== user.email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(!emailRegex.test(email)) {
            res.status(400)
            throw new Error("Provide a valid email address")
        }
        const emailExists = await User.findOne({ email })
        if(emailExists) {
            res.status(400)
            throw new Error("Email address is already in use")
        }

        user.email = email
    }

    if(username && username !== user.username) {
        const usernameExists = await User.findOne({ username })
        if(usernameExists) {
            res.status(400)
            throw new Error("Username is already in use")
        }

        user.username = username
    }

    user.avatar = avatar || user.avatar

    const updatedUser = await user.save()

    const { password: hashedPassword, ...userInfo} = updatedUser._doc

    res.status(200).json(userInfo)
})

const getUser = asyncHandler(async (req, res) => {
    const { userId } = req.params

    const user = await User.findById(userId).select("-password")
    if(!user) {
        res.status(404)
        throw new Error("User not found")
    }
    
    res.status(200).json(user)
})

const deleteUser = asyncHandler(async (req, res) => {
    const { userId } = req.params
    const loggedInUserId = req.user._id
    const loggedInUserIsAdmin = req.user.isAdmin

    if(!loggedInUserIsAdmin && loggedInUserId.toString() !== userId) {
        res.status(401)
        throw new Error("Unauthorized to delete other user's profile")
    }

    const user = await User.findById(userId)
    if(!user) {
        res.status(404)
        throw new Error("User not found")
    }

    if(user.avatar) {
        await cloudinary.uploader.destroy(user.avatar.split("/").pop().split(".")[0])
    }

    await User.findByIdAndDelete(userId)
    await Post.deleteMany({ userId })

    if(loggedInUserId.toString() === userId) {
        res.cookie("token", "", {
            httpOnly: true,
            expires: new Date(0)
        })
    }

    res.status(200).json({ message: "User has been deleted successfully" })
})

const getAllUsers = asyncHandler(async (req, res) => {
    const loggedInUserIsAdmin = req.user.isAdmin
    if(!loggedInUserIsAdmin) {
        res.status(401)
        throw new Error("Not authorized to get all users")
    }

    const users = await User.find().select("-password").sort({ isAdmin: -1 })

    res.status(200).json(users)
})

export { register, login, logout, updateUserProfile, getUser, deleteUser, getAllUsers }
