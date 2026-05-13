'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Circle, Clock } from 'lucide-react'
import { WeeklyGoal } from '@/lib/types'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

interface WeeklyGoalsListProps {
  goals: WeeklyGoal[]
  currentWeek?: number
}

export function WeeklyGoalsList({ goals, currentWeek = 1 }: WeeklyGoalsListProps) {
  return (
    <div className="space-y-4">
      {goals.slice(0, 8).map((goal, index) => {
        const isComplete = goal.week < currentWeek
        const isCurrent = goal.week === currentWeek
        const progress = isCurrent ? 35 : isComplete ? 100 : 0

        return (
          <motion.div
            key={goal.week}
            className={cn(
              "p-4 rounded-xl border transition-all duration-300",
              isCurrent 
                ? "bg-primary/5 border-primary" 
                : isComplete 
                  ? "bg-card border-border opacity-60" 
                  : "bg-card border-border"
            )}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <div className="flex items-start gap-4">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                isCurrent ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"
              )}>
                {isComplete ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <span className="text-sm font-bold">{goal.week}</span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className={cn(
                    "font-semibold",
                    isCurrent ? "text-foreground" : "text-muted-foreground"
                  )}>
                    {goal.title}
                  </h4>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{goal.hours}h</span>
                  </div>
                </div>

                {(isCurrent || isComplete) && (
                  <>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      {goal.objectives.map((obj, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                          {isComplete ? (
                            <CheckCircle2 className="w-3 h-3 text-accent shrink-0" />
                          ) : (
                            <Circle className="w-3 h-3 shrink-0" />
                          )}
                          <span className="truncate">{obj}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className={isCurrent ? "text-primary" : "text-muted-foreground"}>
                          {progress}%
                        </span>
                      </div>
                      <Progress value={progress} className="h-1.5" />
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
