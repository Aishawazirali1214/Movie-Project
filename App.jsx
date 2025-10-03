import React, { useState, useEffect } from 'react';
import './App.css';
import MovieList from './components/MovieList';
import SearchBox from './components/SearchBox';
import MovieDetails from './components/MovieDetails';

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = '64b31276'; // Get from https://www.omdbapi.com/
  const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

  const searchMovies = async (title) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_URL}&s=${title}`);
      const data = await response.json();
      
      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setError(data.Error);
        setMovies([]);
      }
    } catch (err) {
      setError('Failed to fetch movies');
      setMovies([]);
    }
    setLoading(false);
  };

  const getMovieDetails = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}&i=${id}`);
      const data = await response.json();
      setSelectedMovie(data);
    } catch (err) {
      setError('Failed to fetch movie details');
    }
    setLoading(false);
  };

  const closeMovieDetails = () => {
    setSelectedMovie(null);
  };

  useEffect(() => {
    // Search for popular movies on initial load
    searchMovies('avengers');
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>MovieFlix</h1>
        <SearchBox 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          searchMovies={searchMovies}
        />
      </header>

      <main className="app-main">
        {loading && <div className="loading">Loading...</div>}
        {error && <div className="error">{error}</div>}
        
        {selectedMovie ? (
          <MovieDetails 
            movie={selectedMovie} 
            onClose={closeMovieDetails}
          />
        ) : (
          <MovieList 
            movies={movies}
            onMovieSelect={getMovieDetails}
          />
        )}
      </main>
    </div>
  );
}

export default App;

