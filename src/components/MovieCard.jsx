import { Link } from 'react-router-dom';
import { useArcHan } from '../context/ArcHanContext';

export default function MovieCard({ movie }) {
  const { toggleWatchlist, isInWatchlist } = useArcHan();
  const saved = isInWatchlist(movie.id);

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#362822] bg-[#362822]/45 transition hover:border-[#C28D39]/70">
      <div>
        <Link to={`/film/${movie.id}`} className="relative block overflow-hidden bg-[#0D0D0D]">
          {movie.image?.medium ? (
            <img
              src={movie.image.medium}
              alt={movie.name}
              loading="lazy"
              className="aspect-[2/3] w-full object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center text-xs text-[#EFE5D2]/50">
              Tanpa Poster
            </div>
          )}

          <span className="absolute left-2.5 top-2.5 rounded-md bg-[#0D0D0D]/85 px-2 py-0.5 text-xs font-semibold text-[#C28D39]">
            ★ {movie.rating?.average ?? 'N/A'}
          </span>
        </Link>

        <div className="p-3.5">
          <Link
            to={`/film/${movie.id}`}
            className="line-clamp-1 text-sm font-bold text-[#EFE5D2] transition group-hover:text-[#C28D39]"
          >
            {movie.name}
          </Link>
          <p className="mt-1 text-xs text-[#EFE5D2]/65">
            {movie.premiered?.slice(0, 4) || '—'} • {movie.genres?.[0] || 'General'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 border-t border-[#362822] px-3.5 py-2.5">
        <Link
          to={`/film/${movie.id}`}
          className="flex-1 rounded-lg bg-[#710912] px-2.5 py-1.5 text-center text-xs font-semibold text-[#EFE5D2] transition hover:bg-[#8d0c17]"
        >
          Detail
        </Link>
        <button
          type="button"
          onClick={() => toggleWatchlist(movie)}
          className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
            saved
              ? 'border-[#C28D39] bg-[#C28D39]/20 text-[#C28D39]'
              : 'border-[#362822] bg-[#0D0D0D] text-[#EFE5D2]/80 hover:border-[#C28D39]/50'
          }`}
        >
          {saved ? 'Saved' : '+ List'}
        </button>
      </div>
    </article>
  );
}