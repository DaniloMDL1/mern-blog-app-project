import { apiSlice } from "@/app/api/apiSlice"

const USERS_URL = "/api/users"

export const usersApiSlice = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        registerUser: builder.mutation({
            query: (formData) => ({
                url: `${USERS_URL}/register`,
                method: "POST",
                body: formData
            }) 
        }),
        logoutUser: builder.mutation({
            query: () => ({
                url: `${USERS_URL}/logout`,
                method: "POST",
            })
        }),
        loginUser: builder.mutation({
            query: (formData) => ({
                url: `${USERS_URL}/login`,
                method: "POST",
                body: formData
            })
        }),
        updateUserProfile: builder.mutation({
            query: (formData) => ({
                url: `${USERS_URL}/profile`,
                method: "PUT",
                body: formData
            }),
            invalidatesTags: ["User"]
        }),
        deleteUserProfile: builder.mutation({
            query: ({ userId }) => ({
                url: `${USERS_URL}/profile/${userId}`,
                method: "DELETE",
            }),
            invalidatesTags: ["User", { type: "Post", id: "LIST" }]
        }),
        getUser: builder.query({
            query: ({ userId }) => ({
                url: `${USERS_URL}/${userId}`,
                method: "GET"
            }),
            providesTags: ["User"]
        })
    })
})

export const { useRegisterUserMutation, useLogoutUserMutation, useLoginUserMutation, useUpdateUserProfileMutation, useDeleteUserProfileMutation, useGetUserQuery } = usersApiSlice