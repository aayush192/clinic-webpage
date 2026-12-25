import type { Post, PostPage, PostSummary } from '../types/api'
import { client } from './apiClient'

interface PostListBody {
  data: PostSummary[]
  meta: { total: number }
}

export async function getPosts(
  page: number,
  pageSize: number,
  signal: AbortSignal,
): Promise<PostPage> {
  const response = await client.get<PostListBody>('/posts', {
    params: { page, pageSize },
    signal,
  })
  return { posts: response.data.data, total: response.data.meta.total }
}

export async function getPost(slug: string, signal: AbortSignal): Promise<Post> {
  const response = await client.get<{ data: Post }>(`/posts/${encodeURIComponent(slug)}`, {
    signal,
  })
  return response.data.data
}
