// API key used to authenticate requests to the TMDB API 
// // This key allows the application to access movie data
const API_KEY = "1d6fd69395105ed8082f623d79874753";
const BASE_URL = "https://api.themoviedb.org/3";

// Send request to TMDB API for top rated movies
export const getTopMovies = async (page = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&page=${page}`
  );

  const data = await response.json();
  return data.results;
};

//Search movies by title entered by the user 
export const searchMovies = async (query) => {
  console.log(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`);
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  );

  const data = await response.json();
  return data.results;
};

//Retrieve full details of a selected movie
export const getMovieDetails = async (id) => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=credits`
  );

  return await response.json();
};