'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Clock, 
  Calendar, 
  Target, 
  TrendingUp,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Flame
} from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { StatsCard } from '@/components/stats-card'
import { GlowCard } from '@/components/glow-card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { LearningPath } from '@/lib/types'

export default function DashboardPage() {
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null)
  const [hasPath, setHasPath] = useState(false)

  useEffect(() => {
    const storedPath = localStorage.getItem('learningPath')
    if (storedPath) {
      setLearningPath(JSON.parse(storedPath))
      setHasPath(true)
    }
  }, [])

  return (
    <DashboardLayout title="Dashboard">
      <div className="p-6 space-y-6">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GlowCard className="relative overflow-hidden">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  {hasPath ? `Welcome back! 👋` : `Welcome to PathForge! 👋`}
                </h1>
                <p className="text-muted-foreground">
                  {hasPath 
                    ? `Keep up the great work on your journey to become a ${learningPath?.careerGoal}.`
                    : `Generate your personalized learning path to accelerate your tech career.`
                  }
                </p>
              </div>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground shrink-0">
                <Link href={hasPath ? '/results' : '/generate'}>
                  {hasPath ? 'View Full Path' : 'Generate Path'}
                  {hasPath ? <ArrowRight className="w-4 h-4 ml-2" /> : <Sparkles className="w-4 h-4 ml-2" />}
                </Link>
              </Button>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/10 blur-2xl" />
            <div className="absolute -bottom-12 -right-24 w-40 h-40 rounded-full bg-accent/10 blur-2xl" />
          </GlowCard>
        </motion.div>

        {hasPath && learningPath ? (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard
                title="Days Streak"
                value={7}
                icon={Flame}
                trend={{ value: 15, positive: true }}
                description="Keep it up!"
                delay={0.1}
              />
              <StatsCard
                title="Hours Learned"
                value={24}
                suffix="h"
                icon={Clock}
                trend={{ value: 8, positive: true }}
                description="This week"
                delay={0.2}
              />
              <StatsCard
                title="Goals Completed"
                value={12}
                icon={Target}
                description="Out of 48 total"
                delay={0.3}
              />
              <StatsCard
                title="Overall Progress"
                value={25}
                suffix="%"
                icon={TrendingUp}
                trend={{ value: 5, positive: true }}
                description="Great momentum!"
                delay={0.4}
              />
            </div>

            {/* Progress and Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Current Phase */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.5 }}
              >
                <GlowCard>
                  <h2 className="text-lg font-semibold text-foreground mb-4">Current Phase</h2>
                  <div className="p-4 rounded-lg bg-secondary/50 border border-border mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-primary font-medium">Phase 1</span>
                      <span className="text-xs text-muted-foreground">Week 2 of 4</span>
                    </div>
                    <h3 className="text-lg font-bold text-foreground mb-3">
                      {learningPath.roadmap[0]?.title || 'Foundations'}
                    </h3>
                    <Progress value={50} className="h-2 mb-2" />
                    <p className="text-xs text-muted-foreground">50% Complete</p>
                  </div>
                  
                  <div className="space-y-3">
                    <h3 className="text-sm font-medium text-foreground">Today&apos;s Tasks</h3>
                    {['Complete React basics tutorial', 'Practice with 5 coding challenges', 'Read TypeScript documentation'].map((task, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors">
                        <CheckCircle2 className={`w-4 h-4 ${i === 0 ? 'text-accent' : 'text-muted-foreground'}`} />
                        <span className={`text-sm ${i === 0 ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                          {task}
                        </span>
                      </div>
                    ))}
                  </div>
                </GlowCard>
              </motion.div>

              {/* Upcoming Milestones */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 }}
              >
                <GlowCard>
                  <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Milestones</h2>
                  <div className="space-y-4">
                    {[
                      { title: 'Complete JavaScript Fundamentals', due: '3 days', progress: 75 },
                      { title: 'Build First React App', due: '1 week', progress: 30 },
                      { title: 'Master State Management', due: '2 weeks', progress: 0 },
                    ].map((milestone, i) => (
                      <div key={i} className="p-4 rounded-lg bg-secondary/30 border border-border">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium text-foreground">{milestone.title}</h4>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {milestone.due}
                          </span>
                        </div>
                        <Progress value={milestone.progress} className="h-1.5" />
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full mt-4 border-border" asChild>
                    <Link href="/goals">
                      View All Goals
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </GlowCard>
              </motion.div>
            </div>

            {/* Technologies Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <GlowCard>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-foreground">Technologies to Learn</h2>
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/technologies">View All</Link>
                  </Button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {learningPath.technologies.slice(0, 6).map((tech, i) => (
                    <motion.div
                      key={tech.name}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border hover:border-primary/50 transition-colors"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: 0.8 + i * 0.05 }}
                    >
                      <span className="text-xl">{tech.icon}</span>
                      <span className="text-sm font-medium text-foreground">{tech.name}</span>
                    </motion.div>
                  ))}
                </div>
              </GlowCard>
            </motion.div>
          </>
        ) : (
          /* Empty State */
          <motion.div
            className="flex flex-col items-center justify-center py-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="w-24 h-24 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <Sparkles className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">No Learning Path Yet</h2>
            <p className="text-muted-foreground text-center max-w-md mb-8">
              Generate your personalized learning path to start tracking your progress 
              and achieving your career goals.
            </p>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground glow-primary">
              <Link href="/generate">
                <Sparkles className="w-4 h-4 mr-2" />
                Generate My Path
              </Link>
            </Button>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}
