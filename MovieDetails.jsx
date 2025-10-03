import React from 'react';
import './MovieDetails.css';

const MovieDetails = ({ movie, onClose }) => {
  return (
    <div className="movie-details-overlay">
      <div className="movie-details">
        <button className="close-button" onClick={onClose}>×</button>
        
        <div className="details-content">
          <div className="details-poster">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/333/fff?text=No+Image'}
              alt={movie.Title}
            />
          </div>
          
          <div className="details-info">
            <h1>{movie.Title} ({movie.Year})</h1>
            <p><strong>Rated:</strong> {movie.Rated}</p>
            <p><strong>Runtime:</strong> {movie.Runtime}</p>
            <p><strong>Genre:</strong> {movie.Genre}</p>
            <p><strong>Director:</strong> {movie.Director}</p>
            <p><strong>Actors:</strong> {movie.Actors}</p>
            <p><strong>Plot:</strong> {movie.Plot}</p>
            <p><strong>IMDb Rating:</strong> {movie.imdbRating}/10</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;