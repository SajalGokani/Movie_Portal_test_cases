import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import GenreFilter from "../components/GenreFilter";
import MovieList from "../components/MovieList";
import Pagination from "../components/Pagination";
import MovieDetailsModal from "../components/MovieDetailsModal";

import { getTopMovies, searchMovies } from "../services/tmdbApi";

function Home() {

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [genre, setGenre] = useState("");

    // Function to fetch top rated movies from the API
  useEffect(() => {
    async function fetchMovies() {
      const data = await getTopMovies(page);
      setMovies(data);
    }

    fetchMovies();
  }, [page]);

  const handleSearch = async (term) => {
    setSearchTerm(term);

    if (term === "") {
      const data = await getTopMovies();
      setMovies(data);
    } else {
      const data = await searchMovies(term);
      setMovies(data);
    }
  };

    
  const filteredMovies = genre
    ? movies.filter((m) => m.genre_ids.includes(Number(genre)))
    : movies;

  return (
    <div className="container">

      <h1>Movie Portal</h1>

      <SearchBar onSearch={handleSearch} />

      <GenreFilter setGenre={setGenre} />

      <MovieList movies={filteredMovies} onSelectMovie={setSelectedMovie} />

      <Pagination page={page} setPage={setPage} />

      {selectedMovie && (
        <MovieDetailsModal
          movieId={selectedMovie.id}
          close={() => setSelectedMovie(null)}
        />
      )}

    </div>
  );
}

export default Home;