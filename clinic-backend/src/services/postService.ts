import { findPost, findPosts } from '../repositories/postRepository.js';
import type { PageMeta, PostDetails, PostSummary } from '../types/api.js';
import { notFound } from '../utils/appError.js';
import { fromDbDate } from '../utils/clinicTime.js';

export async function listPosts(page: number, pageSize: number): Promise<{ posts: PostSummary[]; meta: PageMeta }> {
  const [records, total] = await findPosts((page - 1) * pageSize, pageSize);
  const posts = records.map((post) => ({ ...post, publishedAt: fromDbDate(post.publishedAt) }));
  return { posts, meta: { page, pageSize, total } };
}

export async function getPost(slug: string): Promise<PostDetails> {
  const post = await findPost(slug);
  if (!post) {
    throw notFound('This article');
  }
  const { title, excerpt, publishedAt, body } = post;
  return { slug, title, excerpt, publishedAt: fromDbDate(publishedAt), body };
}
