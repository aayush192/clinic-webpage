interface ToothMarkProps {
  className?: string
}

export function ToothMark({ className }: ToothMarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        d="M32 10c-6-5-20-5-22 8-1 9 4 14 6 22 2 9 2 16 6 16 5 0 4-16 10-16s5 16 10 16c4 0 4-7 6-16 2-8 7-13 6-22-2-13-16-13-22-8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M32 17c4 4 5 9 0 15-5-6-4-11 0-15zM21 22c5 1 8 4 9 10-6-1-9-4-9-10zM43 22c0 6-3 9-9 10 1-6 4-9 9-10z"
        className="fill-orange"
      />
    </svg>
  )
}
