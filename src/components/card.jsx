import { Link } from 'react-router-dom'
import React from 'react'
import bkup from "../assets/OIP.webp"

export const Card = ({ movie }) => {

  const {
    poster_path,
    id,
    title,
    overview,
    vote_average,
    vote_count
  } = movie;

  const image = poster_path
    ? `https://image.tmdb.org/t/p/original${poster_path}`
    : bkup;

  return (
    <div className="col">
      <div
        className="card h-100 bg-dark text-light border border-secondary shadow-sm"
        title={title}
      >

        {/* Poster */}
        <img
          src={image}
          alt={title}
          className="card-img-top"
        />

        {/* Body */}
        <div className="card-body d-flex flex-column">

          <h5 className="card-title text-warning title-overflow-2">
            {title}
          </h5>

          <p className="card-text text-light opacity-75 text-overflow-2">
            {overview}
          </p>

          <div className="d-flex justify-content-between align-items-center mt-auto">

            <Link
              to={`/movie/${id}`}
              className="btn btn-sm btn-outline-warning stretched-link"
            >
              Read More
            </Link>

            <small className="text-light">
              <i className="bi bi-star-fill text-warning me-1"></i>
              {vote_average} | {vote_count}
            </small>

          </div>
        </div>

      </div>
    </div>
  );
};
