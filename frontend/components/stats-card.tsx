'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { AnimatedCounter } from './animated-counter'

interface StatsCardProps {
  title: string
  value: number
  suffix?: string
  prefix?: string
  description?: string
  icon: LucideIcon
  trend?: {
    value: number
    positive: boolean
  }
  delay?: number
}

export function StatsCard({ 
  title, 
  value, 
  suffix, 
  prefix,
  description, 
  icon: Icon, 
  trend,
  delay = 0 
}: StatsCardProps) {
  return (
    <motion.div
      className="relative rounded-xl bg-card border border-border p-6 overflow-hidden group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      {/* Hover glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <Icon className="w-5 h-5" />
          </div>
          {trend && (
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              trend.positive ? 'bg-accent/10 text-accent' : 'bg-destructive/10 text-destructive'
            }`}>
              {trend.positive ? '+' : ''}{trend.value}%
            </span>
          )}
        </div>
        
        <h3 className="text-sm font-medium text-muted-foreground mb-1">{title}</h3>
        
        <div className="text-3xl font-bold text-foreground">
          <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
        </div>
        
        {description && (
          <p className="text-xs text-muted-foreground mt-2">{description}</p>
        )}
      </div>
      
      {/* Decorative corner */}
      <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-3xl" />
    </motion.div>
  )
}
