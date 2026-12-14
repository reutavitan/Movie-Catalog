import { movies } from "./data/movies"
import { Link } from "react-router-dom"
function Movies() {
    return (
        <div>
            <h1>Movies</h1>
            <ul>
                {movies.map((movie) => (
                    <li key={movie.id}>
                        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Movies
