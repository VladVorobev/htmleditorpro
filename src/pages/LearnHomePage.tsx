import {
  Braces,
  Briefcase,
  CheckCircle,
  CheckCircle2,
  Circle,
  Database,
  GitBranch,
  Layers,
  LayoutTemplate,
  Palette,
  Server,
  Shield,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth/useAuth'
import { LearnFooter } from '../components/learn/LearnFooter'
import { GUEST_EDITOR_PATH } from '../constants'
import { LEARN_COURSES, getLessonsByCourse, type LearnCourseId } from '../data/learnCurriculum'
import { useLearnProgressSet } from '../hooks/useLearnProgress'
import { isLessonComplete } from '../lib/learnProgress'

const courseIcons: Record<LearnCourseId, typeof LayoutTemplate> = {
  html5: LayoutTemplate,
  css3: Palette,
  js: Braces,
  node: Server,
  react: Layers,
  ai: Sparkles,
  sql: Database,
  git: GitBranch,
  career: Briefcase,
  security: Shield,
  mobile: Smartphone,
  testing: CheckCircle,
}

export function LearnHomePage() {
  const { user, loading } = useAuth()
  const progressUserId = user?.id ?? null
  const progress = useLearnProgressSet()
  const [animateProgress, setAnimateProgress] = useState(false)

  useEffect(() => {
    const t = window.setTimeout(() => setAnimateProgress(true), 40)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className="learnRoot">
      <header className="learnHero">
        <div className="learnHeroGlow" aria-hidden="true" />
        <p className="learnEyebrow">Education Center</p>
        <h1 className="learnTitle">Академия HTML Editor PRO</h1>
        <p className="learnSubtitle">Путь от новичка до Pro</p>
        <p className="learnLead">
          Структурированные треки по HTML, CSS и JavaScript с практикой сразу в редакторе — без переключения
          контекста.
        </p>
        <div className="learnHeroActions">
          <Link className="learnBtn learnBtnGhost" to={GUEST_EDITOR_PATH}>
            Открыть редактор
          </Link>
        </div>
      </header>

      <section className="learnCourses">
        {LEARN_COURSES.map((course) => {
          const Icon = courseIcons[course.id]
          const lessons = getLessonsByCourse(course.id)
          const doneCount = loading
            ? 0
            : lessons.filter((l) => isLessonComplete(l.id, progress, progressUserId)).length

          return (
            <article key={course.id} className="learnCourseCard">
              <div className="learnCourseCardTop">
                <div className="learnCourseIcon" aria-hidden="true">
                  <Icon size={28} strokeWidth={1.75} />
                </div>
                <div className="learnCourseMeta">
                  <span className="learnBadge learnBadgeDifficulty">{course.difficulty}</span>
                  <span className="learnBadge learnBadgeTime">{course.durationLabel}</span>
                </div>
              </div>
              <h2 className="learnCourseTitle">{course.title}</h2>
              <p className="learnCourseTagline">{course.tagline}</p>
              <p className="learnCourseProgress">
                Пройдено уроков:{' '}
                <strong>
                  {doneCount}/{lessons.length}
                </strong>
              </p>
              <div className="mt-1">
                <div className="h-2 w-full overflow-hidden rounded-full border border-white/10 bg-black/20">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-[width] duration-400 ease-out"
                    style={{
                      width: animateProgress && !loading ? `${Math.round((doneCount / Math.max(1, lessons.length)) * 100)}%` : '0%',
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>
              <ul className="learnLessonList">
                {lessons.map((lesson) => {
                  const done = !loading && isLessonComplete(lesson.id, progress, progressUserId)
                  return (
                    <li key={lesson.id}>
                      <Link className="learnLessonLink" to={`/learn/${lesson.id}`}>
                        {done ? (
                          <CheckCircle2 className="learnLessonIcon learnLessonIconDone" size={18} aria-hidden />
                        ) : (
                          <Circle className="learnLessonIcon" size={18} aria-hidden />
                        )}
                        <span>{lesson.title}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <Link className="learnBtn learnBtnPrimary learnCourseCta" to={`/learn/${course.firstLessonId}`}>
                Начать обучение
              </Link>
            </article>
          )
        })}
      </section>

      <LearnFooter />
    </div>
  )
}
