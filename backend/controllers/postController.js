import asyncHandler from "express-async-handler"
import { v2 as cloudinary } from "cloudinary"
import Post from "../models/postModel.js"
import mongoose from "mongoose"

const createPost = asyncHandler(async (req, res) => {
    const { title, content, category } = req.body
    let { postPicture } = req.body
    const loggedInUserId = req.user._id

    if(!title || !content || !category) {
        res.status(400)
        throw new Error("Title, content and category fields are required")
    }

    if(postPicture) {
        const uploadedResponse = await cloudinary.uploader.upload(postPicture)
        postPicture = uploadedResponse.secure_url 
    }

    const newPost = await Post.create({
        userId: loggedInUserId,
        title,
        content,
        category,
        postPicture: postPicture || ""
    })

    if(newPost) {
        res.status(201).json(newPost)

    } else {
        res.status(400)
        throw new Error("Post couldn't be created")
    }
})

const updatePost = asyncHandler(async (req, res) => {
    const { postId } = req.params
    const { title, content, category } = req.body
    let { postPicture } = req.body
    const loggedInUserId = req.user._id
    const loggedInUserIsAdmin = req.user.isAdmin

    const post = await Post.findById(postId)
    if(!post) {
        res.status(404)
        throw new Error("Post not found")
    }

    if(!loggedInUserIsAdmin && loggedInUserId.toString() !== post.userId.toString()) {
        res.status(401)
        throw new Error("Not authorized to update the post")
    }

    if(postPicture && postPicture !== post.postPicture) {
        if(post.postPicture) {
            await cloudinary.uploader.destroy(post.postPicture.split("/").pop().split(".")[0])
        }

        const uploadedResponse = await cloudinary.uploader.upload(postPicture)
        postPicture = uploadedResponse.secure_url
    }

    post.title = title || post.title
    post.content = content || post.content
    post.category = category || post.category
    post.postPicture = postPicture || post.postPicture

    const updatedPost = await post.save()

    res.status(200).json(updatedPost)
})

const deletePost = asyncHandler(async (req, res) => {
    const { postId } = req.params
    const loggedInUserId = req.user._id
    const loggedInUserIsAdmin = req.user.isAdmin

    const post = await Post.findById(postId)
    if(!post) {
        res.status(404)
        throw new Error("Post not found")
    }

    if(!loggedInUserIsAdmin && loggedInUserId.toString() !== post.userId.toString()) {
        res.status(401)
        throw new Error("Not authorized to delete the post")
    }

    if(post.postPicture) {
        await cloudinary.uploader.destroy(post.postPicture.split("/").pop().split(".")[0])
    }

    await Post.findByIdAndDelete(postId)

    res.status(200).json({ message: "Post has been deleted successfully" })
})

const getAllPosts = asyncHandler(async (req, res) => {
    let { search, category, sort, page = 1, limit = 8, excludeId } = req.query

    page = Number(page)
    limit = Number(limit)

    const query = {
        ...(search && {
            $or: [
                { title: { $regex: search, $options: "i" } },
                { content: { $regex: search, $options: "i" } }
            ]
        }),
        ...(category && { category }),
        ...(excludeId && { _id: { $ne: excludeId }})
    }

    const totalPosts = await Post.countDocuments(query)
    const posts = await Post.find(query).sort(sort === "newest" ? { createdAt: -1 } : { createdAt: 1 }).skip((page - 1) * limit).limit(limit)

    res.status(200).json({ posts, page, totalPages: Math.ceil(totalPosts / limit), totalPosts })
})

const getPost = asyncHandler(async (req, res) => {
    const { slugOrId } = req.params

    let post

    if(mongoose.Types.ObjectId.isValid(slugOrId)) {
        post = await Post.findById(slugOrId)
    } else {
        post = await Post.findOne({ slug: slugOrId })
    }
    if(!post) {
        res.status(404)
        throw new Error("Post not found")
    }

    res.status(200).json(post)
})

const getPostsByUserId = asyncHandler(async (req, res) => {
    let { page = 1, limit = 8 } = req.query
    const { userId } = req.params
    const loggedInUserId = req.user._id

    page = Number(page)
    limit = Number(limit)

    if(loggedInUserId.toString() !== userId.toString()) {
        res.status(401)
        throw new Error("Not authorized to get user posts")
    }

    const totalPosts = await Post.countDocuments({ userId })
    const posts = await Post.find({ userId }).sort({ updatedAt: -1 }).skip((page - 1) * limit).limit(limit)

    res.status(200).json({
        posts,
        page,
        totalPages: Math.ceil(totalPosts / limit),
        totalPosts
    })
})

export { createPost, updatePost, deletePost, getAllPosts, getPost, getPostsByUserId }