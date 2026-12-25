interface Chip<T extends string> {
  value: T
  label: string
}

interface ChipGroupProps<T extends string> {
  label: string
  chips: Chip<T>[]
  selected: T
  onSelect: (value: T) => void
}

export function ChipGroup<T extends string>({
  label,
  chips,
  selected,
  onSelect,
}: ChipGroupProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="mt-6 mb-9 flex flex-wrap gap-x-8 border-b border-line"
    >
      {chips.map((chip) => (
        <button
          key={chip.value}
          type="button"
          aria-pressed={chip.value === selected}
          onClick={() => onSelect(chip.value)}
          className="-mb-px min-h-12 border-b-2 border-transparent text-[15px] font-medium text-muted aria-pressed:border-teal-mid aria-pressed:text-ink"
        >
          {chip.label}
        </button>
      ))}
    </div>
  )
}
