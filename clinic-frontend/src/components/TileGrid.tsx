import type { ReactNode } from 'react'

interface TileGridProps {
  children: ReactNode
}

export function TileGrid({ children }: TileGridProps) {
  return <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">{children}</div>
}
