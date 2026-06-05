import { useEffect, useState } from "react";

import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";

import useDebounce from "../hooks/useDebounce";

import { searchMovies } from "../api/omdb";

const Home = () => {
  const [search, setSearch] = useState("Batman");

  const [movies, setMovies] = useState([]);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    if (debouncedSearch.trim()) {
      fetchMovies();
    }
  }, [debouncedSearch]);

  const fetchMovies = async () => {
    try {
      setError("");

      const response = await searchMovies(debouncedSearch);

      if (response.Search) {
        setMovies(response.Search);
        return;
      }

      setMovies([]);
      setError(response.Error || "No movies found.");
    } catch (error) {
      console.log(error);
      setError("Something went wrong while searching movies.");
    }
  };

  return (
    <main className="min-h-screen px-5 py-8 text-slate-100 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <section className="grid gap-6 py-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-amber-300">
              Movie Explorer
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Search movies without the sad default-browser-input look.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Find posters, titles, and release years from OMDb in a cleaner
              gallery layout.
            </p>
          </div>

          <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />
        </section>

        <section className="rounded-lg border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/20 sm:p-6">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Search results</h2>
              <p className="text-sm text-slate-400">
                {movies.length
                  ? `${movies.length} movies for "${debouncedSearch}"`
                  : "Try another movie title."}
              </p>
            </div>
          </div>

          {error ? (
            <div className="rounded-md border border-amber-400/20 bg-amber-400/10 px-4 py-6 text-center text-sm text-amber-100">
              {error}
            </div>
          ) : (
            <MovieGrid movies={movies} />
          )}
        </section>
      </div>
    </main>
  );
};

export default Home;
