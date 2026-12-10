import * as React from 'react'
import { cn } from '@/lib/utils'

/** shadcn/ui Input (hand-written from the shadcn source, restyled with our tokens: 12px field radius). */
function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'border-input bg-background placeholder:text-muted-foreground flex h-11 w-full min-w-0 rounded-field border px-3 text-base outline-none transition-[color,box-shadow] md:text-sm',
        'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
        'aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

/** shadcn/ui Label equivalent (native label, no Radix dependency). */
function Label({ className, ...props }: React.ComponentProps<'label'>) {
  return <label data-slot="label" className={cn('text-sm font-semibold', className)} {...props} />
}

export { Input, Label }
