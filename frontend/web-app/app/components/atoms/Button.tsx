import { cn } from '@/app/utils'
import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export function Button({ className = "", children, ...props }: ButtonProps) {
  return (
    <button
      className={cn('w-full rounded-md bg-background px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-hover-botton focus:outline-none focus:ring-2 focus:ring-neutral-400 disabled:cursor-not-allowed disabled:opacity-50', className)}
      {...props}
    >
      {children}
    </button>

  )
}
