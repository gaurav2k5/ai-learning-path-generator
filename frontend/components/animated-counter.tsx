'use client'

import { useEffect, useState } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

interface AnimatedCounterProps {
  value: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
}

export function AnimatedCounter({ 
  value, 
  duration = 2, 
  suffix = '', 
  prefix = '',
  className = '' 
}: AnimatedCounterProps) {
  const [isVisible, setIsVisible] = useState(false)
  
  const spring = useSpring(0, {
    mass: 1,
    stiffness: 75,
    damping: 15,
    duration: duration * 1000,
  })
  
  const display = useTransform(spring, (current) =>
    Math.round(current).toLocaleString()
  )

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
      spring.set(value)
    }, 100)
    return () => clearTimeout(timer)
  }, [spring, value])

  return (
    <motion.span className={className}>
      {prefix}
      <motion.span>{isVisible ? display : '0'}</motion.span>
      {suffix}
    </motion.span>
  )
}
