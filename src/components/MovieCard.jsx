import { Link } from 'react-router-dom';
import { useArcHan } from '../context/ArcHanContext';

export default function MovieCard({ movie }) {
  const { toggleWatchlist, isInWatchlist } = useArcHan();
  const saved = isInWatchlist(movie.id);

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden rounded-2xl bg-[#362822]/40">
        <Link to={`/film/${movie.id}`} className="block">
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
        </Link>

        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-md bg-[#0D0D0D]/80 px-2 py-0.5 text-[11px] font-semibold text-[#C28D39] backdrop-blur-xs">
          ★ {movie.rating?.average ?? 'N/A'}
        </span>

        <button
          type="button"
          onClick={() => toggleWatchlist(movie)}
          aria-label={saved ? `Hapus ${movie.name} dari watchlist` : `Simpan ${movie.name} ke watchlist`}
          className={`absolute right-2.5 top-2.5 rounded-md px-2 py-0.5 text-[11px] font-semibold backdrop-blur-xs transition ${
            saved
              ? 'bg-[#710912] text-[#EFE5D2] opacity-100'
              : 'bg-[#0D0D0D]/80 text-[#EFE5D2]/85 opacity-0 group-hover:opacity-100 focus:opacity-100'
          }`}
        >
          {saved ? '✓ List' : '+ List'}
        </button>
      </div>

      <Link to={`/film/${movie.id}`} className="mt-2.5 block">
        <h3 className="line-clamp-1 text-sm font-semibold text-[#EFE5D2] transition group-hover:text-[#C28D39]">
          {movie.name}
        </h3>
        <p className="mt-0.5 text-xs text-[#EFE5D2]/55">
          {movie.premiered?.slice(0, 4) || '—'} • {movie.genres?.[0] || 'Film'}
        </p>
      </Link>
    </article>
  );
}