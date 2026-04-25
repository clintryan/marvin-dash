export interface ActivityRing {
  current: number
  goal: number
}

export interface Health {
  activity_rings: {
    move: ActivityRing
    exercise: ActivityRing
    stand: ActivityRing
  }
  sleep_hours: number
  drinks_today: number
  last_meal: string
  fasting_hours: number
  workout_done: boolean
}

export interface AgendaItem {
  time: string
  label: string
  type: 'cmis' | 'fluent_rx'
}

export interface Wins {
  week_of: string
  items: string[]
  intention: string
  last_updated: string
}

export interface Mood {
  today_score: number
  mood_streak: number
  last_journal_snippet: string
  logged_today: boolean
}

export interface Personal {
  greeting_name: string
  location: string
  mood: Mood
  health: Health
  agenda: AgendaItem[]
  wins: Wins
}

export interface UpcomingSession {
  day: string
  time: string
  student: string
}

export interface ReportStatus {
  student: string
  filed: boolean
}

export interface FluentRx {
  sessions_this_month: number
  sessions_last_month: number
  upcoming: UpcomingSession[]
  report_status: ReportStatus[]
}

export interface ClassNote {
  date: string
  text: string
}

export interface PrepItem {
  label: string
  done: boolean
}

export interface CMIS {
  stress_level: number
  class_notes: ClassNote[]
  prep_checklist: PrepItem[]
}

export interface Teaching {
  fluent_rx: FluentRx
  cmis: CMIS
}

export interface DashboardData {
  generated_at: string
  personal: Personal
  teaching: Teaching
}
