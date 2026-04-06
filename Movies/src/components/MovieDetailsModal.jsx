import { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import { getMovieDetails } from "../services/tmdbApi";

function MovieDetailsModal({ movieId, close }) {

  const [movie, setMovie] = useState(null);

  useEffect(() => {

    async function fetchMovie() {
      const data = await getMovieDetails(movieId);
      setMovie(data);
    }

    fetchMovie();
    

  }, [movieId]);

  if (!movie) {
    return null; // wait for API
  }

  //create portal root for modal
  return ReactDOM.createPortal(

    <div className="modalOverlay" onClick={close}>

      <div className="modal" onClick={(e)=>e.stopPropagation()}>

        <button className="closeBtn" onClick={close}>X</button>

        <h2>{movie.title}</h2>

        <p>Release: {movie.release_date}</p>

        <p>Rating: {movie.vote_average}</p>

        <p>{movie.overview}</p>

      </div>

    </div>,

    // Target DOM node where the portal content will be rendered
    document.getElementById("portal-root")
  );
}

export default MovieDetailsModal;