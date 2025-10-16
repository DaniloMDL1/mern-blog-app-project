import mongoose from "mongoose"
import slugify from "slugify"

const postSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        postPicture: {
            type: String,
            default: ""
        },
        title: {
            type: String,
            required: true
        },
        slug: {
            type: String,
            unique: true,
            lowercase: true
        },
        content: {
            type: String,
            required: true
        },
        category: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
)

postSchema.pre("save", async function(next) {
    if(!this.isModified("title")) {
        next()
    }

    this.slug = slugify(this.title, { lower: true, strict: true }) + "-" + Date.now()
})

const Post = mongoose.model("Post", postSchema)

export default Post