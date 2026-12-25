import type { ReactNode } from 'react'

interface DefinitionRowProps {
  term: string
  children: ReactNode
}

export function DefinitionRow({ term, children }: DefinitionRowProps) {
  return (
    <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3 border-b border-current/15 py-3.5 sm:grid-cols-[110px_minmax(0,1fr)]">
      <dt className="opacity-75">{term}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  )
}
