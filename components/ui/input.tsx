import * as React from 'react'
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className = '', ...props }, ref) => (
    <input ref={ref} className={`h-11 w-full rounded-xl bg-white/5 border border-white/10 px-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 ${className}`} {...props} />
  )
)
Input.displayName = 'Input'
