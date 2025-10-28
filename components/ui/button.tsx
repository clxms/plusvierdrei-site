import * as React from 'react'
import { cva } from './cva'

const button = cva('inline-flex items-center justify-center rounded-2xl text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-white/20', {
  variants: {
    variant: {
      default: 'bg-white text-black hover:bg-white/90',
      secondary: 'bg-white/10 text-white hover:bg-white/20',
      ghost: 'bg-transparent text-white hover:bg-white/10'
    },
    size: {
      sm: 'h-9 px-3',
      md: 'h-10 px-4',
      lg: 'h-11 px-5'
    }
  },
  defaultVariants: { variant: 'default', size: 'md' }
})

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={button({ variant, size, className })} {...props} />
}
