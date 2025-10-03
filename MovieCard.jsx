import React from 'react';
// import './MovieCard.css';

const MovieCard = ({ movie, onSelect }) => {
  const placeholderImage = 'https://via.placeholder.com/300x450/333/fff?text=No+Image';

  return (
    <div className="movie-card" onClick={() => onSelect(movie.imdbID)}>
      <div className="movie-poster">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : placeholderImage}
          alt={movie.Title}
        />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.Title}</h3>
        <p className="movie-year">({movie.Year})</p>
        <p className="movie-type">{movie.Type}</p>
      </div>
    </div>
  );
};

export default MovieCard;