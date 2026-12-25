import { validated } from '../middleware/validated.js';
import { getPost, listPosts } from '../services/postService.js';
import { slugParamsSchema } from '../validators/common.js';
import { postListQuerySchema } from '../validators/post.js';

export const indexPosts = validated('query', postListQuerySchema, async ({ page, pageSize }, _req, res) => {
  const { posts, meta } = await listPosts(page, pageSize);
  res.json({ data: posts, meta });
});

export const showPost = validated('params', slugParamsSchema, async ({ slug }, _req, res) => {
  res.json({ data: await getPost(slug) });
});
