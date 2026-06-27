import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter } from 'lucide-react';
import MovieCard from '../components/MovieCard';
import { api } from '../utils/api';
import './Movies.css';

const GENRES = ['Drama', 'Komediya', 'Triller', 'Aksiyon', 'Fantastika', 'Tarixiy', 'Sarguzasht', 'Biografik'];

export default function Movies() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);

  const category = searchParams.get('category') || '';
  const genre = searchParams.get('genre') || '';

  useEffect(() => {
    setLoading(true);
    setPage(1);
    api.getMovies({ category, genre, page: 1, limit: 12 })
      .then(res => { setMovies(res.data); setTotal(res.total); })
      .finally(() => setLoading(false));
  }, [category, genre]);

  const setFilter = (key, val) => {
    const params = new URLSearchParams(searchParams);
    if (val) params.set(key, val);
    else params.delete(key);
    setSearchParams(params);
  };

  const pageTitle = category === 'uzbek' ? "O'zbek Filmlar"
    : category === 'foreign' ? 'Xorijiy Filmlar'
    : genre ? `${genre} Filmlar`
    : 'Barcha Filmlar';

  return (
    <div className="movies-page">
      <div className="container">
        <div className="movies-header">
          <h1>{pageTitle} <span>{total > 0 && `(${total})`}</span></h1>
        </div>

        {/* Filters */}
        <div className="filters">
          <div className="filter-group">
            <Filter size={14} />
            <span>Kategoriya:</span>
            <button className={`filter-btn ${!category ? 'active' : ''}`} onClick={() => setFilter('category', '')}>Barchasi</button>
            <button className={`filter-btn ${category === 'uzbek' ? 'active' : ''}`} onClick={() => setFilter('category', 'uzbek')}>O'zbek</button>
            <button className={`filter-btn ${category === 'foreign' ? 'active' : ''}`} onClick={() => setFilter('category', 'foreign')}>Xorijiy</button>
          </div>
          <div className="filter-group genres">
            {GENRES.map(g => (
              <button key={g} className={`filter-btn ${genre === g ? 'active' : ''}`} onClick={() => setFilter('genre', genre === g ? '' : g)}>
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="movies-grid">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ aspectRatio: '2/3', borderRadius: 12 }} />
            ))}
          </div>
        ) : movies.length === 0 ? (
          <div className="empty-state">
            <p>Filmlar topilmadi 😔</p>
            <button onClick={() => setSearchParams({})}>Filterni tozalash</button>
          </div>
        ) : (
          <div className="movies-grid">
            {movies.map(m => <MovieCard key={m.id} movie={m} />)}
          </div>
        )}
      </div>
    </div>
  );
}
