import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Play } from 'lucide-react';
import './MovieCard.css';

export default function MovieCard({ movie, size = 'normal' }) {
  return (
    <Link to={`/movie/${movie.id}`} className={`movie-card ${size}`}>
      <div className="card-poster">
        <img src={movie.poster} alt={movie.title} loading="lazy" />
        <div className="card-overlay">
          <button className="play-btn">
            <Play size={20} fill="white" />
          </button>
        </div>
        {movie.isNew && <span className="badge new">YANGI</span>}
        <div className="card-rating">
          <Star size={11} fill="#f5c518" color="#f5c518" />
          <span>{movie.rating}</span>
        </div>
      </div>
      <div className="card-info">
        <h3 className="card-title">{movie.title}</h3>
        <div className="card-meta">
          <span>{movie.year}</span>
          <span className="dot">·</span>
          <Clock size={11} />
          <span>{movie.duration} daq</span>
        </div>
        <div className="card-genres">
          {movie.genre.slice(0, 2).map(g => (
            <span key={g} className="genre-tag">{g}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
