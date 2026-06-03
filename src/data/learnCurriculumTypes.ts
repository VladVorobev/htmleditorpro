export type LearnCourseId =
  | 'html5'
  | 'css3'
  | 'js'
  | 'node'
  | 'react'
  | 'ai'
  | 'sql'
  | 'git'
  | 'career'
  | 'security'
  | 'mobile'
  | 'testing'

export type TheoryBlock =
  | { type: 'chapter'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'protip'; text: string }
  | { type: 'selfcheck'; items: string[] }

export type LearnCourseMeta = {
  id: LearnCourseId
  title: string
  tagline: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  durationLabel: string
  firstLessonId: string
}

export type LearnLesson = {
  id: string
  courseId: LearnCourseId
  title: string
  blocks: TheoryBlock[]
  sampleCode: string
  sampleLanguage: 'html' | 'css' | 'javascript'
  practice: {
    projectName: string
    entryFileName: string
    files: { name: string; content: string }[]
  }
}
