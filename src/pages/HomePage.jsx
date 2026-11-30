import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';
import { useArcHan } from '../context/ArcHanContext';
import HeroCover from '../components/HeroCover';
import MovieCard from '../components/MovieCard';
import StatusView from '../components/StatusView';

export default function HomePage() {
  const { movies, loading, error, refetch } = useMovies();
  const { watchlist } = useArcHan();
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredList = useMemo(() => {
    return [...movies]
      .filter((m) => m.image?.original && m.rating?.average)
      .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
      .slice(0, 4);
  }, [movies]);

  const topPicks = useMemo(() => {
    return [...movies]
      .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
      .slice(0, 10);
  }, [movies]);

  return (
    <div className="space-y-12">
      {loading && <StatusView type="loading" />}
      {error && <StatusView type="error" message={error} onRetry={refetch} />}

      {!loading && !error && (
        <>
          <HeroCover
            featuredList={featuredList}
            activeIndex={activeIndex}
            onSelectFeatured={setActiveIndex}
          />

          <section className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C28D39]">
                  Curated Picks
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#EFE5D2]">
                  Rekomendasi Rating Tertinggi
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <span className="rounded-lg border border-[#362822] bg-[#362822]/40 px-3 py-1.5 text-xs text-[#EFE5D2]/80">
                  Watchlist Aktif: <strong className="text-[#C28D39]">{watchlist.length}</strong>
                </span>
                <Link
                  to="/katalog"
                  className="rounded-xl bg-[#710912] px-4 py-2 text-xs font-semibold text-[#EFE5D2] transition hover:bg-[#8c0d18]"
                >
                  Jelajahi Semua →
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {topPicks.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}