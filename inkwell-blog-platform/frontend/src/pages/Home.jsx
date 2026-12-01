import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, ArrowUpRight, Sparkles, PenLine } from 'lucide-react';
import { api } from '../api';
import PostCard from '../components/PostCard';
import { useAuth } from '../context/AuthContext';

const categories = ['All', 'Technology', 'Lifestyle', 'Design', 'Education', 'Career', 'General'];
export default function Home() {
  const [params, setParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [query, setQuery] = useState(params.get('q') || '');
  const [category, setCategory] = useState(params.get('category') || 'All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  useEffect(() => {
    setLoading(true); setError('');
    const search = new URLSearchParams({ page, limit: 9 });
    if (query.trim()) search.set('q', query.trim());
    if (category !== 'All') search.set('category', category);
    api(`/posts?${search}`).then(data => { setPosts(data.posts); setPages(data.pages || 1); }).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, [page, query, category]);
  const submitSearch = e => { e.preventDefault(); setPage(1); setParams({ ...(query ? { q: query } : {}), ...(category !== 'All' ? { category } : {}) }); };
  return <><section className="hero"><div className="hero-inner"><div className="eyebrow"><Sparkles size={14}/> A HOME FOR YOUR IDEAS</div><h1>Stories worth<br/><em>thinking about.</em></h1><p className="hero-copy">A thoughtful corner of the internet to share what you know, discover fresh perspectives, and connect through words.</p><div className="hero-actions"><a href="#stories" className="button button-dark">Explore stories <ArrowUpRight size={17}/></a>{user ? <Link to="/write" className="button button-light"><PenLine size={16}/> Write a story</Link> : <Link to="/register" className="button button-light">Start writing</Link>}</div><div className="hero-note"><span className="note-line"/> Read. Reflect. Share.</div></div><div className="hero-art"><div className="art-circle circle-one"/><div className="art-circle circle-two"/><div className="art-card"><span className="art-kicker">THE DAILY NOTE</span><span className="art-quote">“The best ideas begin with a little curiosity.”</span><span className="art-author">— THE INKWELL EDIT</span></div><span className="art-star">✳</span></div></section>
    <section className="content-section" id="stories"><div className="section-heading"><div><div className="eyebrow">THE COMMUNITY</div><h2>Latest stories<span className="brand-dot">.</span></h2><p>Fresh ideas from curious minds.</p></div><span className="story-count">Explore · Discover · Learn</span></div>
      <form className="search-bar" onSubmit={submitSearch}><Search size={18}/><input value={query} onChange={e => { setQuery(e.target.value); setPage(1); }} placeholder="Search stories, topics, or ideas…"/><button type="submit">Search</button></form>
      <div className="category-tabs">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => { setCategory(item); setPage(1); }}>{item}</button>)}</div>
      {error && <div className="alert error">{error}</div>}
      {loading ? <div className="page-loading">Finding good reads…</div> : posts.length ? <div className="post-grid">{posts.map(post => <PostCard key={post._id} post={post}/>)}</div> : <div className="empty-state"><span>✳</span><h3>No stories found yet</h3><p>Try another search or be the first to publish something.</p>{user && <Link className="button button-dark" to="/write">Write a story</Link>}</div>}
      {pages > 1 && <div className="pagination"><button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>← Previous</button><span>Page {page} of {pages}</span><button disabled={page >= pages} onClick={() => setPage(p => p + 1)}>Next →</button></div>}
    </section></>;
}
