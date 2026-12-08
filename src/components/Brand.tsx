import { useId } from 'react'

import { brand } from '../content'
import { cx } from '../lib/cx'

export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path d="M32 17c-1-6 2-11 9-13-1 7-4 11-9 13Z" fill="var(--color-wine)" />
    </svg>
  )
}
