interface BulletListProps {
  items: string[]
  isOrdered?: boolean
}

export function BulletList({ items, isOrdered = false }: BulletListProps) {
  const List = isOrdered ? 'ol' : 'ul'
  return (
    <List
      className={`mt-4 grid gap-3 pl-5 marker:font-semibold marker:text-teal-dark ${isOrdered ? 'list-decimal' : 'list-disc'}`}
    >
      {items.map((item) => (
        <li key={item} className="pl-1.5">
          {item}
        </li>
      ))}
    </List>
  )
}
