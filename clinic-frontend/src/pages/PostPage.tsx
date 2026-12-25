import { useCallback } from 'react'
import { Link, useParams } from 'react-router'
import { AsyncContent } from '../components/AsyncContent'
import { Band } from '../components/Band'
import { MissingPage } from '../components/MissingPage'
import { useApi } from '../hooks/useApi'
import { usePageTitle } from '../hooks/usePageTitle'
import { getPost } from '../services/posts'
import { formatLongDate } from '../utils/clinicTime'
import { getPhoto } from '../utils/photos'

export function PostPage() {
  const { slug = '' } = useParams()
  const post = useApi(useCallback((signal: AbortSignal) => getPost(slug, signal), [slug]))
  usePageTitle(post.data?.title ?? 'Dental blog')

  if (post.isMissing) {
    return <MissingPage text="We could not find this article." />
  }
  return (
    <Band>
      <AsyncContent state={post} loadingLabel="Loading article…">
        {(article) => (
          <article className="mx-auto max-w-[800px]">
            <Link to="/blog" className="text-link">
              Back to blog
            </Link>
            <h1 className="mt-3">{article.title}</h1>
            <p className="mt-3 text-sm text-muted">{formatLongDate(article.publishedAt)}</p>
            <img
              src={getPhoto(article.slug)}
              alt=""
              width={640}
              height={440}
              className="my-7 h-auto w-full"
            />
            {article.body.map((paragraph) => (
              <p key={paragraph} className="mb-5 text-lg">
                {paragraph}
              </p>
            ))}
            <p className="mt-8 text-sm text-muted">
              This is general information and does not replace advice from your dentist.
            </p>
          </article>
        )}
      </AsyncContent>
    </Band>
  )
}
