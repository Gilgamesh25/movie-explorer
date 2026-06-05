import { createContext, useEffect, useState } from "react";

export const WatchlistContext = createContext();

const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const savedWatchlist = localStorage.getItem("watchlist");

    try {
      setWatchlist(savedWatchlist ? JSON.parse(savedWatchlist) : []);
    } catch {
      setWatchlist([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const addMovie = (movie) => {
    setWatchlist((currentWatchlist) => {
      const exists = currentWatchlist.some(
        (item) => item.imdbID === movie.imdbID
      );

      return exists ? currentWatchlist : [...currentWatchlist, movie];
    });
  };

  const removeMovie = (id) => {
    setWatchlist((currentWatchlist) =>
      currentWatchlist.filter((movie) => movie.imdbID !== id)
    );
  };

  const isInWatchlist = (id) => {
    return watchlist.some((movie) => movie.imdbID === id);
  };

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        addMovie,
        removeMovie,
        isInWatchlist,
      }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};

export default WatchlistProvider;
