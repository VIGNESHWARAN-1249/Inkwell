import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, Bookmark, MessageCircle, Clock3, ArrowLeft, Trash2, Edit3 } from 'lucide-react';
import { api, dateLabel, readingTime } from '../api';
import { useAuth } from '../context/AuthContext';

export default function PostDetail() {
  const { id } = useParams(); const { user } = useAuth(); const navigate = useNavigate();
  const [post, setPost] = useState(null); const [comment, setComment] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const load = () => api(`/posts/${id}`).then(d => setPost(d.post)).catch(e => setError(e.message));
  useEffect(() => { load(); }, [id]);
  const own = user && post && String(post.author?._id) === String(user.id);
  const liked = user && post?.likes?.some(x => String(x) === String(user.id));
  const bookmarked = user && post?.bookmarks?.some(x => String(x) === String(user.id));
  const toggle = async action => { if (!user) return navigate('/login'); try { await api(`/posts/${id}/${action}`, { method: 'POST' }); load(); } catch(e) { setError(e.message); } };
  const addComment = async e => { e.preventDefault(); if (!comment.trim()) return; setBusy(true); try { await api(`/posts/${id}/comments`, { method: 'POST', body: JSON.stringify({ text: comment }) }); setComment(''); load(); } catch(e) { setError(e.message); } finally { setBusy(false); } };
  const deleteComment = async commentId => { if (!confirm('Delete this comment?')) return; try { await api(`/posts/${id}/comments/${commentId}`, { method: 'DELETE' }); load(); } catch(e) { setError(e.message); } };
  const deletePost = async () => { if (!confirm('Delete this story permanently?')) return; try { await api(`/posts/${id}`, { method: 'DELETE' }); navigate('/'); } catch(e) { setError(e.message); } };
  if (!post && !error) return <div className="page-loading">Opening story…</div>;
  if (!post) return <div className="content-section"><div className="alert error">{error}</div><Link to="/">← Back to stories</Link></div>;
  return <article className="detail-page"><Link to="/" className="back-link"><ArrowLeft size={16}/> Back to stories</Link>{error && <div className="alert error">{error}</div>}<div className="detail-category">{post.category} {post.tags?.map(t => <span key={t}> · #{t}</span>)}</div><h1>{post.title}</h1><p className="detail-excerpt">{post.excerpt}</p><div className="detail-byline"><span className="avatar large">{post.author?.name?.[0]?.toUpperCase()}</span><div><strong>{post.author?.name}</strong><span>{dateLabel(post.createdAt)} · {readingTime(post.content)}</span></div><div className="detail-owner">{own && <><Link className="icon-action" to={`/edit/${id}`}><Edit3 size={16}/> Edit</Link><button className="icon-action danger-text" onClick={deletePost}><Trash2 size={16}/> Delete</button></>}</div></div>
    {post.coverImage && <img className="detail-cover" src={post.coverImage} alt="" onError={e => { e.currentTarget.style.display = 'none'; }}/>}<div className="detail-content">{post.content.split('\n').map((line, i) => line.trim() ? <p key={i}>{line}</p> : <br key={i}/>)}</div>
    <div className="engagement-bar"><button className={liked ? 'engaged' : ''} onClick={() => toggle('like')}><Heart size={18} fill={liked ? 'currentColor' : 'none'}/> {post.likes?.length || 0} Likes</button><span><MessageCircle size={18}/> {post.comments?.length || 0} Comments</span><button className={bookmarked ? 'engaged' : ''} onClick={() => toggle('bookmark')}><Bookmark size={18} fill={bookmarked ? 'currentColor' : 'none'}/> {bookmarked ? 'Saved' : 'Save'}</button></div>
    <section className="comments-section"><div className="comments-heading"><div className="eyebrow">JOIN THE CONVERSATION</div><h2>Thoughts & comments<span className="brand-dot">.</span></h2></div>{user ? <form className="comment-form" onSubmit={addComment}><div className="avatar">{user.name[0].toUpperCase()}</div><textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Share a thoughtful response…" maxLength="1000" rows="3"/><button className="button button-dark" disabled={busy || !comment.trim()}>{busy ? 'Posting…' : 'Post comment'}</button></form> : <div className="login-prompt"> <Link to="/login">Log in</Link> to join the conversation.</div>}
      <div className="comment-list">{post.comments?.length ? [...post.comments].reverse().map(c => <div className="comment-item" key={c._id}><span className="avatar">{c.author?.name?.[0]?.toUpperCase() || '?'}</span><div className="comment-main"><div className="comment-meta"><strong>{c.author?.name || 'Member'}</strong><span>{dateLabel(c.createdAt)}</span>{user && (String(c.author?._id) === String(user.id) || own) && <button onClick={() => deleteComment(c._id)} aria-label="Delete comment"><Trash2 size={14}/></button>}</div><p>{c.text}</p></div></div>) : <p className="muted">No comments yet. Be the first to share a thought.</p>}</div>
    </section></article>;
}
