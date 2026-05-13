import { LearningPath, UserInput } from './types'

export function generateLearningPath(input: UserInput): LearningPath {
  const goalLower = input.careerGoal.toLowerCase()
  
  // Determine the career focus
  const isFrontend = goalLower.includes('frontend') || goalLower.includes('front-end') || goalLower.includes('react')
  const isBackend = goalLower.includes('backend') || goalLower.includes('back-end') || goalLower.includes('node')
  const isFullstack = goalLower.includes('fullstack') || goalLower.includes('full-stack') || goalLower.includes('full stack')
  const isData = goalLower.includes('data') || goalLower.includes('machine learning') || goalLower.includes('ai')
  const isDevOps = goalLower.includes('devops') || goalLower.includes('cloud') || goalLower.includes('infrastructure')
  
  // Calculate duration based on experience and study time
  const baseWeeks = input.experienceLevel === 'beginner' ? 24 : input.experienceLevel === 'intermediate' ? 16 : 12
  const adjustedWeeks = Math.ceil(baseWeeks * (2 / input.dailyStudyTime))
  const totalHours = adjustedWeeks * 7 * input.dailyStudyTime

  const technologies = getTechnologies(isFrontend, isBackend, isFullstack, isData, isDevOps)
  const roadmap = getRoadmap(input.experienceLevel, isFrontend, isBackend, isFullstack, isData, isDevOps)
  const weeklyGoals = getWeeklyGoals(input.dailyStudyTime, adjustedWeeks)
  const projects = getProjects(isFrontend, isBackend, isFullstack, isData, isDevOps)

  return {
    id: Math.random().toString(36).substring(7),
    careerGoal: input.careerGoal,
    totalDuration: `${adjustedWeeks} weeks`,
    totalHours,
    roadmap,
    weeklyGoals,
    technologies,
    projects,
    createdAt: new Date(),
  }
}

function getTechnologies(isFrontend: boolean, isBackend: boolean, isFullstack: boolean, isData: boolean, isDevOps: boolean) {
  if (isFullstack || (!isFrontend && !isBackend && !isData && !isDevOps)) {
    return [
      { name: 'React', icon: '⚛️', category: 'Frontend', priority: 'essential' as const, description: 'Modern UI library for building interactive interfaces' },
      { name: 'Next.js', icon: '▲', category: 'Framework', priority: 'essential' as const, description: 'Full-stack React framework with SSR and API routes' },
      { name: 'TypeScript', icon: '📘', category: 'Language', priority: 'essential' as const, description: 'Type-safe JavaScript for better developer experience' },
      { name: 'Node.js', icon: '🟢', category: 'Backend', priority: 'essential' as const, description: 'JavaScript runtime for server-side development' },
      { name: 'PostgreSQL', icon: '🐘', category: 'Database', priority: 'essential' as const, description: 'Powerful relational database system' },
      { name: 'Tailwind CSS', icon: '🎨', category: 'Styling', priority: 'recommended' as const, description: 'Utility-first CSS framework for rapid UI development' },
      { name: 'Git', icon: '📦', category: 'Tools', priority: 'essential' as const, description: 'Version control system for code management' },
      { name: 'Docker', icon: '🐳', category: 'DevOps', priority: 'recommended' as const, description: 'Containerization platform for deployment' },
    ]
  }
  
  if (isFrontend) {
    return [
      { name: 'React', icon: '⚛️', category: 'Framework', priority: 'essential' as const, description: 'Modern UI library for building interactive interfaces' },
      { name: 'TypeScript', icon: '📘', category: 'Language', priority: 'essential' as const, description: 'Type-safe JavaScript for better developer experience' },
      { name: 'Next.js', icon: '▲', category: 'Framework', priority: 'essential' as const, description: 'Full-stack React framework with SSR' },
      { name: 'Tailwind CSS', icon: '🎨', category: 'Styling', priority: 'essential' as const, description: 'Utility-first CSS framework' },
      { name: 'Framer Motion', icon: '🎭', category: 'Animation', priority: 'recommended' as const, description: 'Production-ready animation library' },
      { name: 'Testing Library', icon: '🧪', category: 'Testing', priority: 'recommended' as const, description: 'Testing utilities for React' },
    ]
  }
  
  if (isBackend) {
    return [
      { name: 'Node.js', icon: '🟢', category: 'Runtime', priority: 'essential' as const, description: 'JavaScript runtime for server-side' },
      { name: 'TypeScript', icon: '📘', category: 'Language', priority: 'essential' as const, description: 'Type-safe JavaScript' },
      { name: 'PostgreSQL', icon: '🐘', category: 'Database', priority: 'essential' as const, description: 'Relational database system' },
      { name: 'Redis', icon: '🔴', category: 'Cache', priority: 'recommended' as const, description: 'In-memory data store' },
      { name: 'Docker', icon: '🐳', category: 'DevOps', priority: 'essential' as const, description: 'Containerization platform' },
      { name: 'GraphQL', icon: '◼️', category: 'API', priority: 'recommended' as const, description: 'Query language for APIs' },
    ]
  }
  
  if (isData) {
    return [
      { name: 'Python', icon: '🐍', category: 'Language', priority: 'essential' as const, description: 'Primary language for data science' },
      { name: 'Pandas', icon: '🐼', category: 'Data', priority: 'essential' as const, description: 'Data manipulation library' },
      { name: 'TensorFlow', icon: '🧠', category: 'ML', priority: 'essential' as const, description: 'Machine learning framework' },
      { name: 'Jupyter', icon: '📓', category: 'Tools', priority: 'essential' as const, description: 'Interactive computing' },
      { name: 'SQL', icon: '🗄️', category: 'Database', priority: 'essential' as const, description: 'Database query language' },
      { name: 'Scikit-learn', icon: '📊', category: 'ML', priority: 'recommended' as const, description: 'Machine learning library' },
    ]
  }
  
  return [
    { name: 'AWS', icon: '☁️', category: 'Cloud', priority: 'essential' as const, description: 'Cloud computing platform' },
    { name: 'Terraform', icon: '🏗️', category: 'IaC', priority: 'essential' as const, description: 'Infrastructure as code' },
    { name: 'Kubernetes', icon: '☸️', category: 'Orchestration', priority: 'essential' as const, description: 'Container orchestration' },
    { name: 'Docker', icon: '🐳', category: 'Containers', priority: 'essential' as const, description: 'Containerization platform' },
    { name: 'Linux', icon: '🐧', category: 'OS', priority: 'essential' as const, description: 'Operating system fundamentals' },
    { name: 'CI/CD', icon: '🔄', category: 'Automation', priority: 'essential' as const, description: 'Continuous integration/deployment' },
  ]
}

function getRoadmap(level: string, isFrontend: boolean, isBackend: boolean, isFullstack: boolean, isData: boolean, isDevOps: boolean) {
  const phases = []
  
  if (level === 'beginner') {
    phases.push({
      phase: 1,
      title: 'Foundations',
      duration: '4 weeks',
      description: 'Build a solid foundation in programming fundamentals and core concepts',
      topics: ['Programming basics', 'Git version control', 'Command line', 'Problem solving'],
      milestones: ['Complete 50 coding exercises', 'Set up development environment', 'Create first repository'],
    })
  }
  
  if (isFullstack || (!isFrontend && !isBackend && !isData && !isDevOps)) {
    phases.push(
      {
        phase: phases.length + 1,
        title: 'Frontend Development',
        duration: '6 weeks',
        description: 'Master modern frontend technologies and build interactive user interfaces',
        topics: ['HTML/CSS fundamentals', 'JavaScript ES6+', 'React components', 'State management', 'Responsive design'],
        milestones: ['Build 3 frontend projects', 'Master React hooks', 'Create responsive layouts'],
      },
      {
        phase: phases.length + 2,
        title: 'Backend Development',
        duration: '6 weeks',
        description: 'Learn server-side development, APIs, and database management',
        topics: ['Node.js fundamentals', 'REST API design', 'Database design', 'Authentication', 'Security best practices'],
        milestones: ['Build REST API', 'Implement authentication', 'Design database schema'],
      },
      {
        phase: phases.length + 3,
        title: 'Full-Stack Integration',
        duration: '4 weeks',
        description: 'Combine frontend and backend skills to build complete applications',
        topics: ['Full-stack architecture', 'API integration', 'Deployment', 'Performance optimization'],
        milestones: ['Deploy full-stack app', 'Implement CI/CD', 'Optimize performance'],
      }
    )
  }
  
  return phases.length > 0 ? phases : [
    {
      phase: 1,
      title: 'Core Skills',
      duration: '4 weeks',
      description: 'Master the essential skills for your career path',
      topics: ['Fundamentals', 'Best practices', 'Tools setup'],
      milestones: ['Complete initial assessment', 'Set up environment'],
    },
    {
      phase: 2,
      title: 'Advanced Concepts',
      duration: '6 weeks',
      description: 'Deep dive into advanced topics and patterns',
      topics: ['Advanced patterns', 'Architecture', 'Optimization'],
      milestones: ['Build complex project', 'Master advanced concepts'],
    },
    {
      phase: 3,
      title: 'Professional Development',
      duration: '4 weeks',
      description: 'Prepare for real-world professional work',
      topics: ['Portfolio building', 'Interview prep', 'Best practices'],
      milestones: ['Complete portfolio', 'Practice interviews'],
    },
  ]
}

function getWeeklyGoals(dailyHours: number, totalWeeks: number) {
  const goals = []
  const weeklyHours = dailyHours * 7
  
  for (let i = 1; i <= Math.min(totalWeeks, 12); i++) {
    const phase = i <= 4 ? 'Foundation' : i <= 8 ? 'Building' : 'Mastery'
    goals.push({
      week: i,
      title: `Week ${i}: ${phase} Phase`,
      objectives: getWeekObjectives(i, phase),
      hours: weeklyHours,
    })
  }
  
  return goals
}

function getWeekObjectives(week: number, phase: string) {
  const foundationObjectives = [
    'Complete coding challenges',
    'Read documentation',
    'Watch tutorial videos',
    'Practice with exercises',
  ]
  
  const buildingObjectives = [
    'Build mini-project',
    'Review code patterns',
    'Implement features',
    'Write tests',
  ]
  
  const masteryObjectives = [
    'Work on portfolio project',
    'Optimize code',
    'Practice interview questions',
    'Contribute to open source',
  ]
  
  if (phase === 'Foundation') return foundationObjectives
  if (phase === 'Building') return buildingObjectives
  return masteryObjectives
}

function getProjects(isFrontend: boolean, isBackend: boolean, isFullstack: boolean, isData: boolean, isDevOps: boolean) {
  if (isFullstack || (!isFrontend && !isBackend && !isData && !isDevOps)) {
    return [
      {
        title: 'Personal Portfolio',
        description: 'Build a stunning portfolio website showcasing your skills and projects',
        difficulty: 'easy' as const,
        technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
        duration: '1 week',
      },
      {
        title: 'Task Management App',
        description: 'Full-stack task manager with authentication and real-time updates',
        difficulty: 'medium' as const,
        technologies: ['Next.js', 'PostgreSQL', 'Prisma'],
        duration: '2 weeks',
      },
      {
        title: 'E-commerce Platform',
        description: 'Complete e-commerce solution with payments and inventory management',
        difficulty: 'hard' as const,
        technologies: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis'],
        duration: '4 weeks',
      },
      {
        title: 'Real-time Chat Application',
        description: 'Build a chat app with WebSocket support and message persistence',
        difficulty: 'medium' as const,
        technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
        duration: '2 weeks',
      },
    ]
  }
  
  return [
    {
      title: 'Starter Project',
      description: 'Begin with a simple project to apply fundamental concepts',
      difficulty: 'easy' as const,
      technologies: ['Core Technologies'],
      duration: '1 week',
    },
    {
      title: 'Intermediate Project',
      description: 'Challenge yourself with a more complex implementation',
      difficulty: 'medium' as const,
      technologies: ['Advanced Tools'],
      duration: '2 weeks',
    },
    {
      title: 'Capstone Project',
      description: 'Showcase your skills with a comprehensive final project',
      difficulty: 'hard' as const,
      technologies: ['Full Stack'],
      duration: '4 weeks',
    },
  ]
}
