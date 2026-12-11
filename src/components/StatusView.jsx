export default function StatusView({ type = 'loading', message = '', onRetry }) {
  if (type === 'loading') {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {Array.from({ length: 10 }).map((_, idx) => (
          <div
            key={idx}
            className="animate-pulse rounded-2xl border border-[#362822] bg-[#362822]/40 p-3"
          >
            <div className="aspect-[2/3] w-full rounded-xl bg-[#362822]" />
            <div className="mt-3 h-4 w-3/4 rounded bg-[#362822]" />
            <div className="mt-2 h-3 w-1/2 rounded bg-[#362822]" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'error') {
    return (
      <div className="rounded-2xl border border-[#710912] bg-[#362822]/50 p-8 text-center">
        <p className="text-base font-semibold text-[#EFE5D2]">
          Terjadi Kendala Saat Memuat Data
        </p>
        <p className="mt-1 text-sm text-[#EFE5D2]/70">
          {message || 'Tidak dapat terhubung ke layanan API.'}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 rounded-xl bg-[#710912] px-5 py-2.5 text-sm font-semibold text-[#EFE5D2] transition hover:bg-[#8f0d18]"
          >
            Coba Lagi
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#362822] bg-[#362822]/35 p-10 text-center">
      <p className="text-base font-semibold text-[#C28D39]">Data Tidak Ditemukan</p>
      <p className="mt-1 text-sm text-[#EFE5D2]/70">
        {message || 'Coba ubah kata kunci pencarian, genre, atau urutan yang dipilih.'}
      </p>
    </div>
  );
}