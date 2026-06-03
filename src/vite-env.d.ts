/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_ANON_KEY?: string
  /** Базовый URL AI backend (без /api/...). Пусто — относительный /api (прокси Vite или тот же origin). */
  readonly VITE_AI_API_URL?: string
  /** true — ответы-заглушки без сети (только для UI). */
  readonly VITE_AI_MOCK?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
