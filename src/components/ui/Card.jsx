import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

export function Card({ children, className, animate = true, ...props }) {
  const Comp = animate ? motion.div : 'div'
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: 'easeOut' },
      }
    : {}

  return (
    <Comp
      className={cn('glass rounded-3xl shadow-card', className)}
      {...motionProps}
      {...props}
    >
      {children}
    </Comp>
  )
}
