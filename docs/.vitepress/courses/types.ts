export interface Topic {
  slug: string
  title: string
  summary: string
}

export interface Chapter {
  no: number
  slug: string
  title: string
  summary: string
  topics: Topic[]
}

export interface UpcomingCourse {
  title: string
  mark: string
  summary: string
  tags: string[]
}

export interface Course {
  slug: string
  title: string
  titleLang?: string
  mark: string
  summary: string
  chapters: Chapter[]
}
