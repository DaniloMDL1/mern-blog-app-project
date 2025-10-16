import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import path from "path"
import { v2 as cloudinary } from "cloudinary"
import connectMongoDB from "./config/db.js"
import userRoutes from "./routes/userRoutes.js"
import postRoutes from "./routes/postRoutes.js"
import { errorHandler, notFound } from "./middleware/errorMiddleware.js"

const __dirname = path.resolve()
dotenv.config()
const app = express()

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true, limit: "10mb" }))
app.use(cookieParser())

// routes
app.use("/api/users", userRoutes)
app.use("/api/posts", postRoutes)

if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "frontend/dist")))

    app.get("*", (req, res) => {
        res.sendFile(path.resolve((__dirname, "frontend", "dist", "index.html")))
    })
}

// middlewares
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 6001
connectMongoDB()

app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`)
})