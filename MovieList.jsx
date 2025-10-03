import React from 'react';
import MovieCard from './MovieCard';
import './MovieList.css';

const MovieList = ({ movies, onMovieSelect }) => {
  if (movies.length === 0) {
    return (
      <div className="no-movies">
        <h2>No movies found</h2>
        <p>Try searching for a different title</p>
      </div>
    );
  }

  return (
    <div className="movie-list">
      <h2>Search Results</h2>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onSelect={onMovieSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieList;