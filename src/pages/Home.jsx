import { useEffect, useState } from "react";
import MovieList from "../components/MovieList";
import {
  getCollectionMovies,
  searchMovies,
  discoverByLanguage,
} from "../services/tmdbApi";

const COLLECTION_ID = 1241;

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("collection");

  useEffect(() => {
    loadCollection();
  }, []);

  const loadCollection = async () => {
    try {
      setLoading(true);
      const data = await getCollectionMovies(COLLECTION_ID);
      setMovies(data.parts || []);
      setMode("collection");
    } catch (e) {
      console.error("Failed to load collection", e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      setLoading(true);
      const data = await searchMovies(query);
      setMovies(data.results || []);
      setMode("search");
    } catch (e) {
      console.error("Search failed", e);
    } finally {
      setLoading(false);
    }
  };

  const loadTamil = async () => {
    try {
      setLoading(true);
      const data = await discoverByLanguage("ta");
      setMovies(data.results || []);
      setMode("tamil");
    } catch (e) {
      console.error("Failed to load Tamil movies", e);
    } finally {
      setLoading(false);
    }
  };

  const loadTelugu = async () => {
    try {
      setLoading(true);
      const data = await discoverByLanguage("te");
      setMovies(data.results || []);
      setMode("telugu");
    } catch (e) {
      console.error("Failed to load Telugu movies", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-bg">
      <div className="p-6">
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1 className="text-2xl font-bold mb-4">
            Movie Collection 
          </h1>

          <form onSubmit={handleSearch} className="search-box">
            <input
              type="text"
              placeholder="Search movie..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
        </div>

        {/* Centered Language Buttons */}
        <div className="language-bar">
          <button
            onClick={loadCollection}
            className={`px-4 py-2 rounded ${
              mode === "collection" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            English Movies
          </button>

          <button
            onClick={loadTamil}
            className={`px-4 py-2 rounded ${
              mode === "tamil" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Tamil Movies
          </button>

          <button
            onClick={loadTelugu}
            className={`px-4 py-2 rounded ${
              mode === "telugu" ? "bg-black text-white" : "bg-gray-200"
            }`}
          >
            Telugu Movies
          </button>
        </div>

        {/* Movie Grid */}
          <MovieList movies={movies} />
       
      </div>
    </div>
  );
}
