import type { PostSummary } from '../types/api'
import { formatLongDate } from '../utils/clinicTime'
import { PhotoTile } from './PhotoTile'
import { TileGrid } from './TileGrid'

interface PostTilesProps {
  posts: PostSummary[]
}

export function PostTiles({ posts }: PostTilesProps) {
  return (
    <TileGrid>
      {posts.map((post, index) => (
        <PhotoTile
          key={post.slug}
          to={`/blog/${post.slug}`}
          photo={post.slug}
          number={index + 1}
          title={post.title}
          text={formatLongDate(post.publishedAt)}
        />
      ))}
    </TileGrid>
  )
}
