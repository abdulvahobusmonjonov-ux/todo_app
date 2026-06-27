import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Film, Menu, X, Sparkles, User, LogOut } from 'lucide-react';
import { api } from '../utils/api';
import { useAuth } from '../utils/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 2) {
        const res = await api.search(query);
        setResults(res.slice(0, 5));
      } else {
        setResults([]);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const handleResultClick = (id) => {
    setSearchOpen(false);
    setQuery('');
    setResults([]);
    navigate(`/movie/${id}`);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-logo">
          <Film size={28} className="logo-icon" />
          <span>Uz<strong>Movie</strong></span>
        </Link>

        <div className="nav-links desktop">
          <Link to="/" className="nav-link">Bosh Sahifa</Link>
          <Link to="/movies" className="nav-link">Filmlar</Link>
          <Link to="/movies?category=uzbek" className="nav-link">O'zbek</Link>
          <Link to="/movies?category=foreign" className="nav-link">Xorijiy</Link>
          <Link to="/ai-chat" className="nav-link ai-link">
            <Sparkles size={14} /> AI Maslahat
          </Link>
        </div>

        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setSearchOpen(s => !s)}>
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>
          {user ? (
            <button className="icon-btn" title={`${user.name} - Chiqish`} onClick={() => { logout(); navigate('/'); }}>
              <LogOut size={18} />
            </button>
          ) : (
            <Link to="/login" className="nav-link auth-link desktop">
              <User size={14} /> Kirish
            </Link>
          )}
          <button className="icon-btn mobile-only" onClick={() => setMenuOpen(s => !s)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className={`search-bar ${searchOpen ? 'open' : ''}`}>
        <div className="container search-inner">
          <Search size={18} className="search-icon" />
          <input
            ref={searchRef}
            type="text"
            placeholder="Film, rejissyor, aktyor qidirish..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {results.length > 0 && (
            <div className="search-results">
              {results.map(m => (
                <div key={m.id} className="search-result" onClick={() => handleResultClick(m.id)}>
                  <img src={m.poster} alt={m.title} />
                  <div>
                    <p className="result-title">{m.title}</p>
                    <p className="result-meta">{m.year} · {m.genre[0]} · ⭐ {m.rating}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/" onClick={() => setMenuOpen(false)}>Bosh Sahifa</Link>
          <Link to="/movies" onClick={() => setMenuOpen(false)}>Filmlar</Link>
          <Link to="/movies?category=uzbek" onClick={() => setMenuOpen(false)}>O'zbek Filmlar</Link>
          <Link to="/movies?category=foreign" onClick={() => setMenuOpen(false)}>Xorijiy Filmlar</Link>
          <Link to="/ai-chat" onClick={() => setMenuOpen(false)}>
            <Sparkles size={14} /> AI Maslahat
          </Link>
          {user ? (
            <a onClick={() => { logout(); setMenuOpen(false); navigate('/'); }}>
              <LogOut size={14} /> Chiqish ({user.name})
            </a>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              <User size={14} /> Kirish / Ro'yxatdan o'tish
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
