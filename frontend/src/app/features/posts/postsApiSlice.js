import { apiSlice } from "@/app/api/apiSlice"

const POSTS_URL = "/api/posts"

export const postsApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        createPost: builder.mutation({
            query: (formData) => ({
                url: `${POSTS_URL}/`,
                method: "POST",
                body: formData
            }),
            invalidatesTags: [{ type: "Post", id: "LIST" }]
        }),
        getUserPosts: builder.query({
            query: ({ userId, page = 1, limit = 8 }) => ({
                url: `${POSTS_URL}/user/${userId}?page=${page}&limit=${limit}`,
                method: "GET"
            }),
            providesTags: (result, error, arg) => result?.posts ? [...result.posts.map((post) => ({ type: "Post", id: post._id })), { type: "Post", id: "LIST" }] : [{ type: "Post", id: "LIST" }]
        }),
        getPost: builder.query({
            query: ({ slugOrId }) => ({
                url: `${POSTS_URL}/${slugOrId}`,
                method: "GET"
            }),
            providesTags: (result, error, arg) => result ? [{ type: "Post", id: result._id }] : []
        }),
        getPosts: builder.query({
            query: (params = {}) => {
                const queryString = new URLSearchParams(params).toString()
                return {
                    url: `${POSTS_URL}?${queryString}`,
                    method: "GET"
                }
            },
            providesTags: (result, error, arg) => result?.posts ? [...result.posts.map((post) =>  ({ type: "Post", id: post._id })), { type: "Post", id: "LIST" }] : [{ type: "Post", id: "LIST" }]
        }),
        deletePost: builder.mutation({
            query: ({ postId }) => ({
                url: `${POSTS_URL}/${postId}`,
                method: "DELETE"
            }),
            invalidatesTags: [{ type: "Post", id: "LIST" }]
        }),
        updatePost: builder.mutation({
            query: ({ formData, postId, postPicture }) => ({
                url: `${POSTS_URL}/${postId}`,
                method: "PUT",
                body: {
                    ...formData,
                    postPicture
                }
            }),
            invalidatesTags: (result, error, arg) => [{ type: "Post", id: arg.postId }]
        })
    })
})

export const { useCreatePostMutation, useGetUserPostsQuery, useGetPostQuery, useGetPostsQuery, useDeletePostMutation, useUpdatePostMutation } = postsApiSlice