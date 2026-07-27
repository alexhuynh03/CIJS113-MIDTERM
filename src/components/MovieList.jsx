import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, onSelectMovie }) => {
  return (
    <section className="new-release-section">
      <h3>New Release</h3>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard 
            key={movie.id} 
            movie={movie} 
            onSelectMovie={onSelectMovie} 
          />
        ))}
      </div>
    </section>
  );
};

export default MovieList;