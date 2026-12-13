import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../app/store'
import { setCredentials, logout } from '../app/authSlice'
import { useLazyGetMeQuery } from '../services/api'

const AuthInitializer = () => {
  const dispatch = useDispatch<AppDispatch>()

  const { token, isInitializing } = useSelector(
    (state: RootState) => state.auth
  )

  const [getMe] = useLazyGetMeQuery()

  useEffect(() => {
    if (!token || !isInitializing) return

    let active = true

    getMe()
      .unwrap()
      .then((response) => {
        if (!active) return

        dispatch(
          setCredentials({
            user: response.user,
            token,
          })
        )
      })
      .catch(() => {
        if (active) {
          dispatch(logout())
        }
      })

    return () => {
      active = false
    }
  }, [token, isInitializing, getMe, dispatch])

  return null
}

export default AuthInitializer