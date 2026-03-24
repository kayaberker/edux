import { ButtonHTMLAttributes } from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

const variants: Record<Variant, string> = {
  primary:   'cyber-btn',
  secondary: 'cyber-btn-blue',
  danger:    'cyber-btn-danger',
  ghost:     'border border-cyber-border text-cyber-muted font-mono text-xs uppercase tracking-widest px-4 py-2 rounded-cyber hover:border-cyber-text/50 hover:text-cyber-text transition-all',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1 text-[10px]',
  md: '',
  lg: 'px-6 py-3 text-xs',
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
