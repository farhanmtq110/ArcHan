import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';
import FilterBar from '../components/FilterBar';
import MovieCard from '../components/MovieCard';
import Pagination from '../components/Pagination';
import StatusView from '../components/StatusView';

const ITEMS_PER_PAGE = 10;

export default function CatalogPage() {
  const { movies, loading, error, refetch } = useMovies();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('q') || '';
  const genre = searchParams.get('genre') || 'all';
  const sort = searchParams.get('sort') || 'rating-desc';
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const handleParamChange = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    if (key !== 'page') {
      next.set('page', '1');
    }
    setSearchParams(next);
  };

  const handlePageChange = (newPage) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(newPage));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allGenres = useMemo(() => {
    const set = new Set();
    movies.forEach((m) => m.genres?.forEach((g) => set.add(g)));
    return Array.from(set).sort();
  }, [movies]);

  const processedMovies = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    const filtered = movies.filter((movie) => {
      const matchSearch = movie.name.toLowerCase().includes(keyword);
      const matchGenre = genre === 'all' || movie.genres?.includes(genre);
      return matchSearch && matchGenre;
    });

    return filtered.sort((a, b) => {
      if (sort === 'title-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sort === 'newest') {
        return (b.premiered || '').localeCompare(a.premiered || '');
      }
      return (b.rating?.average || 0) - (a.rating?.average || 0);
    });
  }, [movies, search, genre, sort]);

  const totalPages = Math.ceil(processedMovies.length / ITEMS_PER_PAGE);
  const safePage = Math.min(currentPage, Math.max(1, totalPages));
  const paginatedMovies = processedMovies.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C28D39]">
          Archive Directory
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#EFE5D2]">Katalog Film &amp; Serial</h1>
      </div>

      <FilterBar
        search={search}
        genre={genre}
        sort={sort}
        genres={allGenres}
        onChangeParam={handleParamChange}
      />

      {loading && <StatusView type="loading" />}
      {error && <StatusView type="error" message={error} onRetry={refetch} />}

      {!loading && !error && paginatedMovies.length === 0 && (
        <StatusView
          type="empty"
          message={`Tidak ada judul yang cocok dengan pencarian "${search}" atau filter yang dipilih.`}
        />
      )}

      {!loading && !error && paginatedMovies.length > 0 && (
        <>
          <p className="text-xs text-[#EFE5D2]/60">
            Menampilkan {paginatedMovies.length} dari {processedMovies.length} judul
          </p>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {paginatedMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>

          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}