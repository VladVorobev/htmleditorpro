import { Link } from 'react-router-dom'
import { RegisterForm } from '../components/auth/RegisterForm'
import { useAuth } from '../auth/useAuth'
import { GUEST_EDITOR_PATH } from '../constants'

export function RegisterPage() {
  const { isConfigured } = useAuth()

  return (
    <div className="authPage">
      <div className="authCard">
        <h1 className="authTitle">Регистрация</h1>
        {!isConfigured ? (
          <p className="authFormError">
            Supabase не настроен. См. инструкции в README и файл <code>supabase/schema.sql</code>.
          </p>
        ) : null}
        <RegisterForm />
        <p className="authMuted">
          <Link to={GUEST_EDITOR_PATH}>Продолжить без регистрации (гость)</Link>
        </p>
      </div>
    </div>
  )
}
