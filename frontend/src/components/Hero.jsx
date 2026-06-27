import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import './Hero.css';

export default function Hero({ movies = [] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (movies.length < 2) return;
    const timer = setInterval(() => setCurrent(c => (c + 1) % movies.length), 6000);
    return () => clearInterval(timer);
  }, [movies.length]);

  if (!movies.length) return <div className="hero-skeleton skeleton" />;

  const movie = movies[current];

  return (
    <div className="hero">
      {/* Backdrop images */}
      {movies.map((m, i) => (
        <div key={m.id} className={`hero-bg ${i === current ? 'active' : ''}`}>
          <img src={m.backdrop} alt="" />
        </div>
      ))}

      <div className="hero-overlay" />

      <div className="container hero-content fade-in" key={movie.id}>
        <div className="hero-badges">
          {movie.isNew && <span className="hero-badge red">YANGI</span>}
          <span className="hero-badge purple">{movie.genre[0]}</span>
          <span className="hero-badge dark">{movie.country}</span>
        </div>

        <h1 className="hero-title">{movie.title}</h1>

        <div className="hero-meta">
          <span className="hero-rating"><Star size={14} fill="#f5c518" color="#f5c518" /> {movie.rating}</span>
          <span>{movie.year}</span>
          <span>{movie.duration} daqiqa</span>
          <span>{movie.language}</span>
        </div>

        <p className="hero-desc">{movie.description}</p>

        <div className="hero-actions">
          <Link to={`/movie/${movie.id}`} className="btn-primary">
            <Play size={18} fill="white" /> Ko'rish
          </Link>
          <Link to={`/movie/${movie.id}`} className="btn-ghost">
            <Info size={18} /> Batafsil
          </Link>
        </div>
      </div>

      {/* Slider controls */}
      <div className="hero-dots">
        {movies.map((_, i) => (
          <button
            key={i}
            className={`dot-btn ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>

      <button className="hero-nav prev" onClick={() => setCurrent(c => (c - 1 + movies.length) % movies.length)}>
        <ChevronLeft size={24} />
      </button>
      <button className="hero-nav next" onClick={() => setCurrent(c => (c + 1) % movies.length)}>
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
