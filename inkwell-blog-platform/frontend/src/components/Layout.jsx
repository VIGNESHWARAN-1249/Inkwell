import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, PenLine, Bookmark, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const signOut = () => { logout(); setMenuOpen(false); navigate('/'); };
  return <div className="app-shell">
    <header className="topbar"><div className="nav-wrap">
      <Link className="brand" to="/"><span className="brand-mark"><BookOpen size={19}/></span>inkwell<span className="brand-dot">.</span></Link>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>Explore</NavLink>
        {user && <><NavLink to="/saved" onClick={() => setMenuOpen(false)}><Bookmark size={15}/> Saved</NavLink><NavLink to="/write" onClick={() => setMenuOpen(false)}><PenLine size={15}/> Write</NavLink></>}
        {user ? <><span className="nav-user">Hi, {user.name.split(' ')[0]}</span><button className="nav-logout" onClick={signOut}><LogOut size={15}/> Log out</button></> : <><Link to="/login" onClick={() => setMenuOpen(false)}>Log in</Link><Link className="nav-cta" to="/register" onClick={() => setMenuOpen(false)}>Get started</Link></>}
      </nav>
    </div></header>
    <main>{children}</main>
    <footer className="footer"><div><Link className="brand footer-brand" to="/">inkwell<span className="brand-dot">.</span></Link><span>Ideas are better when shared.</span></div><span>© {new Date().getFullYear()} InkWell Blog</span></footer>
  </div>;
}
