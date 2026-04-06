function MovieCard({ movie, onSelectMovie }) {
  //How the movie cards will look with an image, title release date and rating
  
  const imageUrl = `https://image.tmdb.org/t/p/w94_and_h141_face${movie.poster_path}`;
  return (
    <div
      className="movieCard"
      onClick={() => onSelectMovie(movie)}
    >
      <img src={imageUrl}/>

      <h3>{movie.title}</h3>

      <p>Year: {movie.release_date?.substring(0, 4)}</p>

      <p>Rating: {movie.vote_average}</p>

    </div>
  );
}

export default MovieCard;