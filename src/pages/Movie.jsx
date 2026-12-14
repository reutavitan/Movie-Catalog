
import { useParams, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getMovie } from "../api.js";

function Movie() {
    const { id } = useParams();
    const navigate = useNavigate();

    const {
        data: movie,
        isPending,
        isError
    } = useQuery({
        queryKey: ["movies", id],
        queryFn: () => getMovie(id),
    });

    if (isPending) return <p>Loading...</p>;

    if (isError) return <h2>Movie not found</h2>;

    return (
        <div>
            <h2>{movie.title}</h2>
            <p>Year: {movie.year}</p>
            <p>Genre: {movie.genre}</p>

            <button onClick={() => navigate(-1)}>
                Back
            </button>
        </div>
    );
}

export default Movie;
