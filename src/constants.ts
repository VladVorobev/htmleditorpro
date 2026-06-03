export const STORAGE_IDB_KEY = 'html-editor-pro:project:v1'
/** Локальный кэш гостевого редактора (без project UUID). */
export const STORAGE_LOCAL_GUEST_KEY = 'html-editor-pro:local:guest'
export const PREVIEW_DEBOUNCE_MS = 300

export function storageKeyForCloudProject(projectId: string) {
  return `html-editor-pro:local:${projectId}`
}

/** Одноразовый импорт проекта из раздела «Академия» при переходе в /editor */
export const SESSION_LEARN_IMPORT = 'he_learn_editor_import'

/** Гостевой редактор для авторизованных (без /editor — редирект на «Мои проекты»). */
export const GUEST_EDITOR_PATH = '/editor/guest' as const

/** Один раз показываем welcome fullstack-демо при первом гостевом входе без сохранённого проекта. */
export const WELCOME_DEMO_STORAGE_KEY = 'html-editor-pro:welcome-fullstack-demo-v1'
