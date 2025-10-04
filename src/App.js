import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import axios from 'axios';
import MovieDetails from './MovieDetails';
import './index.css';

const API_KEY = 'b42f24bdded608785628981d748e8890'; 
const BASE_URL = 'https://api.themoviedb.org/3/search/movie';

function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim() === '') {
      setMovies([]);
      return;
    }

    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(BASE_URL, {
          params: {
            api_key: API_KEY,
            query: query,
          },
        });
        setMovies(response.data.results);
      } catch (err) {
        setError('Failed to fetch movies. Please try again.');
      }
      setLoading(false);
    };

    fetchMovies();
  }, [query]);

  const handleCardClick = (id) => {
    navigate(`/movie/${id}`);
  };

  return (
    <div className="container">
      <h1>Movie Search App</h1>
      <input
        type="text"
        placeholder="Search for a movie..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      {loading && <p className="status-message">Loading...</p>}
      {error && <p className="status-message error">{error}</p>}
      {!loading && movies.length === 0 && query && <p className="status-message">No movies found.</p>}
      <div className="movie-grid">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => handleCardClick(movie.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleCardClick(movie.id)}
            aria-label={`View details for ${movie.title}`}
          >
            {movie.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="movie-poster"
              />
            ) : (
              <p className="no-poster">No poster available</p>
            )}
            <h3>{movie.title}</h3>
            <p>Year: {movie.release_date ? movie.release_date.slice(0, 4) : 'N/A'}</p>
            <p className="overview">{movie.overview.slice(0, 100)}...</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AppWrapper() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
}