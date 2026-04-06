function GenreFilter({ setGenre }) {

  // genre filter to go through types of movies
  return (
    <select onChange={(e) => setGenre(e.target.value)}>

      <option value="">All Genres</option>
      <option value="28">Action</option>
      <option value="35">Comedy</option>
      <option value="18">Drama</option>
      <option value="27">Horror</option>

    </select>
  );
}

export default GenreFilter;