const STORAGE_PREFIX = 'html-editor-pro:learn-progress:v1'

export const LEARN_PROGRESS_EVENT = 'he-learn-progress'

export function learnProgressStorageKey(userId: string | null | undefined): string {
  if (userId) return `${STORAGE_PREFIX}:user:${userId}`
  return `${STORAGE_PREFIX}:guest`
}

export function readLessonProgress(userId: string | null | undefined = null): Set<string> {
  const key = learnProgressStorageKey(userId)
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return new Set()
    const arr = JSON.parse(raw) as unknown
    if (!Array.isArray(arr)) return new Set()
    return new Set(arr.filter((x): x is string => typeof x === 'string'))
  } catch {
    return new Set()
  }
}

export function markLessonComplete(lessonId: string, userId: string | null | undefined = null) {
  const key = learnProgressStorageKey(userId)
  const next = readLessonProgress(userId)
  next.add(lessonId)
  localStorage.setItem(key, JSON.stringify([...next]))
  window.dispatchEvent(new Event(LEARN_PROGRESS_EVENT))
}

export function isLessonComplete(
  lessonId: string,
  cache?: Set<string>,
  userId: string | null | undefined = null,
): boolean {
  const s = cache ?? readLessonProgress(userId)
  return s.has(lessonId)
}
