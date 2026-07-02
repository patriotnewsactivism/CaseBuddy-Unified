import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'bg-violet-600/20 text-violet-300 border-violet-600/30',
    secondary: 'bg-slate-700/50 text-slate-300 border-slate-600/30',
    outline: 'border-slate-600 text-slate-400',
    destructive: 'bg-red-600/20 text-red-300 border-red-600/30',
  }
  return <div className={cn('inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium', variants[variant], className)} {...props} />
}
export default Badge
