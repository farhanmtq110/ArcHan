import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useArcHan } from '../context/ArcHanContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { watchlist } = useArcHan();

  const linkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? 'border border-[#C28D39]/50 bg-[#710912]/40 text-[#C28D39]'
        : 'text-[#EFE5D2]/75 hover:bg-[#362822]/50 hover:text-[#EFE5D2]'
    }`;

  return (
    <>
      {/* Top Bar Mobile */}
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#362822] bg-[#0D0D0D]/95 px-4 py-3.5 backdrop-blur lg:hidden">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-[#EFE5D2]">
          Arc<span className="text-[#C28D39]">Han</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <Link
            to="/katalog?sort=rating-desc"
            className="rounded-lg border border-[#362822] bg-[#362822]/60 px-3 py-1.5 text-xs font-semibold text-[#EFE5D2]"
          >
            List: <span className="text-[#C28D39]">{watchlist.length}</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-[#362822] bg-[#362822]/60 px-3 py-1.5 text-xs font-semibold text-[#EFE5D2]"
          >
            {isOpen ? 'Tutup' : 'Menu'}
          </button>
        </div>
      </header>

      {/* Dropdown Menu Mobile */}
      {isOpen && (
        <nav className="space-y-1.5 border-b border-[#362822] bg-[#0D0D0D] px-4 py-3 lg:hidden">
          <NavLink to="/" end onClick={() => setIsOpen(false)} className={linkClass}>
            <span>Beranda</span>
          </NavLink>
          <NavLink to="/katalog" onClick={() => setIsOpen(false)} className={linkClass}>
            <span>Katalog</span>
          </NavLink>
          <NavLink to="/ulasan" onClick={() => setIsOpen(false)} className={linkClass}>
            <span>Ulasan Lokal</span>
          </NavLink>
        </nav>
      )}

      {/* Sidebar Kiri Memanjang ke Bawah (Desktop) */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:justify-between lg:border-r lg:border-[#362822] lg:bg-[#0D0D0D] lg:px-5 lg:py-8">
        <div className="space-y-8">
          <div className="px-2">
            <Link to="/" className="inline-block text-2xl font-extrabold tracking-tight text-[#EFE5D2]">
              Arc<span className="text-[#C28D39]">Han</span>
            </Link>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-[#EFE5D2]/45">
              Film &amp; Series Archive
            </p>
          </div>

          <nav className="flex flex-col space-y-2">
            <NavLink to="/" end className={linkClass}>
              <span>Beranda</span>
              <span className="text-xs opacity-60">01</span>
            </NavLink>

            <NavLink to="/katalog" className={linkClass}>
              <span>Katalog</span>
              <span className="text-xs opacity-60">02</span>
            </NavLink>

            <NavLink to="/ulasan" className={linkClass}>
              <span>Ulasan Lokal</span>
              <span className="text-xs opacity-60">03</span>
            </NavLink>
          </nav>
        </div>

        <div className="rounded-2xl border border-[#362822] bg-[#362822]/35 p-4">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#C28D39]">
            Watchlist Aktif
          </p>
          <p className="mt-1 text-2xl font-bold text-[#EFE5D2]">
            {watchlist.length}{' '}
            <span className="text-xs font-normal text-[#EFE5D2]/65">judul tersimpan</span>
          </p>
          <Link
            to="/katalog?sort=rating-desc"
            className="mt-3 block rounded-xl bg-[#710912] px-3 py-2 text-center text-xs font-semibold text-[#EFE5D2] transition hover:bg-[#8c0d18]"
          >
            Lihat Katalog Rating
          </Link>
        </div>
      </aside>
    </>
  );
}