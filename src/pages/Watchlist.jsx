import { useContext } from "react";
import { WatchlistContext } from "../context/WatchlistContext";
import MovieGrid from "../components/MovieGrid";

const Watchlist = () => {
  const { watchlist } = useContext(WatchlistContext);

  return (
    <main className="min-h-screen px-5 py-8 text-slate-100 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <section className="py-4">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-amber-300">
            Saved movies
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">
            My Watchlist
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            Movies you marked to revisit later.
          </p>
        </section>

        <section className="rounded-lg border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/20 sm:p-6">
          {watchlist.length === 0 ? (
            <div className="rounded-md border border-white/10 bg-slate-950/50 px-4 py-12 text-center">
              <h2 className="text-lg font-semibold text-white">
                No movies saved yet
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Search for a movie and add it to your watchlist.
              </p>
            </div>
          ) : (
            <MovieGrid movies={watchlist} />
          )}
        </section>
      </div>
    </main>
  );
};

export default Watchlist;
