'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: ReactNode
  className?: string
  interactive?: boolean
}

export function GlassCard({
  children,
  className,
  interactive = true,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={
        interactive
          ? {
              y: -5,
              boxShadow: '0 26px 70px rgba(13, 36, 48, 0.16)',
              borderColor: 'rgba(198, 160, 90, 0.5)',
            }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      className={cn('glass-card relative overflow-hidden', className)}
    >
      {children}
    </motion.div>
  )
}
