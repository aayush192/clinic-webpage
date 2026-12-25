import { Link } from 'react-router'
import { getPhoto } from '../utils/photos'

interface PhotoTileProps {
  to: string
  photo: string
  number: number
  title: string
  text: string
  note?: string
}

export function PhotoTile({ to, photo, number, title, text, note }: PhotoTileProps) {
  return (
    <Link
      to={to}
      className="group relative flex min-h-[230px] flex-col justify-between overflow-hidden bg-ink p-5.5 text-white sm:min-h-[270px] lg:min-h-[320px]"
    >
      <img
        src={getPhoto(photo)}
        alt=""
        width={720}
        height={500}
        loading="lazy"
        className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-linear-to-b from-ink-deep/45 via-ink-deep/30 to-ink-deep/95" />
      <span className="relative font-serif text-[26px] leading-none" aria-hidden="true">
        {String(number).padStart(2, '0')}
      </span>
      <span className="relative block">
        <span className="block text-[19px] leading-snug font-semibold">{title}</span>
        <span className="mt-1 block text-[15px] text-[#e6eaeb]">{text}</span>
        {note && <span className="mt-2 block font-semibold text-teal">{note}</span>}
      </span>
    </Link>
  )
}
