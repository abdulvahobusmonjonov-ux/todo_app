import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, Play, Eye, Calendar, Globe, User, ChevronLeft, Sparkles, X } from 'lucide-react';
import MovieCard from '../components/MovieCard';
import { api } from '../utils/api';
import './MovieDetail.css';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiDesc, setAiDesc] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [playerOpen, setPlayerOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    setAiDesc('');
    api.getMovie(Number(id))
      .then(setMovie)
      .finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [id]);

  const loadAiDesc = async () => {
    if (aiDesc) return;
    setAiLoading(true);
    try {
      const res = await api.aiDescribe(Number(id));
      setAiDesc(res.description);
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) return (
    <div className="detail-page">
      <div className="detail-skeleton">
        <div className="skeleton" style={{ height: 400, borderRadius: 0 }} />
      </div>
    </div>
  );

  if (!movie) return (
    <div className="detail-page container">
      <p style={{ paddingTop: 100 }}>Film topilmadi.</p>
    </div>
  );

  return (
    <div className="detail-page">
      {/* Backdrop */}
      <div className="detail-backdrop">
        <img src={movie.backdrop} alt="" />
        <div className="backdrop-overlay" />
      </div>

      <div className="container detail-content">
        <Link to="/movies" className="back-link">
          <ChevronLeft size={16} /> Orqaga
        </Link>

        <div className="detail-main">
          <div className="detail-poster">
            <img src={movie.poster} alt={movie.title} />
            {movie.isNew && <span className="detail-badge">YANGI</span>}
          </div>

          <div className="detail-info">
            <div className="detail-genres">
              {movie.genre.map(g => <span key={g} className="genre-tag">{g}</span>)}
            </div>

            <h1 className="detail-title">{movie.title}</h1>
            {movie.titleEn !== movie.title && (
              <p className="detail-title-en">{movie.titleEn}</p>
            )}

            <div className="detail-meta">
              <span className="meta-rating"><Star size={16} fill="#f5c518" color="#f5c518" /> {movie.rating}/10</span>
              <span><Calendar size={14} /> {movie.year}</span>
              <span><Clock size={14} /> {movie.duration} daqiqa</span>
              <span><Eye size={14} /> {movie.views.toLocaleString()} ko'rish</span>
              <span><Globe size={14} /> {movie.country}</span>
            </div>

            <div className="detail-actions">
              <button className="btn-primary" style={{ fontSize: '1rem', padding: '14px 32px' }} onClick={() => setPlayerOpen(true)}>
                <Play size={20} fill="white" /> Ko'rish
              </button>
              <button className="btn-ghost ai-desc-btn" onClick={loadAiDesc} disabled={aiLoading}>
                <Sparkles size={18} /> {aiLoading ? 'Yuklanmoqda...' : 'AI Tavsif'}
              </button>
            </div>

            <div className="detail-desc">
              {aiDesc ? (
                <div className="ai-desc-box">
                  <p className="ai-label"><Sparkles size={13} /> AI tavsifi</p>
                  <p>{aiDesc}</p>
                </div>
              ) : (
                <p>{movie.description}</p>
              )}
            </div>

            <div className="detail-credits">
              <div className="credit-row">
                <span className="credit-label"><User size={13} /> Rejissyor</span>
                <span className="credit-value">{movie.director}</span>
              </div>
              <div className="credit-row">
                <span className="credit-label">Tillar</span>
                <span className="credit-value">{movie.language}</span>
              </div>
              <div className="credit-row">
                <span className="credit-label">Aktyorlar</span>
                <span className="credit-value">{movie.cast.join(', ')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related */}
        {movie.related?.length > 0 && (
          <div className="related-section">
            <h2 className="section-title" style={{ paddingLeft: 16 }}>O'xshash Filmlar</h2>
            <div className="related-grid">
              {movie.related.map(m => <MovieCard key={m.id} movie={m} />)}
            </div>
          </div>
        )}
      </div>

      {/* Video Player Modal */}
      {playerOpen && (
        <div className="video-modal-overlay" onClick={() => setPlayerOpen(false)}>
          <div className="video-modal" onClick={e => e.stopPropagation()}>
            <button className="video-modal-close" onClick={() => setPlayerOpen(false)}>
              <X size={20} />
            </button>
            {movie.videoUrl ? (
              <video src={movie.videoUrl} controls autoPlay style={{ width: '100%' }} />
            ) : (
              <div style={{ padding: 60, textAlign: 'center', color: '#fff' }}>
                Bu film uchun video manba topilmadi.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
