'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlowCardProps {
  children: React.ReactNode
  className?: string
  glowColor?: 'primary' | 'accent'
  hover?: boolean
}

export function GlowCard({ children, className, glowColor = 'primary', hover = true }: GlowCardProps) {
  return (
    <motion.div
      className={cn(
        'relative rounded-xl bg-card border border-border p-6 overflow-hidden',
        hover && 'transition-all duration-300 hover:border-primary/50',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -2 } : undefined}
      transition={{ duration: 0.3 }}
    >
      {/* Glow effect */}
      <div 
        className={cn(
          'absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300',
          hover && 'group-hover:opacity-100',
          glowColor === 'primary' ? 'bg-gradient-to-r from-primary/20 to-accent/20' : 'bg-gradient-to-r from-accent/20 to-primary/20'
        )} 
      />
      
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid opacity-5" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}
