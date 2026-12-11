import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useArcHan } from '../context/ArcHanContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { watchlist } = useArcHan();

  const navClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? 'text-[#C28D39]' : 'text-[#EFE5D2]/75 hover:text-[#EFE5D2]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#362822] bg-[#0D0D0D]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#710912] text-sm font-extrabold tracking-tight text-[#EFE5D2]">
            AH
          </span>
          <span className="text-xl font-bold tracking-tight text-[#EFE5D2]">
            Arc<span className="text-[#C28D39]">Han</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink to="/" end className={navClass}>
            Beranda
          </NavLink>
          <NavLink to="/katalog" className={navClass}>
            Katalog
          </NavLink>
          <NavLink to="/ulasan" className={navClass}>
            Ulasan Lokal
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/katalog?sort=rating-desc"
            className="rounded-xl border border-[#362822] bg-[#362822]/60 px-3.5 py-2 text-xs font-semibold text-[#EFE5D2] transition hover:border-[#C28D39]"
          >
            Watchlist: <span className="text-[#C28D39]">{watchlist.length}</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="rounded-lg border border-[#362822] bg-[#362822]/60 px-3 py-2 text-xs font-semibold text-[#EFE5D2] md:hidden"
        >
          {isOpen ? 'Tutup' : 'Menu'}
        </button>
      </div>

      {isOpen && (
        <div className="space-y-2 border-t border-[#362822] bg-[#0D0D0D] px-4 py-4 md:hidden">
          <NavLink
            to="/"
            end
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-[#EFE5D2] hover:bg-[#362822]"
          >
            Beranda
          </NavLink>
          <NavLink
            to="/katalog"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-[#EFE5D2] hover:bg-[#362822]"
          >
            Katalog
          </NavLink>
          <NavLink
            to="/ulasan"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-[#EFE5D2] hover:bg-[#362822]"
          >
            Ulasan Lokal
          </NavLink>
          <div className="pt-2 text-xs text-[#C28D39]">
            Watchlist tersimpan: {watchlist.length} judul
          </div>
        </div>
      )}
    </header>
  );
}