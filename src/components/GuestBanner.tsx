import { useAuth } from '../auth/useAuth'

export function GuestBanner() {
  const { user, isConfigured, loading } = useAuth()

  if (loading || user || !isConfigured) return null

  return (
    <div className="guestBanner" role="status">
      <span>
        <strong>Гостевой режим:</strong> проект хранится только в этом браузере (IndexedDB). Облачное сохранение и
        синхронизация недоступны.
      </span>
    </div>
  )
}
