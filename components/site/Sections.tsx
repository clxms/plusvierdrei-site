import React from 'react'
export const Section = ({ id, children, className = '' }: any) => (
  <section id={id} className={`relative w-full py-24 md:py-36 ${className}`}>{children}</section>
)
export const Container = ({ children, className = '' }: any) => (
  <div className={`mx-auto w-full max-w-7xl px-6 md:px-8 ${className}`}>{children}</div>
)
export const GradientBlur = ({ className = '' }: any) => (
  <div className={`pointer-events-none absolute inset-x-0 -top-48 z-0 h-[28rem] bg-gradient-to-b from-indigo-500/20 via-fuchsia-500/10 to-transparent blur-3xl ${className}`} />
)
