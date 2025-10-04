import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './index.css';

const API_KEY = 'b42f24bdded608785628981d748e8890'; 
const BASE_URL = 'https://api.themoviedb.org/3/movie/';

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(`${BASE_URL}${id}`, {
          params: {
            api_key: API_KEY,
          },
        });
        setMovie(response.data);
      } catch (err) {
        setError('Failed to fetch movie details. Please try again.');
      }
      setLoading(false);
    };

    fetchMovieDetails();
  }, [id]);

  if (loading) return <p className="status-message">Loading...</p>;
  if (error) return <p className="status-message error">{error}</p>;
  if (!movie) return null;

  return (
    <div className="container">
      <button className="back-button" onClick={() => navigate('/')}>
        Back to Search
      </button>
      <div className="movie-details">
        <h1>{movie.title}</h1>
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="movie-details-poster"
          />
        ) : (
          <p className="no-poster">No poster available</p>
        )}
        <p><strong>Release Date:</strong> {movie.release_date || 'N/A'}</p>
        <p><strong>Runtime:</strong> {movie.runtime ? `${movie.runtime} minutes` : 'N/A'}</p>
        <p><strong>Genres:</strong> {movie.genres?.map(g => g.name).join(', ') || 'N/A'}</p>
        <p><strong>Overview:</strong> {movie.overview || 'No overview available'}</p>
        <p><strong>Rating:</strong> {movie.vote_average ? `${movie.vote_average}/10` : 'N/A'}</p>
      </div>
    </div>
  );
}

export default MovieDetails;