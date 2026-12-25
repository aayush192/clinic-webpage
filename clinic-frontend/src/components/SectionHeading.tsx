import { Link } from 'react-router'

interface SectionHeadingProps {
  title: string
  text?: string
  link: { to: string; label: string }
}

export function SectionHeading({ title, text, link }: SectionHeadingProps) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
      <div>
        <h2>{title}</h2>
        {text && <p className="mt-3 opacity-80">{text}</p>}
      </div>
      <Link to={link.to} className="text-link">
        {link.label}
      </Link>
    </div>
  )
}
