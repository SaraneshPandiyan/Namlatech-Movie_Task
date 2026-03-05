import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  if (!movie) return null;

  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      {imageUrl ? (
        <img src={imageUrl} alt={movie.title} />
      ) : (
        <div className="no-image">No Image</div>
      )}

      <p>{movie.title}</p>
      <small>{movie.release_date}</small>
    </Link>
  );
}
