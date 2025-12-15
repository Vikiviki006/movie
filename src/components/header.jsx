import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom';

export const Header = () => {
  const navigator = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const queryTerm = e.target.search.value;
    e.target.reset();
    navigator(`/search?q=${queryTerm}`);
  };

  return (
    <nav className="navbar navbar-expand-md fixed-top navbar-dark bg-dark border-bottom border-secondary shadow-sm">
      <div className="container-fluid">

        {/* Brand */}
        <NavLink to="/" className="navbar-brand fw-bold text-warning">
          <i className="bi bi-film me-2"></i> MOVIEHUNT
        </NavLink>

        {/* Toggle button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu */}
        <div className="collapse navbar-collapse" id="menu">

          <ul className="navbar-nav me-auto mb-2 mb-md-0 gap-md-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">HOME</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/movies/top">TOP RATED</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/movies/popular">POPULAR</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/movies/upcoming">UPCOMING</NavLink>
            </li>
          </ul>

          {/* Search */}
<form className="d-flex" onSubmit={handleSearch}>
  <input
    name="search"
    type="text"
    className="form-control form-control-sm bg-white text-dark border-0 placeholder-warning"
    placeholder="Search movies..."
  />
</form>

        </div>
      </div>
    </nav>
  );
};
