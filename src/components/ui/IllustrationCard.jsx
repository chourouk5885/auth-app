import { motion } from 'framer-motion'
import { cn } from '../../utils/cn.js'

export function IllustrationCard({ children, className }) {
  return (
    <motion.div
      className={cn('relative', className)}
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}
