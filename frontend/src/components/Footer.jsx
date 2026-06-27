import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Youtube, Send, Instagram } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <Film size={24} />
            <span>Uz<strong>Movie</strong></span>
          </Link>
          <p>O'zbek va xorijiy eng yaxshi filmlar. Sifatli va tez yuklash.</p>
          <div className="social-links">
            <a href="#" className="social-btn"><Youtube size={18} /></a>
            <a href="#" className="social-btn"><Send size={18} /></a>
            <a href="#" className="social-btn"><Instagram size={18} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Filmlar</h4>
          <Link to="/movies?category=uzbek">O'zbek filmlar</Link>
          <Link to="/movies?category=foreign">Xorijiy filmlar</Link>
          <Link to="/movies?genre=Drama">Dramalar</Link>
          <Link to="/movies?genre=Komediya">Komediyalar</Link>
        </div>

        <div className="footer-links">
          <h4>Sayt</h4>
          <Link to="/">Bosh sahifa</Link>
          <Link to="/ai-chat">AI Maslahat</Link>
          <a href="#">Biz haqimizda</a>
          <a href="#">Aloqa</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 UzMovie. Barcha huquqlar himoyalangan.</p>
      </div>
    </footer>
  );
}
