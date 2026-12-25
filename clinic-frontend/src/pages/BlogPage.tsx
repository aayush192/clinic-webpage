import { useCallback, useState } from 'react'
import { AsyncContent } from '../components/AsyncContent'
import { Band } from '../components/Band'
import { PostTiles } from '../components/PostTiles'
import { useApi } from '../hooks/useApi'
import { usePageTitle } from '../hooks/usePageTitle'
import { getPosts } from '../services/posts'

const PAGE_SIZE = 9

export function BlogPage() {
  usePageTitle('Dental blog')
  const [page, setPage] = useState(1)
  const posts = useApi(
    useCallback((signal: AbortSignal) => getPosts(page, PAGE_SIZE, signal), [page]),
  )
  const hasMore = (posts.data?.total ?? 0) > page * PAGE_SIZE
  return (
    <Band>
      <h1>Dental blog</h1>
      <p className="mt-4 mb-9">Short, plain articles about teeth and gums.</p>
      <AsyncContent
        state={posts}
        loadingLabel="Loading articles…"
        emptyLabel="No articles yet. Please come back soon."
        isEmpty={({ posts: list }) => list.length === 0}
      >
        {({ posts: list }) => <PostTiles posts={list} />}
      </AsyncContent>
      {(page > 1 || hasMore) && (
        <nav aria-label="Article pages" className="mt-9 flex gap-3.5">
          <button
            type="button"
            className="btn"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Newer articles
          </button>
          <button
            type="button"
            className="btn"
            disabled={!hasMore}
            onClick={() => setPage(page + 1)}
          >
            Older articles
          </button>
        </nav>
      )}
    </Band>
  )
}
