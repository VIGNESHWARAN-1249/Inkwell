import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';

const initial = { title: '', excerpt: '', content: '', category: 'General', tags: '', coverImage: '' };
export default function Write() {
  const { id } = useParams();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  useEffect(() => { if (id) api(`/posts/${id}`).then(({ post }) => setForm({ title: post.title, excerpt: post.excerpt || '', content: post.content, category: post.category || 'General', tags: (post.tags || []).join(', '), coverImage: post.coverImage || '' })).catch(e => setError(e.message)); }, [id]);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError('');
    const payload = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
    try { const data = await api(id ? `/posts/${id}` : '/posts', { method: id ? 'PATCH' : 'POST', body: JSON.stringify(payload) }); navigate(`/posts/${data.post._id}`); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  return <section className="editor-page"><div className="editor-top"><div className="eyebrow">YOUR CREATIVE SPACE</div><h1>{id ? 'Edit your story' : 'Write a story'}<span className="brand-dot">.</span></h1><p>Good writing starts with an honest thought. Make it yours.</p></div><form className="editor-form" onSubmit={submit}><label>Story title<input name="title" value={form.title} onChange={update} placeholder="Give your story a title…" minLength="4" maxLength="120" required/></label><label>Short description<input name="excerpt" value={form.excerpt} onChange={update} placeholder="A one-line introduction (optional)" maxLength="240"/></label><div className="form-two"><label>Category<select name="category" value={form.category} onChange={update}>{['General','Technology','Lifestyle','Design','Education','Career'].map(x => <option key={x}>{x}</option>)}</select></label><label>Tags<input name="tags" value={form.tags} onChange={update} placeholder="react, learning, ideas"/></label></div><label>Cover image URL<input name="coverImage" value={form.coverImage} onChange={update} placeholder="https://example.com/image.jpg"/></label><label>Your story<textarea name="content" value={form.content} onChange={update} placeholder="Start with that idea you can't stop thinking about…" rows="16" minLength="20" required/></label><div className="editor-hint">Minimum 20 characters · Separate tags with commas</div>{error && <div className="alert error">{error}</div>}<div className="editor-actions"><button type="button" className="button button-light" onClick={() => navigate(-1)}>Cancel</button><button className="button button-dark" disabled={busy}>{busy ? 'Publishing…' : id ? 'Save changes →' : 'Publish story →'}</button></div></form></section>;
}
