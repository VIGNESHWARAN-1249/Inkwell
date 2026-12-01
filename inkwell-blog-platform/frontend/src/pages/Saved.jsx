import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import PostCard from '../components/PostCard';
export default function Saved() {
  const [posts, setPosts] = useState([]); const [error, setError] = useState('');
  useEffect(() => { api('/posts/saved/me').then(d => setPosts(d.posts)).catch(e => setError(e.message)); }, []);
  return <section className="content-section saved-page"><div className="eyebrow">YOUR READING LIST</div><h1>Saved stories<span className="brand-dot">.</span></h1><p>All the ideas you want to come back to.</p>{error && <div className="alert error">{error}</div>}{posts.length ? <div className="post-grid">{posts.map(p => <PostCard key={p._id} post={p}/>)}</div> : <div className="empty-state"><span>♡</span><h3>Your reading list is waiting</h3><p>Save stories you love and they’ll appear here.</p><Link className="button button-dark" to="/">Explore stories</Link></div>}</section>;
}
