export default function FilterBar({ search, genre, sort, genres = [], onChangeParam }) {
  return (
    <div className="grid gap-3 rounded-2xl border border-[#362822] bg-[#362822]/40 p-4 md:grid-cols-12">
      <div className="md:col-span-5">
        <label htmlFor="search-input" className="sr-only">
          Cari judul film
        </label>
        <input
          id="search-input"
          type="text"
          value={search}
          onChange={(e) => onChangeParam('q', e.target.value)}
          placeholder="Cari judul film atau serial..."
          className="w-full rounded-xl border border-[#362822] bg-[#0D0D0D] px-4 py-2.5 text-sm text-[#EFE5D2] placeholder-[#EFE5D2]/40 outline-none focus:border-[#C28D39]"
        />
      </div>

      <div className="md:col-span-4">
        <label htmlFor="genre-select" className="sr-only">
          Filter genre
        </label>
        <select
          id="genre-select"
          value={genre}
          onChange={(e) => onChangeParam('genre', e.target.value)}
          className="w-full rounded-xl border border-[#362822] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#EFE5D2] outline-none focus:border-[#C28D39]"
        >
          <option value="all">Semua Genre</option>
          {genres.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="md:col-span-3">
        <label htmlFor="sort-select" className="sr-only">
          Urutkan data
        </label>
        <select
          id="sort-select"
          value={sort}
          onChange={(e) => onChangeParam('sort', e.target.value)}
          className="w-full rounded-xl border border-[#362822] bg-[#0D0D0D] px-3.5 py-2.5 text-sm text-[#EFE5D2] outline-none focus:border-[#C28D39]"
        >
          <option value="rating-desc">Rating Tertinggi</option>
          <option value="title-asc">Judul (A - Z)</option>
          <option value="newest">Rilis Terbaru</option>
        </select>
      </div>
    </div>
  );
}