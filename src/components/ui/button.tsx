import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary' | 'link'
  size?: 'sm' | 'md' | 'lg' | 'icon' | 'default'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const variants = {
      default: 'bg-violet-600 text-white hover:bg-violet-700',
      outline: 'border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200',
      ghost: 'hover:bg-slate-800 text-slate-300',
      destructive: 'bg-red-600 text-white hover:bg-red-700',
      secondary: 'bg-slate-700 text-slate-200 hover:bg-slate-600',
      link: 'text-violet-400 underline-offset-4 hover:underline',
    }
    const sizes = { sm: 'h-8 px-3 text-xs', default: 'h-10 px-4 py-2', md: 'h-10 px-4 py-2', lg: 'h-12 px-6 text-lg', icon: 'h-10 w-10' }
    return <button ref={ref} className={cn('inline-flex items-center justify-center rounded-lg font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none', variants[variant], sizes[size], className)} {...props} />
  }
)
Button.displayName = 'Button'
export default Button
