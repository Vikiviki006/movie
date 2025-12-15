import { Routes, Route } from 'react-router-dom';
import { Movielist } from '../pages/Movielist.jsx';
import { Moviedetails } from '../pages/Moviedetails.jsx';
import { Search } from '../pages/search.jsx';
import { PageNotFound } from '../pages/pagenotfound.jsx';
export const AllRoute = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Movielist title="Discover the Best Films for You" apiPath ="movie/now_playing"/>}/>
        <Route path='movies/popular' element={<Movielist title="Popular" apiPath ="movie/popular"/>}/>
        <Route path='movies/top' element={<Movielist title="Top movies" apiPath ="movie/top_rated"/>}/>
        <Route path='movies/upcoming' element={<Movielist title="Upcoming movies" apiPath ="movie/upcoming"/>}/>

        <Route path='movie/:id' element={<Moviedetails/>}/>

        <Route path='search' element ={<Search apiPath ="search/movie"/>}/>

        <Route path='*' element ={<h2 className='text-center mt-5'><PageNotFound/></h2>}/>
      </Routes>
    </>
  );
};
