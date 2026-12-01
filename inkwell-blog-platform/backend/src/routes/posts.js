import { Router } from 'express';
import mongoose from 'mongoose';
import Post from '../models/Post.js';
import { protect } from '../middleware/auth.js';

const router = Router();
const populate = { path: 'author', select: 'name avatar bio' };
const cleanPost = body => ({
  title: String(body.title || '').trim(),
  excerpt: String(body.excerpt || '').trim(),
  content: String(body.content || '').trim(),
  category: String(body.category || 'General').trim(),
  tags: Array.isArray(body.tags) ? [...new Set(body.tags.map(t => String(t).trim().toLowerCase()).filter(Boolean))].slice(0, 8) : [],
  coverImage: String(body.coverImage || '').trim()
});
const validPost = p => p.title.length >= 4 && p.content.length >= 20 && p.title.length <= 120;

router.get('/', async (req, res) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page) || 1);
    const limit = Math.min(12, Math.max(1, Number.parseInt(req.query.limit) || 9));
    const filter = {};
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
    if (req.query.tag) filter.tags = String(req.query.tag).toLowerCase();
    if (req.query.author && mongoose.isValidObjectId(req.query.author)) filter.author = req.query.author;
    if (req.query.q?.trim()) filter.$text = { $search: req.query.q.trim() };
    const [posts, total] = await Promise.all([
      Post.find(filter).populate(populate).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
      Post.countDocuments(filter)
    ]);
    res.json({ posts, page, pages: Math.ceil(total / limit), total });
  } catch { res.status(500).json({ message: 'Could not load posts.' }); }
});

router.get('/saved/me', protect, async (req, res) => {
  const posts = await Post.find({ bookmarks: req.user._id }).populate(populate).sort({ updatedAt: -1 });
  res.json({ posts });
});

router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: 'Post not found.' });
  const post = await Post.findById(req.params.id).populate(populate).populate('comments.author', 'name avatar');
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  res.json({ post });
});

router.post('/', protect, async (req, res) => {
  const data = cleanPost(req.body);
  if (!validPost(data)) return res.status(400).json({ message: 'Title must be at least 4 characters and content at least 20 characters.' });
  const post = await Post.create({ ...data, author: req.user._id });
  await post.populate(populate);
  res.status(201).json({ post });
});

router.patch('/:id', protect, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  if (String(post.author) !== String(req.user._id)) return res.status(403).json({ message: 'You can only edit your own posts.' });
  const data = cleanPost(req.body);
  if (!validPost(data)) return res.status(400).json({ message: 'Title must be at least 4 characters and content at least 20 characters.' });
  Object.assign(post, data);
  await post.save();
  await post.populate(populate);
  res.json({ post });
});

router.delete('/:id', protect, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  if (String(post.author) !== String(req.user._id)) return res.status(403).json({ message: 'You can only delete your own posts.' });
  await post.deleteOne();
  res.json({ message: 'Post deleted.' });
});

router.post('/:id/like', protect, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  const liked = post.likes.some(id => String(id) === String(req.user._id));
  post.likes = liked ? post.likes.filter(id => String(id) !== String(req.user._id)) : [...post.likes, req.user._id];
  await post.save();
  res.json({ liked: !liked, likes: post.likes.length });
});

router.post('/:id/bookmark', protect, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  const saved = post.bookmarks.some(id => String(id) === String(req.user._id));
  post.bookmarks = saved ? post.bookmarks.filter(id => String(id) !== String(req.user._id)) : [...post.bookmarks, req.user._id];
  await post.save();
  res.json({ bookmarked: !saved });
});

router.post('/:id/comments', protect, async (req, res) => {
  const text = String(req.body.text || '').trim();
  if (!text || text.length > 1000) return res.status(400).json({ message: 'Comment must be between 1 and 1000 characters.' });
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  post.comments.push({ author: req.user._id, text });
  await post.save();
  await post.populate('comments.author', 'name avatar');
  res.status(201).json({ comments: post.comments });
});

router.delete('/:id/comments/:commentId', protect, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  const comment = post.comments.id(req.params.commentId);
  if (!comment) return res.status(404).json({ message: 'Comment not found.' });
  if (String(comment.author) !== String(req.user._id) && String(post.author) !== String(req.user._id)) return res.status(403).json({ message: 'You cannot delete this comment.' });
  comment.deleteOne();
  await post.save();
  res.json({ comments: post.comments });
});

export default router;
