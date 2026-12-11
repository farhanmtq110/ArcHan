import { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchShowById } from '../services/MovieService';
import { useArcHan } from '../context/ArcHanContext';
import StatusView from '../components/StatusView';

export default function MovieDetailPage() {
  const { id } = useParams();
  const { toggleWatchlist, isInWatchlist } = useArcHan();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDetail = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchShowById(id);
      setMovie(data);
    } catch (err) {
      setError(err.message || 'Gagal memuat detail film.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  if (loading) return <StatusView type="loading" />;
  if (error) return <StatusView type="error" message={error} onRetry={loadDetail} />;
  if (!movie) return <StatusView type="empty" message="Film tidak ditemukan." />;

  const saved = isInWatchlist(movie.id);
  const cleanSummary = movie.summary
    ? movie.summary.replace(/<[^>]+>/g, '')
    : 'Belum ada sinopsis untuk judul ini.';

  return (
    <div className="space-y-6">
      <Link
        to="/katalog"
        className="inline-block text-xs font-semibold text-[#C28D39] hover:underline"
      >
        ← Kembali ke Katalog
      </Link>

      <div className="relative overflow-hidden rounded-3xl border border-[#362822] bg-[#362822]/30 p-6 md:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#710912]/35 blur-3xl"
        />

        <div className="relative z-10 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-[#C28D39]/30 bg-[#0D0D0D]">
              {movie.image?.original || movie.image?.medium ? (
                <img
                  src={movie.image.original || movie.image.medium}
                  alt={movie.name}
                  className="aspect-[2/3] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center text-xs text-[#EFE5D2]/50">
                  Tanpa Poster
                </div>
              )}
            </div>
          </div>

          <div className="space-y-5 md:col-span-8 lg:col-span-9">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-md bg-[#0D0D0D] px-2.5 py-1 font-bold text-[#C28D39]">
                ★ {movie.rating?.average ?? 'N/A'}
              </span>
              <span className="rounded-md bg-[#710912]/60 px-2.5 py-1 font-semibold text-[#EFE5D2]">
                {movie.status || 'Released'}
              </span>
              <span className="text-[#EFE5D2]/70">{movie.language}</span>
            </div>

            <h1 className="text-3xl font-extrabold text-[#EFE5D2] sm:text-4xl">
              {movie.name}
            </h1>

            <div className="flex flex-wrap gap-2">
              {movie.genres?.map((g) => (
                <span
                  key={g}
                  className="rounded-full border border-[#362822] bg-[#0D0D0D] px-3 py-1 text-xs text-[#EFE5D2]/85"
                >
                  {g}
                </span>
              ))}
            </div>

            <p className="text-sm leading-relaxed text-[#EFE5D2]/80 md:text-base">
              {cleanSummary}
            </p>

            <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#362822] bg-[#0D0D0D]/80 p-4 text-xs sm:grid-cols-3">
              <div>
                <p className="text-[#EFE5D2]/50">Tanggal Rilis</p>
                <p className="mt-1 font-semibold text-[#EFE5D2]">{movie.premiered || '—'}</p>
              </div>
              <div>
                <p className="text-[#EFE5D2]/50">Durasi Rata-rata</p>
                <p className="mt-1 font-semibold text-[#EFE5D2]">
                  {movie.runtime ? `${movie.runtime} menit` : '—'}
                </p>
              </div>
              <div>
                <p className="text-[#EFE5D2]/50">Jaringan / Channel</p>
                <p className="mt-1 font-semibold text-[#EFE5D2]">
                  {movie.network?.name || movie.webChannel?.name || '—'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => toggleWatchlist(movie)}
                className="rounded-xl bg-[#710912] px-6 py-3 text-sm font-semibold text-[#EFE5D2] transition hover:bg-[#8c0d18]"
              >
                {saved ? '✓ Tersimpan di Watchlist' : '+ Tambah ke Watchlist'}
              </button>

              <Link
                to="/ulasan"
                className="rounded-xl border border-[#C28D39]/50 bg-[#0D0D0D] px-5 py-3 text-sm font-semibold text-[#EFE5D2] transition hover:border-[#C28D39]"
              >
                Tulis Catatan Tontonan
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}