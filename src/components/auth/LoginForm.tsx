import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'
import {
  validateLoginEmail,
  validateLoginPassword,
  type FieldErrors,
} from '../../lib/authValidation'

export function LoginForm() {
  const { signIn, isConfigured } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    const eErr = validateLoginEmail(email)
    const pErr = validateLoginPassword(password)
    if (eErr || pErr) {
      setErrors({ email: eErr, password: pErr })
      return
    }
    setErrors({})
    setSubmitting(true)
    const { error } = await signIn(email.trim(), password)
    setSubmitting(false)
    if (error) {
      setFormError(error)
      return
    }
    navigate(isConfigured ? '/dashboard' : '/editor', { replace: true })
  }

  return (
    <form className="authForm" onSubmit={(e) => void onSubmit(e)}>
      <label className="authLabel">
        Email
        <input
          className="authInput"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
        />
        {errors.email ? <span className="authFieldError">{errors.email}</span> : null}
      </label>
      <label className="authLabel">
        Пароль
        <input
          className="authInput"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(ev) => setPassword(ev.target.value)}
        />
        {errors.password ? <span className="authFieldError">{errors.password}</span> : null}
      </label>
      {formError ? <div className="authFormError">{formError}</div> : null}
      <button
        className="btn btnPrimary authSubmit transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95"
        type="submit"
        disabled={submitting}
      >
        {submitting ? 'Вход…' : 'Войти'}
      </button>
      <p className="authMuted">
        Нет аккаунта? <Link to="/register">Регистрация</Link>
      </p>
    </form>
  )
}
