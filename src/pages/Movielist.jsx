import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { Card } from "../components/card";

export const Movielist = ({ title, apiPath }) => {
  const { data: movies } = useFetch(apiPath);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    /* Dark cinema background */
    <div className="bg-dark text-light min-vh-100 pt-5">
      <main className="container py-4">

        {/* Hero section only for Discover page */}
        {title === "Discover the Best Films for You" && (
          <div className="bg-black bg-opacity-75 p-5 mb-5 rounded-3 text-center border border-secondary shadow">
            <h3 className="text-warning fw-bold mb-3">
              Discover. Watch. Love.
            </h3>
            <p className="lead text-light opacity-75 mb-4">
              Discover hidden gems, trending hits, and timeless classics.
              Sit back, relax, and let us pick the perfect film for you.
            </p>
            <button
              className="btn btn-warning btn-lg text-dark fw-semibold px-4"
              onClick={() => navigate("/movies/upcoming")}
            >
              Explore Now
            </button>
          </div>
        )}

        {/* Page title */}
        <h5 className="text-warning fw-semibold py-2 mb-4 border-bottom border-secondary">
          {title}
        </h5>

        {/* Movie cards */}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {movies.map((movie) => (
            <Card key={movie.id} movie={movie} />
          ))}
        </div>

      </main>
    </div>
  );
};
