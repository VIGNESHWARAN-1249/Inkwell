import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Write from './pages/Write';
import PostDetail from './pages/PostDetail';
import Saved from './pages/Saved';

export default function App() {
  return <BrowserRouter><AuthProvider><Layout><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/login" element={<Auth mode="login"/>}/>
    <Route path="/register" element={<Auth mode="register"/>}/>
    <Route path="/posts/:id" element={<PostDetail/>}/>
    <Route path="/write" element={<ProtectedRoute><Write/></ProtectedRoute>}/>
    <Route path="/edit/:id" element={<ProtectedRoute><Write/></ProtectedRoute>}/>
    <Route path="/saved" element={<ProtectedRoute><Saved/></ProtectedRoute>}/>
    <Route path="*" element={<div className="empty-state"><h2>Page not found</h2><a href="/">Back home</a></div>}/>
  </Routes></Layout></AuthProvider></BrowserRouter>;
}
