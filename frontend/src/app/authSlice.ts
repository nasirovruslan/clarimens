import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { User } from '../services/api'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isInitializing: boolean
}

const savedToken = sessionStorage.getItem('clarimens_token')

const initialState: AuthState = {
  user: null,
  token: savedToken,
  isAuthenticated: false,
  isInitializing: Boolean(savedToken),
}

const authSlice = createSlice({
  name: 'auth',

  initialState,

  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user: User
        token: string
      }>
    ) => {
      state.user = action.payload.user
      state.token = action.payload.token
      state.isAuthenticated = true
      state.isInitializing = false
    },

    logout: (state) => {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.isInitializing = false
    },
  },
})

export const { setCredentials, logout } = authSlice.actions

export default authSlice.reducer