import { computed } from 'vue'
import type { Course } from '../../courses'
import { courses, topicLink } from '../../courses'
import { useProgress } from './progress'

export const GLOBE_HASH = '#kure'

interface Resume {
  started: boolean
  finished: boolean
  label: string
  link: string
}

function resumeCourse(course: Course, isRead: (path: string) => boolean): Resume {
  const links = course.chapters.flatMap((chapter) => chapter.topics.map((topic) => topicLink(course, chapter, topic.slug)))
  const next = links.find((link) => !isRead(link))
  const started = links.some((link) => isRead(link))
  const finished = links.length > 0 && !next

  if (finished) return { started, finished, label: 'Tekrar göz at', link: `/${course.slug}/` }
  return { started, finished, label: started ? 'Devam et' : 'Öğrenmeye başla', link: next ?? `/${course.slug}/` }
}

export function useResumeAction() {
  const { isRead } = useProgress()
  return computed<Resume>(() => {
    const current = courses
      .map((course) => resumeCourse(course, isRead))
      .find((resume) => resume.started && !resume.finished)
    return current ?? { started: false, finished: false, label: 'Keşfe başlayın', link: `/${GLOBE_HASH}` }
  })
}
