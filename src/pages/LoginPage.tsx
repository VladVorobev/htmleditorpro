import { Link } from 'react-router-dom'
import { LoginForm } from '../components/auth/LoginForm'
import { useAuth } from '../auth/useAuth'
import { GUEST_EDITOR_PATH } from '../constants'

export function LoginPage() {
  const { isConfigured } = useAuth()

  return (
    <div className="authPage">
      <div className="authCard">
        <h1 className="authTitle">Вход</h1>
        {!isConfigured ? (
          <p className="authFormError">
            Supabase не настроен. Добавьте в корень проекта файл <code>.env</code> с переменными{' '}
            <code>VITE_SUPABASE_URL</code> и <code>VITE_SUPABASE_ANON_KEY</code>, затем выполните SQL из{' '}
            <code>supabase/schema.sql</code>.
          </p>
        ) : null}
        <LoginForm />
        <p className="authMuted">
          <Link to={GUEST_EDITOR_PATH}>Продолжить без входа (гость)</Link>
        </p>
      </div>
    </div>
  )
}
