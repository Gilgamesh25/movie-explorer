import { useEffect, useState, useContext } from "react";
import { getMovieDetail } from "../api/omdb";
import { WatchlistContext } from "../context/WatchlistContext";

const MovieModal = ({ movieId, onClose }) => {

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const {
    addMovie,
    removeMovie,
    isInWatchlist,
  } = useContext(WatchlistContext);

  useEffect(() => {
    fetchMovieDetail();
  }, []);

  const fetchMovieDetail = async () => {
    try {
      const data = await getMovieDetail(movieId);
      setMovie(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  const saved = isInWatchlist(movie.imdbID);

  return (
    <div>
      {/* isi modal */}

      <button
        onClick={() =>
          saved
            ? removeMovie(movie.imdbID)
            : addMovie(movie)
        }
      >
        {saved
          ? "Remove Watchlist"
          : "Add Watchlist"}
      </button>

    </div>
  );
};

export default MovieModal;