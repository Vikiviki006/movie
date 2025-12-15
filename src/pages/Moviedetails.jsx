import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import bkup from "../assets/OIP.webp";
import { convertMinutesToHours } from '../utility/utils';

export const Moviedetails = () => {
  const { id } = useParams();
  const key = import.meta.env.VITE_API_KEY;
  const [movie, setMovie] = useState({});

  const url = `https://api.themoviedb.org/3/movie/${id}?api_key=${key}`;

  const image = movie.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.poster_path}`
    : bkup;

  useEffect(() => {
    async function fetchMovie() {
      const res = await fetch(url);
      const data = await res.json();
      setMovie(data);
    }
    fetchMovie();
  }, []);

  useEffect(() => {
    if (movie?.title) {
      document.title = movie.title;
    }
  }, [movie?.title]);

  return (
    <main className="bg-dark text-light min-vh-100 pt-5">
      <div className="container py-4">

        {/* Title */}
        <h3 className="text-warning fw-bold mb-4">
          {movie.title}
        </h3>

        <div className="row g-4">

          {/* Poster */}
          <div className="col-md-4">
            <img
              src={image}
              alt={movie.title}
              className="img-fluid rounded shadow border border-secondary"
            />
          </div>

          {/* Details */}
          <div className="col-md-8">

            <p className="lead text-light opacity-75">
              {movie.overview}
            </p>

            {/* Genres */}
            {movie.genres && (
              <div className="mb-3">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="badge bg-warning text-dark me-2 mb-2"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Ratings */}
            <p className="mt-3">
              <i className="bi bi-star-fill text-warning me-1"></i>
              {movie.vote_average}
              <span className="mx-2">|</span>
              <i className="bi bi-people-fill text-success me-1"></i>
              {movie.vote_count} votes
            </p>

            {/* Table */}
            <table className="table table-dark table-bordered w-75 mt-4">
              <tbody>
                <tr>
                  <th>Runtime</th>
                  <td>{convertMinutesToHours(movie.runtime)}</td>
                </tr>
                <tr>
                  <th>Budget</th>
                  <td>${movie.budget?.toLocaleString()}</td>
                </tr>
                <tr>
                  <th>Revenue</th>
                  <td>${movie.revenue?.toLocaleString()}</td>
                </tr>
                <tr>
                  <th>Release Date</th>
                  <td>{movie.release_date}</td>
                </tr>
              </tbody>
            </table>

            {/* IMDB Button */}
            {movie.imdb_id && (
              <a
                className="btn btn-warning text-dark fw-semibold mt-2"
                target="_blank"
                rel="noreferrer"
                href={`https://www.imdb.com/title/${movie.imdb_id}`}
              >
                View on IMDb
              </a>
            )}

          </div>
        </div>

      </div>
    </main>
  );
};
