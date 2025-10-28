export function cva(base: string, opts: any) {
  return ({ variant, size, className }: any = {}) => [
    base,
    opts?.variants?.variant?.[variant || opts?.defaultVariants?.variant],
    opts?.variants?.size?.[size || opts?.defaultVariants?.size],
    className
  ].filter(Boolean).join(' ')
}
