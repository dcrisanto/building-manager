import React from 'react'

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {}


export function Label({ className = "", children, ...props }: LabelProps) {
  return (
   <label
      className={`mb-1 block text-sm font-medium text-neutral-700 ${className}`}
      {...props}
    >
      {children}
    </label>

  )
}
