import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '../app/store'

interface ProtectedRouteProps {
  children: ReactNode
  adminOnly?: boolean
}

function ProtectedRoute({
  children,
  adminOnly = false,
}: ProtectedRouteProps) {
  const {
    user,
    token,
    isAuthenticated,
    isInitializing,
  } = useSelector(
    (state: RootState) => state.auth
  )

  // Sessiyanın yoxlanılmasını gözləyirik
  if (isInitializing) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />

          <p className="text-gray-500">
            Sessiyanız yoxlanılır...
          </p>
        </div>
      </div>
    )
  }

  // Hesaba daxil olmayan istifadəçi
  if (!isAuthenticated || !user || !token) {
    return <Navigate to="/login" replace />
  }

  // Admin səlahiyyəti olmayan istifadəçi
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  // İcazəsi olan istifadəçi
  return <>{children}</>
}

export default ProtectedRoute