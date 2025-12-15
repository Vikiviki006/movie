import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { Card } from "../components/card";

export const Movielist = ({title,apiPath}) => {

  const {data:movies}=useFetch(apiPath);
  useEffect(() => {document.title=title;});
  const navigator = useNavigate();
  return (
    <div>

      {/* need to display the title div for movielist alone */}
    <main className="container">
      {title == "Discover the Best Films for You"?(
        <div className="bg-body-teritary p-5 mb-4 rounded-3 text-center border mb-5">
          <h3 className="text-primary">
            Discover. Watch. Love.
          </h3>
          <p className="lead">
           Discover hidden gems, trending hits, and timeless classics. Sit back, relax, and let us pick the perfect film for you.
          </p>
          <button className="btn btn-primary" onClick={()=>navigator("/movies/upcoming")}>EXPLORE NOW</button>
        </div>
      ):""}



      <h5 className="text-danger py-2 border-b">{title}</h5>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3 py-2">
        {movies.map((movie)=>
          {return <Card key={movie.id} movie={movie}/>}
          )}
      </div>
    </main>
    </div>
  )
};
