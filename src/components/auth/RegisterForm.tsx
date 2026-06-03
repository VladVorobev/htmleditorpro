import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth'
import {
  validateRegisterEmail,
  validateRegisterPassword,
  validateConfirmPassword,
  type FieldErrors,
} from '../../lib/authValidation'

export function RegisterForm() {
  const { signUp, isConfigured } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState('')
  const [info, setInfo] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')
    setInfo('')
    const eErr = validateRegisterEmail(email)
    const pErr = validateRegisterPassword(password)
    const cErr = validateConfirmPassword(password, confirmPassword)
    if (eErr || pErr || cErr) {
      setErrors({ email: eErr, password: pErr, confirmPassword: cErr })
      return
    }
    setErrors({})
    setSubmitting(true)
    const { error, needsEmailConfirm } = await signUp(email.trim(), password)
    setSubmitting(false)
    if (error) {
      setFormError(error)
      return
    }
    if (needsEmailConfirm) {
      setInfo('Проверьте почту и перейдите по ссылке для подтверждения аккаунта.')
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
          autoComplete="new-password"
          value={password}
          onChange={(ev) => setPassword(ev.target.value)}
        />
        {errors.password ? <span className="authFieldError">{errors.password}</span> : null}
      </label>
      <label className="authLabel">
        Повтор пароля
        <input
          className="authInput"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(ev) => setConfirmPassword(ev.target.value)}
        />
        {errors.confirmPassword ? (
          <span className="authFieldError">{errors.confirmPassword}</span>
        ) : null}
      </label>
      {formError ? <div className="authFormError">{formError}</div> : null}
      {info ? <div className="authFormInfo">{info}</div> : null}
      <button
        className="btn btnPrimary authSubmit transition-all duration-200 ease-out hover:bg-white/10 hover:shadow-lg active:scale-95"
        type="submit"
        disabled={submitting}
      >
        {submitting ? 'Регистрация…' : 'Зарегистрироваться'}
      </button>
      <p className="authMuted">
        Уже есть аккаунт? <Link to="/login">Вход</Link>
      </p>
    </form>
  )
}
