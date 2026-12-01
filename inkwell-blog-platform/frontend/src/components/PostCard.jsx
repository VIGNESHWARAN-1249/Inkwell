import { Link } from 'react-router-dom';
import { Heart, MessageCircle, Bookmark, Clock3 } from 'lucide-react';
import { dateLabel, readingTime } from '../api';

export default function PostCard({ post }) {
  return <article className="post-card">
    <Link to={`/posts/${post._id}`} className="card-image">
      {post.coverImage ? <img src={post.coverImage} alt="" loading="lazy" onError={e => { e.currentTarget.style.display = 'none'; }}/> : <div className="image-placeholder"><span>inkwell.</span></div>}
      <span className="category-pill">{post.category || 'General'}</span>
    </Link>
    <div className="card-body">
      <div className="author-line"><span className="avatar">{post.author?.name?.[0]?.toUpperCase() || 'A'}</span><span>{post.author?.name || 'Anonymous'}</span><span className="muted">· {dateLabel(post.createdAt)}</span></div>
      <Link to={`/posts/${post._id}`} className="card-title">{post.title}</Link>
      <p className="card-excerpt">{post.excerpt || post.content.slice(0, 135) + '…'}</p>
      <div className="tag-row">{post.tags?.slice(0, 3).map(tag => <span key={tag}>#{tag}</span>)}</div>
      <div className="card-meta"><span><Clock3 size={14}/> {readingTime(post.content)}</span><span><Heart size={14}/> {post.likes?.length || 0}</span><span><MessageCircle size={14}/> {post.comments?.length || 0}</span><span className="saved-count"><Bookmark size={14}/> {post.bookmarks?.length || 0}</span></div>
    </div>
  </article>;
}
