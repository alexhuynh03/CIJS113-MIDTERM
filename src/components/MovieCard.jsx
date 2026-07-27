import React from 'react';

const MovieCard = ({ movie, onSelectMovie }) => {
  return (
    <div className="movie-card" onClick={() => onSelectMovie(movie)}>
      <div className="card-image-wrapper">
        <img src={movie.image} alt={movie.movieName} />
        <span className="episode-badge">Episode {movie.episode}</span>
      </div>
      <h4 className="movie-title">{movie.movieName}</h4>
    </div>
  );
};

export default MovieCard;