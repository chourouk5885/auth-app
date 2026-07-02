import { cn } from '../../utils/cn.js'

const sizes = { sm: 'h-8 w-8 text-xs', md: 'h-11 w-11 text-sm', lg: 'h-16 w-16 text-lg' }

export function Avatar({ name = '', src, size = 'md', className }) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={cn('rounded-full object-cover ring-2 ring-white dark:ring-white/10', sizes[size], className)}
      />
    )
  }

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full bg-brand-gradient font-semibold text-white ring-2 ring-white dark:ring-white/10',
        sizes[size],
        className,
      )}
      aria-label={name}
    >
      {initials || '?'}
    </div>
  )
}
