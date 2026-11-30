import { Link } from 'react-router-dom';
import { useArcHan } from '../context/ArcHanContext';

export default function HeroCover({ featuredList, activeIndex, onSelectFeatured }) {
  const { toggleWatchlist, isInWatchlist } = useArcHan();

  if (!featuredList || featuredList.length === 0) return null;

  const movie = featuredList[activeIndex] || featuredList[0];
  const saved = isInWatchlist(movie.id);
  const cleanSummary = movie.summary
    ? movie.summary.replace(/<[^>]+>/g, '').slice(0, 165) + '...'
    : 'Kurasi film dan serial pilihan di arsip ArcHan.';

  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#362822] bg-[#0D0D0D] px-6 py-10 md:px-12 md:py-14">
      {/* Glow aksen Deep Burgundy di sisi kanan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-[#710912]/45 blur-3xl md:h-[520px] md:w-[520px]"
      />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
        {/* Kolom kiri: informasi & CTA */}
        <div className="space-y-5 lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#C28D39]">
            ArcHan Spotlight
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight text-[#EFE5D2] sm:text-5xl">
            {movie.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-sm text-[#EFE5D2]/80">
            <span className="rounded-md bg-[#362822] px-2.5 py-1 font-semibold text-[#C28D39]">
              ★ {movie.rating?.average ?? 'N/A'}
            </span>
            <span>{movie.genres?.slice(0, 2).join(' • ') || 'Drama'}</span>
            <span>•</span>
            <span>{movie.premiered?.slice(0, 4) || '2024'}</span>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-[#EFE5D2]/75 md:text-base">
            {cleanSummary}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={`/film/${movie.id}`}
              className="rounded-xl bg-[#710912] px-6 py-3 text-sm font-semibold text-[#EFE5D2] transition hover:bg-[#8c0d18]"
            >
              Lihat Detail
            </Link>

            <button
              type="button"
              onClick={() => toggleWatchlist(movie)}
              className="rounded-xl border border-[#C28D39]/50 bg-[#362822]/80 px-4 py-3 text-sm font-semibold text-[#EFE5D2] transition hover:border-[#C28D39]"
            >
              {saved ? '✓ Di Watchlist' : '+ Watchlist'}
            </button>
          </div>

          {/* Indikator slide */}
          <div className="flex items-center gap-2 pt-3">
            {featuredList.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Pilih ${item.name}`}
                onClick={() => onSelectFeatured(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === activeIndex
                    ? 'w-7 bg-[#710912]'
                    : 'w-2 bg-[#362822] hover:bg-[#C28D39]/60'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Kolom kanan: cover poster + switcher mini */}
        <div className="flex items-center justify-center gap-4 lg:col-span-6 lg:justify-end">
          <div className="relative w-64 overflow-hidden rounded-2xl border border-[#C28D39]/30 bg-[#362822] shadow-2xl sm:w-72">
            {movie.image?.original || movie.image?.medium ? (
              <img
                src={movie.image.original || movie.image.medium}
                alt={movie.name}
                className="aspect-[2/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[2/3] items-center justify-center text-sm text-[#EFE5D2]/60">
                No Cover Image
              </div>
            )}
          </div>

          <div className="hidden flex-col gap-3 sm:flex">
            {featuredList.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectFeatured(idx)}
                className={`h-16 w-12 overflow-hidden rounded-lg border transition ${
                  idx === activeIndex
                    ? 'scale-105 border-[#C28D39]'
                    : 'border-[#362822] opacity-60 hover:opacity-100'
                }`}
              >
                {item.image?.medium && (
                  <img
                    src={item.image.medium}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}