import MovieCard from "./MovieCard";

function MovieList({ movies, onSelectMovie }) {

  return (
    <div className="movieGrid">

      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onSelectMovie={onSelectMovie}
        />
      ))}

    </div>
  );
}

export default MovieList;