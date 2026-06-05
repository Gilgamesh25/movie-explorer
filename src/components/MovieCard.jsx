import { useContext } from "react";
import { WatchlistContext } from "../context/WatchlistContext";

const MovieCard = ({ movie }) => {
  const { addMovie, removeMovie, isInWatchlist } = useContext(WatchlistContext);

  const saved = isInWatchlist(movie.imdbID);
  const posterUrl = movie.Poster !== "N/A" ? movie.Poster : null;

  const handleWatchlistClick = () => {
    if (saved) {
      removeMovie(movie.imdbID);
      return;
    }

    addMovie(movie);
  };

  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-slate-950/80 shadow-lg shadow-black/20 transition duration-200 hover:-translate-y-1 hover:border-amber-300/60 hover:shadow-amber-950/30">
      <div className="aspect-[2/3] w-full overflow-hidden bg-slate-900">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.Title}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm font-semibold text-slate-500">
            No poster
          </div>
        )}
      </div>

      <div className="flex min-h-36 flex-col p-3">
        <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-white">
          {movie.Title}
        </h3>

        <p className="mt-1 text-sm text-amber-200">{movie.Year}</p>

        <button
          type="button"
          onClick={handleWatchlistClick}
          className={`mt-auto rounded-md px-3 py-2 text-sm font-semibold transition focus:outline-none focus:ring-4 focus:ring-amber-300/25 ${
            saved
              ? "border border-white/10 bg-white/10 text-slate-100 hover:bg-white/15"
              : "bg-amber-300 text-slate-950 hover:bg-amber-200"
          }`}
        >
          {saved ? "Remove" : "Add to watchlist"}
        </button>
      </div>
    </article>
  );
};

export default MovieCard;
