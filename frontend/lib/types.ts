export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced'

export interface UserInput {
  careerGoal: string
  currentSkills: string[]
  experienceLevel: ExperienceLevel
  dailyStudyTime: number
}

export interface WeeklyGoal {
  week: number
  title: string
  objectives: string[]
  hours: number
}

export interface Technology {
  name: string
  icon: string
  category: string
  priority: 'essential' | 'recommended' | 'optional'
  description: string
}

export interface Project {
  title: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  technologies: string[]
  duration: string
}

export interface RoadmapPhase {
  phase: number
  title: string
  duration: string
  description: string
  topics: string[]
  milestones: string[]
}

export interface LearningPath {
  id: string
  careerGoal: string
  totalDuration: string
  totalHours: number
  roadmap: RoadmapPhase[]
  weeklyGoals: WeeklyGoal[]
  technologies: Technology[]
  projects: Project[]
  createdAt: Date
}
