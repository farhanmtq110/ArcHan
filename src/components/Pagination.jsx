export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="rounded-lg border border-[#362822] bg-[#362822]/50 px-3.5 py-2 text-xs font-semibold text-[#EFE5D2] disabled:opacity-40 hover:border-[#C28D39]"
      >
        Prev
      </button>

      {pages.slice(0, 10).map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => onPageChange(num)}
          className={`h-9 w-9 rounded-lg text-xs font-bold transition ${
            num === currentPage
              ? 'bg-[#710912] text-[#EFE5D2]'
              : 'border border-[#362822] bg-[#0D0D0D] text-[#EFE5D2]/75 hover:border-[#C28D39]/60'
          }`}
        >
          {num}
        </button>
      ))}

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="rounded-lg border border-[#362822] bg-[#362822]/50 px-3.5 py-2 text-xs font-semibold text-[#EFE5D2] disabled:opacity-40 hover:border-[#C28D39]"
      >
        Next
      </button>
    </div>
  );
}