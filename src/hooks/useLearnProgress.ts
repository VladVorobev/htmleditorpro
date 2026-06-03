import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../auth/useAuth'
import { LEARN_PROGRESS_EVENT, readLessonProgress } from '../lib/learnProgress'

/**
 * Прогресс уроков: отдельный ключ для гостя и для каждого user id.
 * Пока Supabase-сессия в состоянии loading, возвращаем пустой Set — иначе до появления user
 * читался бы гостевой ключ и прогресс «перетекал» на новый аккаунт.
 */
export function useLearnProgressSet() {
  const { user, loading } = useAuth()
  const userId = user?.id ?? null
  const [tick, setTick] = useState(0)

  const done = useMemo(() => {
    void tick
    if (loading) return new Set<string>()
    return readLessonProgress(userId)
  }, [userId, loading, tick])

  useEffect(() => {
    if (loading) return
    const sync = () => setTick((t) => t + 1)
    window.addEventListener(LEARN_PROGRESS_EVENT, sync)
    return () => window.removeEventListener(LEARN_PROGRESS_EVENT, sync)
  }, [userId, loading])

  return done
}
