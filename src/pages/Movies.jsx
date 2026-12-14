
import { useState } from "react";
import {
    useQuery,
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import { getMovies, createMovie } from "../api.js";
import { Link } from "react-router";

function Movies() {
    const [title, setTitle] = useState("");
    const [year, setYear] = useState("");
    const [genre, setGenre] = useState("sci-fi");

    const queryClient = useQueryClient();

    const {
        data: movies,
        isPending,
        isError,
        error
    } = useQuery({
        queryKey: ["movies"],
        queryFn: getMovies,
    });

    const mutation = useMutation({
        mutationFn: createMovie,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["movies"]
            });
        }
    });

    function handleSubmit(e) {
        e.preventDefault();

        mutation.mutate(
            {
                title,
                year: Number(year),
                genre
            },
            {
                onSuccess: () => {
                    setTitle("");
                    setYear("");
                    setGenre("sci-fi");
                }
            }
        );
    }

    if (isPending) return <div>Loading...</div>;

    if (isError) return <div>Error loading movies: {error.message}</div>;

    return (
        <div>
            <h2>Movies</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Movie title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Year"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    required
                />

                <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                >
                    <option value="sci-fi">Sci-Fi</option>
                    <option value="animation">Animation</option>
                    <option value="drama">Drama</option>
                </select>

                <button type="submit" disabled={mutation.isPending}>
                    {mutation.isPending ? "Saving..." : "Add Movie"}
                </button>
            </form>

            <ul>
                {movies.map((movie) => (
                    <li key={movie.id}>
                        <Link to={`/movies/${movie.id}`}>
                            {movie.title} ({movie.year})
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Movies;
