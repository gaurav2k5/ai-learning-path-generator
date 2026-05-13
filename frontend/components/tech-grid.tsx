'use client'

import { motion } from 'framer-motion'
import { Technology } from '@/lib/types'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface TechGridProps {
  technologies: Technology[]
}

export function TechGrid({ technologies }: TechGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {technologies.map((tech, index) => (
        <motion.div
          key={tech.name}
          className={cn(
            "relative p-4 rounded-xl bg-card border border-border overflow-hidden group",
            "hover:border-primary/50 transition-all duration-300"
          )}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          whileHover={{ y: -2 }}
        >
          {/* Priority indicator */}
          <div className="absolute top-4 right-4">
            <Badge
              variant="outline"
              className={cn(
                "text-xs",
                tech.priority === 'essential' && "border-primary text-primary",
                tech.priority === 'recommended' && "border-accent text-accent",
                tech.priority === 'optional' && "border-muted-foreground text-muted-foreground"
              )}
            >
              {tech.priority}
            </Badge>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center text-2xl">
              {tech.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground">{tech.name}</h3>
              <p className="text-xs text-muted-foreground">{tech.category}</p>
            </div>
          </div>

          <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
            {tech.description}
          </p>

          {/* Hover glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
      ))}
    </div>
  )
}
