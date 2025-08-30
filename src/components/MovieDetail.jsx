import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`
  }
};

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");
  const [trailerKey, setTrailerKey] = useState(null);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/movie/${id}`, API_OPTIONS);
        if (!res.ok) throw new Error("Movie not found");
        const data = await res.json();
        setMovie(data);

        const videosRes = await fetch(`${API_BASE_URL}/movie/${id}/videos`, API_OPTIONS);
        const videosData = await videosRes.json();

        const trailer = videosData.results.find(
        (vid) =>
        vid.type === "Trailer" &&
        vid.site === "YouTube"
        );

        setTrailerKey(trailer?.key || null);


      } catch (err) {
        setError(err.message);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (error) return <p className="text-red-500">{error}</p>;
  if (!movie) return <p className="text-white">Loading...</p>;

  return (
    <div className="text-white space-y-6">

        <button
        onClick={() => navigate("/")}
        className="bg-[#AB8BFF] text-white px-4 py-2 rounded-md hover:bg-[#D6C7FF] transition-colors duration-300 cursor-pointer"
      >
        ← Back
      </button>




    <div className="flex flex-col lg:flex-row gap-10 items-start">
  <img
    src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
    alt={movie.title}
    className="w-full sm:w-64 rounded-xl shadow-lg"
  />

  <div className="flex-1 space-y-4">
    <h1 className="text-4xl font-bold">{movie.title}</h1>

    <p><strong>Overview:</strong> {movie.overview}</p>
    <div>
      <strong>Genres:</strong>
      <div className="flex flex-wrap gap-2 mt-1">
        {movie.genres.map(g => (
          <span key={g.id} className="bg-light-100/10 px-3 py-1 rounded-full text-sm text-light-200">
            {g.name}
          </span>
        ))}
      </div>
    </div>
    <p><strong>Release Date:</strong> {movie.release_date}</p>
    <p><strong>Runtime:</strong> {movie.runtime} minutes</p>
    <div className="inline-block bg-[#AB8BFF] text-white font-bold px-3 py-1 rounded-full text-sm">
      ⭐ {movie.vote_average.toFixed(1)} / 10
    </div>
    <p><strong>Language:</strong> {movie.original_language.toUpperCase()}</p>
    {trailerKey && (
      <div>
        <h2 className="text-2xl font-bold text-white mt-6 mb-2">Watch Trailer</h2>
        <div className="aspect-video w-full max-w-2xl">
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}`}
            title="YouTube Trailer"
            className="w-full h-full rounded-lg"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    )}
  </div>
</div>
</div>

  );
};

export default MovieDetail;