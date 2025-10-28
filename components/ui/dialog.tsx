'use client'
import * as React from 'react'

export function Dialog({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
export function DialogTrigger({ asChild, children }: any) {
  return <>{children}</>
}
export function DialogContent({ className = '', children }: any) {
  return (
    <div className={`fixed inset-0 z-50 grid place-items-center`}>
      <div className="fixed inset-0 bg-black/60" />
      <div className={`relative z-10 w-[90vw] max-w-5xl rounded-2xl bg-zinc-900 p-4 ${className}`}>{children}</div>
    </div>
  )
}
export function DialogHeader({ children }: any) { return <div className="mb-2">{children}</div> }
export function DialogTitle({ children }: any) { return <h3 className="text-xl font-semibold">{children}</h3> }
