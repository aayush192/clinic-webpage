import { Link } from 'react-router'
import { usePageTitle } from '../hooks/usePageTitle'
import { Band } from './Band'

interface MissingPageProps {
  text: string
}

export function MissingPage({ text }: MissingPageProps) {
  usePageTitle('Page not found')
  return (
    <Band>
      <h1>Page not found</h1>
      <p className="mt-4">{text}</p>
      <Link to="/" className="btn mt-8">
        Back to home
      </Link>
    </Band>
  )
}
