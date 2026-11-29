import type { Movie } from "@/shared/data/catalog";
import { imdbUrl } from "@/shared/data/catalog";

export function MovieGrid({ movies }: { movies: Movie[] }) {
  if (!movies.length) return null;
  return (
    <div className="acid-grid acid-grid-movies">
      {movies.map((movie, i) => (
        <a
          key={movie.imdbId}
          className="acid-card acid-card-movie"
          href={imdbUrl(movie.imdbId)}
          target="_blank"
          rel="noreferrer"
          style={{ ["--card-i" as string]: Math.min(i, 28) }}
        >
          <img src={movie.poster} alt={movie.title} loading="lazy" />
          <div className="meta">{movie.rating.toFixed(1)}</div>
          <h3>
            {movie.title} ({movie.year})
          </h3>
        </a>
      ))}
    </div>
  );
}
