import React from 'react'
import pnf404 from '../assets/pnf404.png';
import {Link} from 'react-router-dom';

export const PageNotFound = () => {
  return (
    <div className='container'>
      <img src={pnf404} alt="12" />
      <p className='text-center'>
        <Link to="/" className='btn btn-danger'>Go to Home</Link>
      </p>
    </div>
  )
};




