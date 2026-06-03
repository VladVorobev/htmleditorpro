import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { LearnCodePanel } from '../components/learn/LearnCodePanel'
import { LearnFooter } from '../components/learn/LearnFooter'
import { LearnTheory } from '../components/learn/LearnTheory'
import { GUEST_EDITOR_PATH, SESSION_LEARN_IMPORT } from '../constants'
import { getAdjacentLessons, getLessonById } from '../data/learnCurriculum'
import { buildLearnImportPayload } from '../lib/learnBootstrap'
import { markLessonComplete } from '../lib/learnProgress'

export function LearnLessonPage() {
  const { user } = useAuth()
  const progressUserId = user?.id ?? null
  const { lessonId } = useParams<{ lessonId: string }>()
  const navigate = useNavigate()
  const lesson = lessonId ? getLessonById(lessonId) : undefined
  const { prev, next } = lesson ? getAdjacentLessons(lesson.id) : { prev: null, next: null }

  const openInEditor = () => {
    if (!lesson) return
    const payload = buildLearnImportPayload(
      lesson.practice.projectName,
      lesson.practice.files,
      lesson.practice.entryFileName,
    )
    try {
      sessionStorage.setItem(SESSION_LEARN_IMPORT, JSON.stringify(payload))
      markLessonComplete(lesson.id, progressUserId)
      navigate(GUEST_EDITOR_PATH)
    } catch (e) {
      console.error(e)
      alert('Не удалось подготовить проект. Попробуйте ещё раз.')
    }
  }

  if (!lesson) {
    return (
      <div className="learnRoot learnRootNarrow">
        <p className="learnError">Урок не найден.</p>
        <Link className="learnBtn learnBtnGhost" to="/learn">
          К курсам
        </Link>
        <LearnFooter />
      </div>
    )
  }

  return (
    <div className="learnRoot learnLessonPage">
      <div className="learnLessonTopBar">
        <Link className="learnBackLink" to="/learn">
          <ArrowLeft size={18} aria-hidden />
          Назад к курсам
        </Link>
        <h1 className="learnLessonTitle">{lesson.title}</h1>
      </div>

      <div className="learnLessonGrid">
        <div className="learnLessonTheory">
          <LearnTheory blocks={lesson.blocks} />
        </div>
        <aside className="learnLessonAside">
          <LearnCodePanel code={lesson.sampleCode} language={lesson.sampleLanguage} />
          <button type="button" className="learnBtn learnBtnPrimary learnTryBtn" onClick={openInEditor}>
            Попробовать в редакторе
          </button>
          <p className="learnTryHint">
            Создаётся временный гостевой проект с кодом урока и открывается редактор. Прогресс урока сохраняется
            локально.
          </p>
        </aside>
      </div>

      <nav className="learnLessonNav" aria-label="Навигация по урокам">
        {prev ? (
          <Link className="learnNavBtn" to={`/learn/${prev}`}>
            <ChevronLeft size={18} aria-hidden />
            Предыдущий урок
          </Link>
        ) : (
          <span className="learnNavBtn learnNavBtnDisabled">Предыдущий урок</span>
        )}
        {next ? (
          <Link className="learnNavBtn learnNavBtnNext" to={`/learn/${next}`}>
            Следующий урок
            <ChevronRight size={18} aria-hidden />
          </Link>
        ) : (
          <span className="learnNavBtn learnNavBtnDisabled learnNavBtnNext">Следующий урок</span>
        )}
      </nav>

      <LearnFooter />
    </div>
  )
}
