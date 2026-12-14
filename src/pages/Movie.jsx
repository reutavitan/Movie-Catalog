import { useParams, useNavigate } from "react-router-dom";
import { movies } from "../data/movies";

function Movie() {
    const id = useParams().id;
    const movie = movies.find((movie) => movie.id === Number(id));
    const navigate = useNavigate();
    if (!movie){
        return <h1>Movie not found</h1>
    }
  return (
    <>
      <h1>Movie: {movie.title}</h1>
      <p>Year: {movie.year}</p>
      <p>Genre: {movie.genre}</p>
      <button onClick={() => {navigate(-1)}}>Back</button>
    </>
  );
}

export default Movie;
