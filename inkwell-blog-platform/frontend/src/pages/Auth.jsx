import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';

export default function Auth({ mode }) {
  const isRegister = mode === 'register';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { authenticate } = useAuth();
  const navigate = useNavigate();
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true);
    try { const data = await api(`/auth/${isRegister ? 'register' : 'login'}`, { method: 'POST', body: JSON.stringify(form) }); authenticate(data); navigate('/'); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  };
  return <section className="auth-page"><div className="auth-decoration"><div className="auth-orbit"/><span>✳</span><p>Every great story<br/>starts somewhere.</p></div><div className="auth-panel"><Link to="/" className="brand"><span className="brand-mark"><BookOpen size={19}/></span>inkwell<span className="brand-dot">.</span></Link><div className="eyebrow">{isRegister ? 'JOIN THE COMMUNITY' : 'WELCOME BACK'}</div><h1>{isRegister ? 'Create your account.' : 'Good to see you.'}</h1><p>{isRegister ? 'Make space for your ideas. Your people are here.' : 'Pick up where your curiosity left off.'}</p>
    <form onSubmit={submit} className="form-stack">{isRegister && <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Your name" minLength="2" maxLength="40" required/></label>}<label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label><label>Password<input type="password" name="password" value={form.password} onChange={update} placeholder="At least 8 characters" minLength="8" required/></label>{error && <div className="alert error">{error}</div>}<button className="button button-dark full-button" disabled={busy}>{busy ? 'Please wait…' : isRegister ? 'Create account →' : 'Log in →'}</button></form><div className="auth-switch">{isRegister ? 'Already have an account?' : 'New to InkWell?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link></div></div></section>;
}
