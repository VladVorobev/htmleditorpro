import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { GUEST_EDITOR_PATH } from '../constants'

export function HomeRedirect() {
  const { user, loading, isConfigured } = useAuth()

  if (loading) {
    return (
      <div className="authPage">
        <p className="authMuted">Загрузка…</p>
      </div>
    )
  }

  if (user && isConfigured) {
    return <Navigate to="/dashboard" replace />
  }

  return <Navigate to={GUEST_EDITOR_PATH} replace />
}
