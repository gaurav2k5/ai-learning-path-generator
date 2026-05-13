'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Circle, Clock } from 'lucide-react'
import { RoadmapPhase } from '@/lib/types'

interface RoadmapTimelineProps {
  phases: RoadmapPhase[]
}

export function RoadmapTimeline({ phases }: RoadmapTimelineProps) {
  return (
    <div className="relative">
      {/* Timeline line */}
      <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-border" />

      <div className="space-y-8">
        {phases.map((phase, index) => (
          <motion.div
            key={phase.phase}
            className="relative pl-12"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            {/* Timeline dot */}
            <div className="absolute left-0 top-0">
              <div className="w-10 h-10 rounded-full bg-card border-2 border-primary flex items-center justify-center">
                {index === 0 ? (
                  <Circle className="w-4 h-4 text-primary fill-primary" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            </div>

            {/* Content */}
            <div className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-medium text-primary uppercase tracking-wider">
                    Phase {phase.phase}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mt-1">{phase.title}</h3>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <Clock className="w-4 h-4" />
                  <span>{phase.duration}</span>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">{phase.description}</p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Topics Covered</h4>
                  <ul className="space-y-1">
                    {phase.topics.map((topic, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Milestones</h4>
                  <ul className="space-y-1">
                    {phase.milestones.map((milestone, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                        {milestone}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
