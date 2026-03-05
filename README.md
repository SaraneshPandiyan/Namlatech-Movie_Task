🎬 Movie Collection App — NAMLATECH (https://namlatech-movie-task.vercel.app/)

This project is a React + Vite web application that allows users to browse, search, and filter movies using The Movie Database (TMDB) API. It provides a clean interface to explore a curated movie collection and view detailed information about individual movies.

Features

Browse movies from a predefined collection

Search movies by title

Filter movies by language (English, Tamil, Telugu)

View movie details including poster, overview, rating, and release date

Responsive grid layout

Graceful handling of empty search results

Fixed footer with contact links

Tech Stack

React (Vite)

React Router

CSS and Tailwind CSS

The Movie Database (TMDB) API

Getting Started

Follow these steps to run the project locally.

1. Clone the repository
git clone https://github.com/your-username/movie-collection-app.git
cd movie-collection-app

2. Install dependencies
npm install

3. Configure environment variables

Create a .env file in the root directory and add:

VITE_TMDB_API_KEY=your_tmdb_api_key_here


Get your API key from https://www.themoviedb.org/

4. Start the development server
npm run dev


Open your browser at:

http://localhost:5173

Project Structure
src/
 ├── components/
 │    ├── MovieCard.jsx
 │    ├── MovieList.jsx
 ├── pages/
 │    ├── Home.jsx
 │    ├── Details.jsx
 ├── services/
 │    └── tmdbApi.js
 ├── App.jsx
 ├── main.jsx
 ├── index.css
 └── App.css

How It Works

The Home page loads and displays movies from TMDB.

Users can search for movies or filter them by language.

Clicking a movie navigates to the details page.

All API calls are handled in tmdbApi.js.

Future Improvements

Pagination for large result sets

Favorites or watchlist feature

Movie trailers integration

Authentication

Author

Saranesh Pandiyan
Email: saraneshpandiyans@gmail.com

LinkedIn: https://www.linkedin.com/in/saranesh-pandiyan-51858025b
