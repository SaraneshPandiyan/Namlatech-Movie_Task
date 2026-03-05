const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const fetchJson = async (url, errorMsg) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(errorMsg);
  return res.json();
};

export const getCollectionMovies = (collectionId) => {
  return fetchJson(
    `${BASE_URL}/collection/${collectionId}?api_key=${API_KEY}`,
    "Failed to fetch collection"
  );
};

export const getMovieDetails = (id) => {
  return fetchJson(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}`,
    "Failed to fetch movie"
  );
};

export const searchMovies = (query) => {
  return fetchJson(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}`,
    "Failed to search movies"
  );
};

export const discoverByLanguage = (lang) => {
  return fetchJson(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=${lang}&sort_by=primary_release_date.desc`,
    "Failed to fetch by language"
  );
};
