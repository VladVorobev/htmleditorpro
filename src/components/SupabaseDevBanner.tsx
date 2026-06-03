import { useEffect } from 'react'
import { useAuth } from '../auth/useAuth'

export function SupabaseDevBanner() {
  const { isConfigured, loading } = useAuth()

  useEffect(() => {
    if (loading || isConfigured) return
    console.warn(
      '[HTML Editor PRO] Supabase не настроен. Проверьте файл .env (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) и выполните SQL из supabase/schema.sql.',
    )
  }, [loading, isConfigured])

  if (loading || isConfigured) return null

  return (
    <div className="devConfigBanner" role="status">
      <strong>Облако недоступно:</strong> не заданы переменные Supabase. Скопируйте{' '}
      <code className="devConfigCode">.env.example</code> → <code className="devConfigCode">.env</code>, укажите URL и
      anon key, создайте таблицу по <code className="devConfigCode">supabase/schema.sql</code>. В консоли браузера —
      то же предупреждение для разработчика.
    </div>
  )
}
