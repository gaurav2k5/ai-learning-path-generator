'use client'

import { motion } from 'framer-motion'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <motion.div 
      className={`flex items-center gap-2 ${className}`}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-5 h-5 text-primary-foreground"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
        <div className="absolute -inset-1 rounded-lg bg-gradient-to-br from-primary/50 to-accent/50 blur-sm -z-10" />
      </div>
      <span className="text-lg font-bold tracking-tight">
        <span className="text-gradient">Path</span>
        <span className="text-foreground">Forge</span>
      </span>
    </motion.div>
  )
}
