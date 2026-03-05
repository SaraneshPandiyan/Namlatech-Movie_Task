import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getMovieDetails, searchMovies } from "../services/tmdbApi";
import MovieList from "../components/MovieList";

export default function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    loadMovie();
  }, [id]);

  const loadMovie = async () => {
    try {
      const data = await getMovieDetails(id);
      setMovie(data);
    } catch (e) {
      console.error("Failed to load movie", e);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      setSearching(true);
      const data = await searchMovies(query);
      setResults(data.results || []);
    } catch (e) {
      console.error("Search failed", e);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="page-bg">
      <div className="p-6">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 className="text-2xl font-bold mb-4">Movie Collection</h1>

          <form onSubmit={handleSearch} className="search-box">
            <input
              type="text"
              placeholder="Search movie..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button>Search</button>
          </form>
        </div>

        {searching ? <p>Searching...</p> : results.length > 0 && <MovieList movies={results} />}

        {!movie ? (
          <div className="details-loading">
            <div className="details-spinner"></div>
            Loading movie details...
          </div>
        ) : (
          <div className="details-full">
            <div className="details-left">
              {movie.poster_path ? (
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
              ) : (
                <div className="no-image">No Image</div>
              )}
            </div>

            <div className="details-right">
              <h2>{movie.title}</h2>
              <p className="overview">{movie.overview}</p>
              <p> Rating: {movie.vote_average}</p>
              <p> Release: {movie.release_date}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
