
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface User {
  id: number
  name: string
  email: string
  role: 'user' | 'admin'
  created_at: string
}

export interface RegisterResponse {
  success: boolean
  message: string
  user: User
}

export const api = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  }),

  tagTypes: ['Users', 'Articles', 'Categories', 'Questions', 'Answers'],

  endpoints: (builder) => ({
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (data) => ({
        url: '/auth/register',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Users'],
    }),
  }),
})

export const { useRegisterMutation } = api
