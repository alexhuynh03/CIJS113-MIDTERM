import React from 'react';

const Banner = ({ movie }) => {
  if (!movie) return null;

  return (
    <section className="explore-section">
      <h2>Explore</h2>
      <p className="sub-title">What are you gonna watch today?</p>
      
      <div 
        className="banner-card" 
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url(${movie.image})` }}
      >
        <div className="banner-content">
          <h3>{movie.movieName}</h3>
          <p>{movie.description}</p>
        </div>
      </div>
    </section>
  );
};

export default Banner;