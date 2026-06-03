/**
 * Учебная программа «Академия»: метаданные курсов, объединение уроков и API выборки.
 * Уроки: learnHtmlLessons, learnCssLessons, learnJsLessons; продвинутые — node, react, ai; финальные — sql, git, career; завершение — security, mobile, testing.
 */

export type { LearnCourseId, LearnCourseMeta, LearnLesson, TheoryBlock } from './learnCurriculumTypes'

import { AI_LESSONS } from './learnAiLessons'
import { CAREER_LESSONS } from './learnCareerLessons'
import { CSS_LESSONS } from './learnCssLessons'
import { GIT_LESSONS } from './learnGitLessons'
import { HTML_LESSONS } from './learnHtmlLessons'
import { JS_LESSONS } from './learnJsLessons'
import { MOBILE_LESSONS } from './learnMobileLessons'
import { NODE_LESSONS } from './learnNodeLessons'
import { REACT_LESSONS } from './learnReactLessons'
import { SECURITY_LESSONS } from './learnSecurityLessons'
import { SQL_LESSONS } from './learnSqlLessons'
import { TESTING_LESSONS } from './learnTestingLessons'
import type { LearnCourseMeta, LearnLesson } from './learnCurriculumTypes'

export const LEARN_COURSES: LearnCourseMeta[] = [
  {
    id: 'html5',
    title: 'HTML5: Скелет и структура',
    tagline: 'Документ, текст, медиа, формы, семантика, SEO — от основ до публикации',
    difficulty: 'Beginner',
    durationLabel: '6–8 ч',
    firstLessonId: 'html-01-intro',
  },
  {
    id: 'css3',
    title: 'CSS3: Стиль, дизайн и адаптивность',
    tagline: 'Селекторы, типографика, box model, flex, переменные, media queries',
    difficulty: 'Intermediate',
    durationLabel: '6–8 ч',
    firstLessonId: 'css-01-basics',
  },
  {
    id: 'js',
    title: 'JavaScript: Интерактив и логика',
    tagline: 'Синтаксис, данные, DOM, события и первые шаги в асинхронности',
    difficulty: 'Intermediate',
    durationLabel: '6–8 ч',
    firstLessonId: 'js-01-syntax',
  },
  {
    id: 'node',
    title: 'Node.js & Backend: Серверная архитектура',
    tagline: 'V8, Express, безопасность, REST, fs, стримы, JWT и API заметок',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'node-01-intro-node',
  },
  {
    id: 'react',
    title: 'Modern Frontend: React и инструменты',
    tagline: 'Компоненты, хуки, Vite, Tailwind, Context, Router и dashboard',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'react-01-basics',
  },
  {
    id: 'ai',
    title: 'AI Engineering: Интеграция ИИ',
    tagline: 'LLM, промпты, прокси, стриминг, контекст, безопасность, RAG, ассистент',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'ai-01-llm',
  },
  {
    id: 'sql',
    title: 'SQL & Databases: Работа с данными',
    tagline: 'Реляционная модель, SELECT, JOIN, агрегация, DML, проектирование, транзакции, магазин',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'sql-01-intro',
  },
  {
    id: 'git',
    title: 'Git & DevOps: Развёртывание и контроль',
    tagline: 'Git, ветки, GitHub, Docker, CI/CD, хостинг, мониторинг, полный цикл деплоя',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'git-01-basics',
  },
  {
    id: 'career',
    title: 'Professional Skills & Career: Карьера в IT',
    tagline: 'Паттерны, чистый код, алгоритмы, интервью, Agile, портфолио, путь к Senior',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'career-01-patterns',
  },
  {
    id: 'security',
    title: 'Cybersecurity: Безопасность Web',
    tagline: 'HTTPS и TLS, XSS и CSRF, защита API и sql.js, OAuth и 2FA, OWASP, изоляция WebContainer',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'sec-01-https',
  },
  {
    id: 'mobile',
    title: 'Mobile Development: React Native Web',
    tagline: 'Отличия платформ, View и Text, навигация, Flexbox, сенсоры в браузере, Web Push, бандл',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'mobile-01-world',
  },
  {
    id: 'testing',
    title: 'Software Testing: QA и автоматизация',
    tagline: 'Пирамида тестов, Jest в терминале, компоненты, E2E, TDD, отладка, нагрузка, мини-проект',
    difficulty: 'Advanced',
    durationLabel: '10–14 ч',
    firstLessonId: 'test-01-pyramid',
  },
]

export const LESSONS: LearnLesson[] = [
  ...HTML_LESSONS,
  ...CSS_LESSONS,
  ...JS_LESSONS,
  ...NODE_LESSONS,
  ...REACT_LESSONS,
  ...AI_LESSONS,
  ...SQL_LESSONS,
  ...GIT_LESSONS,
  ...CAREER_LESSONS,
  ...SECURITY_LESSONS,
  ...MOBILE_LESSONS,
  ...TESTING_LESSONS,
]

const LESSON_MAP = new Map(LESSONS.map((l) => [l.id, l]))

export function getLessonById(id: string): LearnLesson | undefined {
  return LESSON_MAP.get(id)
}

export function getLessonsByCourse(courseId: LearnLesson['courseId']): LearnLesson[] {
  return LESSONS.filter((l) => l.courseId === courseId)
}

export const ALL_LESSON_IDS_ORDER = LESSONS.map((l) => l.id)

export function getAdjacentLessons(lessonId: string): { prev: string | null; next: string | null } {
  const i = ALL_LESSON_IDS_ORDER.indexOf(lessonId)
  if (i < 0) return { prev: null, next: null }
  return {
    prev: i > 0 ? ALL_LESSON_IDS_ORDER[i - 1]! : null,
    next: i < ALL_LESSON_IDS_ORDER.length - 1 ? ALL_LESSON_IDS_ORDER[i + 1]! : null,
  }
}
