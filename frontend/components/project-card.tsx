'use client'

import { motion } from 'framer-motion'
import { Clock, ExternalLink, BarChart3 } from 'lucide-react'
import { Project } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const difficultyColors = {
    easy: 'text-accent border-accent',
    medium: 'text-chart-4 border-chart-4',
    hard: 'text-destructive border-destructive',
  }

  return (
    <motion.div
      className="relative rounded-xl bg-card border border-border overflow-hidden group hover:border-primary/50 transition-colors"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
    >
      {/* Project number badge */}
      <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
        {index + 1}
      </div>

      <div className="p-6 pt-16">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-bold text-foreground">{project.title}</h3>
          <Badge 
            variant="outline" 
            className={cn("capitalize", difficultyColors[project.difficulty])}
          >
            {project.difficulty}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          {project.description}
        </p>

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{project.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BarChart3 className="w-4 h-4" />
            <span>{project.technologies.length} techs</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 rounded-md bg-secondary text-xs text-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <Button
          variant="outline"
          className="w-full border-border hover:border-primary/50 hover:bg-primary/5"
        >
          View Details
          <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
      </div>

      {/* Hover effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  )
}
