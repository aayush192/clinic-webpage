interface SectionLabelProps {
  children: string
}

const line =
  'before:h-px before:flex-1 before:bg-current before:opacity-30 after:h-px after:flex-1 after:bg-current after:opacity-30'

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p
      className={`mb-8 flex items-center gap-6 text-[13px] tracking-[0.2em] uppercase opacity-80 md:mb-14 ${line}`}
    >
      {children}
    </p>
  )
}
