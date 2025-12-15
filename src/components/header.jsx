import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom';

export const Header = () => {
  const navigator = useNavigate();

  const handleSearch=(e)=>{
    e.preventDefault();
    const queryTerm=e.target.search.value;
    e.target.reset();
    navigator(`/search?q=${queryTerm}`);
  }

  return (
    <nav className="navbar navbar-expand-md fixed-top bg-primary navbar-dark">
      <div className="container-fluid">
        <NavLink  to = "/" className="navbar-brand">
          <i className="bi bi-film">MOVIEHUNT</i></NavLink>


          <button className='navbar-toggler' type='button' data-bs-toggle='collapse'
           data-bs-target='#menu'>
            <span className="navbar-toggler-icon"></span>
          </button>


        <div className='collapse navbar-collapse' id='menu'>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">


            <li className="nav-item"><NavLink className = "nav-link" to ="/">HOME</NavLink></li>
            <li className="nav-item"><NavLink className = "nav-link" to ="/movies/top">TOP RATED</NavLink></li>
            <li className="nav-item"><NavLink className = "nav-link" to ="/movies/popular">POPULAR</NavLink></li>
            <li className="nav-item"><NavLink className = "nav-link" to ="/movies/upcoming">UPCOMING</NavLink></li>
          </ul>


          <form onSubmit={handleSearch}>
            <input name="search" type="text" className= "form-control " placeholder="Search" />
          </form>


        </div>
      </div>
    </nav>
  )
};






