'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { DashboardLayout } from '@/components/dashboard-layout'
import { RoadmapTimeline } from '@/components/roadmap-timeline'
import { GlowCard } from '@/components/glow-card'
import { Button } from '@/components/ui/button'
import { LearningPath } from '@/lib/types'

export default function RoadmapPage() {
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null)

  useEffect(() => {
    const storedPath = localStorage.getItem('learningPath')
    if (storedPath) {
      setLearningPath(JSON.parse(storedPath))
    }
  }, [])

  return (
    <DashboardLayout title="My Roadmap">
      <div className="p-6">
        {learningPath ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Your Learning Roadmap
              </h1>
              <p className="text-muted-foreground">
                A structured path to become a {learningPath.careerGoal} in {learningPath.totalDuration}
              </p>
            </div>
            <RoadmapTimeline phases={learningPath.roadmap} />
          </motion.div>
        ) : (
          <motion.div
            className="flex flex-col items-center justify-center py-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <GlowCard className="text-center max-w-md">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">No Roadmap Yet</h2>
              <p className="text-muted-foreground mb-6">
                Generate your learning path to see your personalized roadmap.
              </p>
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/generate">Generate Path</Link>
              </Button>
            </GlowCard>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  )
}
