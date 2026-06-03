const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type FieldErrors = {
  email?: string
  password?: string
  confirmPassword?: string
}

export function validateLoginEmail(email: string): string | undefined {
  const t = email.trim()
  if (!t) return 'Введите email.'
  if (!EMAIL_RE.test(t)) return 'Некорректный email.'
  return undefined
}

export function validateLoginPassword(password: string): string | undefined {
  if (!password) return 'Введите пароль.'
  return undefined
}

export function validateRegisterEmail(email: string): string | undefined {
  return validateLoginEmail(email)
}

export function validateRegisterPassword(password: string): string | undefined {
  if (!password) return 'Введите пароль.'
  if (password.length < 8) return 'Пароль не короче 8 символов.'
  if (!/[a-zA-Zа-яА-ЯёЁ]/.test(password)) return 'Пароль должен содержать букву.'
  if (!/[0-9]/.test(password)) return 'Пароль должен содержать цифру.'
  return undefined
}

export function validateConfirmPassword(password: string, confirm: string): string | undefined {
  if (!confirm) return 'Повторите пароль.'
  if (password !== confirm) return 'Пароли не совпадают.'
  return undefined
}
