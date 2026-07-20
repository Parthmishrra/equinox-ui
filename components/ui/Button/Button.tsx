// No 'use client' directive here on purpose: a plain <button> with only
// an onClick prop passed in from a parent has no client-only logic of its
// own. It can be rendered by a Server Component parent and still work,
// because event handlers passed as props are serialized references React
// wires up on the client automatically. It only NEEDS 'use client' if we
// add internal state/effects — which is why Modal has the directive and
// this doesn't.
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'danger'

// Extending the native button attributes means consumers get every
// standard HTML button prop (onClick, type, disabled, aria-*, ...) typed
// for free, instead of us re-declaring a subset and falling out of sync
// with the DOM spec.
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  secondary: 'bg-surface text-surface-foreground border border-border hover:bg-surface-foreground/5',
  danger: 'bg-danger text-primary-foreground hover:bg-danger/90',
}

export function Button({ variant = 'primary', className = '', children, ...rest }: ButtonProps) {
  return (
    <button
      // type="button" is the safe default — prevents accidental form
      // submission if this Button ever ends up inside a <form>. Callers
      // can still override via `type="submit"` through {...rest}.
      type="button"
      className={`inline-flex items-center justify-center rounded-brand px-4 py-2 text-sm font-medium transition-fast disabled:cursor-not-allowed disabled:opacity-50 ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
