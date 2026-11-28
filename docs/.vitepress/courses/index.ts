import type { DefaultTheme } from 'vitepress'
import type { Chapter, Course, UpcomingCourse } from './types'
import { artificialIntelligence } from './artificial-intelligence'
import { javascript } from './javascript'
import { objectOrientedProgramming } from './object-oriented-programming'

export type { Chapter, Course, Topic, UpcomingCourse } from './types'

export const courses: Course[] = [javascript, objectOrientedProgramming, artificialIntelligence]

export const upcomingCourses: UpcomingCourse[] = [
  {
    title: 'Python',
    mark: 'PY',
    summary: 'İlk satırdan veri yapılarına, Python ile üretmeye başlayın.',
    tags: ['Sözdizimi', 'Veri yapıları', 'Modüller']
  },
  {
    title: 'Rust',
    mark: 'RS',
    summary: 'Sahiplik, ödünç alma ve bellek güvenliğiyle hızlı sistem programlama.',
    tags: ['Sahiplik', 'Ödünç alma', 'Eşzamanlılık']
  },
  {
    title: 'Veritabanları',
    mark: 'DB',
    summary: 'İlişkisel modelden SQL sorgularına, indekslerden işlemlere veritabanlarının temelleri.',
    tags: ['SQL', 'Veri modelleme', 'İndeksler']
  }
]

export function chapterLink(course: Course, chapter: Chapter): string {
  return `/${course.slug}/${chapter.slug}/`
}

export function topicLink(course: Course, chapter: Chapter, topicSlug: string): string {
  return `/${course.slug}/${chapter.slug}/${topicSlug}`
}

export function topicCount(course: Course): number {
  return course.chapters.reduce((sum, chapter) => sum + chapter.topics.length, 0)
}

export function courseSidebar(course: Course): DefaultTheme.SidebarItem[] {
  return [
    {
      text: course.title,
      items: [{ text: 'Genel bakış', link: `/${course.slug}/` }]
    },
    ...course.chapters.map((chapter) => ({
      text: `Bölüm ${chapter.no} · ${chapter.title}`,
      collapsed: false,
      items: [
        { text: 'Bölüm özeti', link: chapterLink(course, chapter) },
        ...chapter.topics.map((topic) => ({
          text: topic.title,
          link: topicLink(course, chapter, topic.slug)
        }))
      ]
    }))
  ]
}

export function locate(path: string) {
  const clean = path.replace(/\.html$/, '').replace(/\/index$/, '/')
  const [, courseSlug, chapterSlug, topicSlug] = clean.split('/')
  const course = courses.find((c) => c.slug === courseSlug)
  if (!course) return null
  const chapter = course.chapters.find((c) => c.slug === chapterSlug)
  const topicIndex = chapter ? chapter.topics.findIndex((t) => t.slug === topicSlug) : -1
  return {
    course,
    chapter: chapter ?? null,
    topic: chapter && topicIndex >= 0 ? chapter.topics[topicIndex] : null,
    topicNo: topicIndex + 1
  }
}

export interface CoursePage {
  link: string
  title: string
  label: string
  chapter: Chapter
}

export function coursePages(course: Course): CoursePage[] {
  return course.chapters.flatMap((chapter) => [
    { link: chapterLink(course, chapter), title: chapter.title, label: `Bölüm ${chapter.no}`, chapter },
    ...chapter.topics.map((topic, i) => ({
      link: topicLink(course, chapter, topic.slug),
      title: topic.title,
      label: `${chapter.no}.${i + 1}`,
      chapter
    }))
  ])
}
