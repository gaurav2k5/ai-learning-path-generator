'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Download, 
  Share2, 
  Clock, 
  Calendar, 
  Target,
  Map,
  Code2,
  FolderKanban,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Logo } from '@/components/logo'
import { StatsCard } from '@/components/stats-card'
import { RoadmapTimeline } from '@/components/roadmap-timeline'
import { WeeklyGoalsList } from '@/components/weekly-goals-list'
import { TechGrid } from '@/components/tech-grid'
import { ProjectCard } from '@/components/project-card'
import { LearningPath, UserInput } from '@/lib/types'

export default function ResultsPage() {
  const router = useRouter()
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null)
  const [userInput, setUserInput] = useState<UserInput | null>(null)

  useEffect(() => {
    const storedPath = localStorage.getItem('learningPath')
    const storedInput = localStorage.getItem('userInput')
    
    if (storedPath && storedInput) {
      setLearningPath(JSON.parse(storedPath))
      setUserInput(JSON.parse(storedInput))
    } else {
      router.push('/generate')
    }
  }, [router])

  if (!learningPath || !userInput) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading your path...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 bg-grid opacity-10 pointer-events-none" />
      <div className="fixed top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-1/4 left-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[150px] pointer-events-none" />
      
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="border-border">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button variant="outline" size="sm" className="border-border">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/dashboard">
                Go to Dashboard
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </header>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm mb-4">
            <Target className="w-4 h-4" />
            Your personalized path is ready!
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Path to <span className="text-gradient">{learningPath.careerGoal}</span>
          </h1>
          <p className="text-muted-foreground">
            Based on your experience level and {userInput.dailyStudyTime} hours/day commitment
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <StatsCard
            title="Total Duration"
            value={parseInt(learningPath.totalDuration)}
            suffix=" weeks"
            icon={Calendar}
            description="Estimated time to completion"
            delay={0.1}
          />
          <StatsCard
            title="Total Hours"
            value={learningPath.totalHours}
            suffix="h"
            icon={Clock}
            description="Of focused learning"
            delay={0.2}
          />
          <StatsCard
            title="Technologies"
            value={learningPath.technologies.length}
            icon={Code2}
            description="Skills to master"
            delay={0.3}
          />
          <StatsCard
            title="Projects"
            value={learningPath.projects.length}
            icon={FolderKanban}
            description="Hands-on practice"
            delay={0.4}
          />
        </div>

        {/* Tabs */}
        <Tabs defaultValue="roadmap" className="w-full">
          <TabsList className="w-full justify-start bg-card border border-border mb-8 p-1 h-auto flex-wrap">
            <TabsTrigger value="roadmap" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Map className="w-4 h-4 mr-2" />
              Roadmap
            </TabsTrigger>
            <TabsTrigger value="weekly" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Target className="w-4 h-4 mr-2" />
              Weekly Goals
            </TabsTrigger>
            <TabsTrigger value="technologies" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Code2 className="w-4 h-4 mr-2" />
              Technologies
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <FolderKanban className="w-4 h-4 mr-2" />
              Projects
            </TabsTrigger>
          </TabsList>

          <TabsContent value="roadmap">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Learning Roadmap</h2>
              <RoadmapTimeline phases={learningPath.roadmap} />
            </motion.div>
          </TabsContent>

          <TabsContent value="weekly">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Weekly Goals</h2>
              <WeeklyGoalsList goals={learningPath.weeklyGoals} />
            </motion.div>
          </TabsContent>

          <TabsContent value="technologies">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Recommended Technologies</h2>
              <TechGrid technologies={learningPath.technologies} />
            </motion.div>
          </TabsContent>

          <TabsContent value="projects">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-6">Project Suggestions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {learningPath.projects.map((project, index) => (
                  <ProjectCard key={project.title} project={project} index={index} />
                ))}
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
