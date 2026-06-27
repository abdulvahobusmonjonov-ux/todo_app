import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import './MovieSection.css';

export default function MovieSection({ title, movies = [], loading = false }) {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' });
  };

  return (
    <section className="movie-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <div className="scroll-btns">
          <button className="scroll-btn" onClick={() => scroll(-1)}><ChevronLeft size={18} /></button>
          <button className="scroll-btn" onClick={() => scroll(1)}><ChevronRight size={18} /></button>
        </div>
      </div>

      <div className="movies-row" ref={scrollRef}>
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton card-skeleton" />
            ))
          : movies.map(m => <MovieCard key={m.id} movie={m} />)
        }
      </div>
    </section>
  );
}
