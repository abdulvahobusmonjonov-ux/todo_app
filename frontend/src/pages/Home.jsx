import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, TrendingUp, Star, Film } from 'lucide-react';
import Hero from '../components/Hero';
import MovieSection from '../components/MovieSection';
import { api } from '../utils/api';
import './Home.css';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [newMovies, setNewMovies] = useState([]);
  const [topMovies, setTopMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getFeatured(), api.getNew(), api.getTop()])
      .then(([f, n, t]) => {
        setFeatured(f);
        setNewMovies(n);
        setTopMovies(t);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home-page">
      <Hero movies={featured} />

      {/* AI Banner */}
      <div className="container">
        <Link to="/ai-chat" className="ai-banner">
          <div className="ai-banner-content">
            <Sparkles size={24} className="ai-banner-icon" />
            <div>
              <h3>AI Film Tavsiyasi</h3>
              <p>Kayfiyatingizga mos film toping — sun'iy intellekt yordamida</p>
            </div>
          </div>
          <span className="ai-banner-cta">Sinab ko'rish →</span>
        </Link>
      </div>

      <div className="container sections">
        <MovieSection
          title="🎬 Yangi Filmlar"
          movies={newMovies}
          loading={loading}
        />
        <MovieSection
          title="⭐ Top Baholangan"
          movies={topMovies}
          loading={loading}
        />

        {/* Stats row */}
        <div className="stats-row">
          <div className="stat-card">
            <Film size={28} className="stat-icon" />
            <div>
              <h3>1,200+</h3>
              <p>Filmlar</p>
            </div>
          </div>
          <div className="stat-card">
            <TrendingUp size={28} className="stat-icon" />
            <div>
              <h3>50,000+</h3>
              <p>Oylik foydalanuvchi</p>
            </div>
          </div>
          <div className="stat-card">
            <Star size={28} className="stat-icon" />
            <div>
              <h3>HD/4K</h3>
              <p>Yuqori sifat</p>
            </div>
          </div>
          <div className="stat-card">
            <Sparkles size={28} className="stat-icon" />
            <div>
              <h3>AI</h3>
              <p>Tavsiya tizimi</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
