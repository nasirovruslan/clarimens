import { configureStore } from '@reduxjs/toolkit'
import { api } from '../services/api'
import authReducer from './authSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [api.reducerPath]: api.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
})

// ==========================================
// SESSION — TOKENİN SAXLANILMASI
// ==========================================

let previousToken = store.getState().auth.token

store.subscribe(() => {
  const currentToken = store.getState().auth.token

  if (currentToken !== previousToken) {
    previousToken = currentToken

    if (currentToken) {
      sessionStorage.setItem(
        'clarimens_token',
        currentToken
      )
    } else {
      sessionStorage.removeItem('clarimens_token')
    }
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch