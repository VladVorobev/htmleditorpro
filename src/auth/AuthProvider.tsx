import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { AuthContext, type AuthContextValue } from './authContext'
import { getSupabase, isSupabaseConfigured } from '../lib/supabaseClient'
import { appendTerminalLog } from '../store/terminalStore'

function mapAuthError(message: string): string {
  const m = message.toLowerCase()
  if (m.includes('invalid login')) return 'Неверный email или пароль.'
  if (m.includes('email not confirmed')) return 'Подтвердите email по ссылке из письма.'
  if (m.includes('user already registered')) return 'Этот email уже зарегистрирован.'
  if (m.includes('password')) return 'Слабый пароль или пароли не совпадают.'
  return message || 'Ошибка авторизации.'
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(() => isSupabaseConfigured)

  useEffect(() => {
    if (!isSupabaseConfigured) return
    const sb = getSupabase()!
    void sb.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null)
      setUser(data.session?.user ?? null)
      setLoading(false)
    })
    const { data: sub } = sb.auth.onAuthStateChange((event, sess) => {
      setSession(sess)
      setUser(sess?.user ?? null)
      if (event === 'SIGNED_IN' && sess?.user) {
        appendTerminalLog(
          'success',
          `User logged in (${sess.user.email ?? sess.user.id})`,
        )
      }
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured)
      return { error: 'Облако не настроено: задайте VITE_SUPABASE_URL и VITE_SUPABASE_ANON_KEY.' }
    const { error } = await getSupabase()!.auth.signInWithPassword({ email, password })
    return { error: error ? mapAuthError(error.message) : null }
  }, [])

  const signUp = useCallback(async (email: string, password: string) => {
    if (!isSupabaseConfigured) return { error: 'Облако не настроено.', needsEmailConfirm: false }
    const { data, error } = await getSupabase()!.auth.signUp({ email, password })
    if (error) return { error: mapAuthError(error.message), needsEmailConfirm: false }
    const needsEmailConfirm = Boolean(data.user && !data.session)
    return { error: null, needsEmailConfirm }
  }, [])

  const signOut = useCallback(async () => {
    if (!isSupabaseConfigured) return
    await getSupabase()!.auth.signOut()
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      loading,
      isConfigured: isSupabaseConfigured,
      signIn,
      signUp,
      signOut,
    }),
    [user, session, loading, signIn, signUp, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
