import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useArcHan } from '../context/ArcHanContext';

export default function Navbar({ isCollapsed, onToggleCollapse }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { watchlist } = useArcHan();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
      isActive
        ? 'bg-[#710912]/45 text-[#C28D39]'
        : 'text-[#EFE5D2]/70 hover:bg-[#362822]/35 hover:text-[#EFE5D2]'
    }`;

  return (
    <>
      {/* Top Bar Mobile */}
      <header className="sticky top-0 z-40 flex items-center justify-between bg-[#0D0D0D]/95 px-4 py-3.5 backdrop-blur lg:hidden">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-[#EFE5D2]">
          Arc<span className="text-[#C28D39]">Han</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/katalog?sort=rating-desc"
            className="rounded-lg bg-[#362822]/55 px-3 py-1.5 text-xs font-semibold text-[#EFE5D2]"
          >
            List: <span className="text-[#C28D39]">{watchlist.length}</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Buka atau tutup menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#362822]/55 text-[#EFE5D2]"
          >
            {mobileOpen ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Dropdown Menu Mobile */}
      {mobileOpen && (
        <nav className="space-y-1 bg-[#0D0D0D] px-4 py-3 lg:hidden">
          <NavLink to="/" end onClick={() => setMobileOpen(false)} className={linkClass}>
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
            </svg>
            <span>Beranda</span>
          </NavLink>

          <NavLink to="/katalog" onClick={() => setMobileOpen(false)} className={linkClass}>
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M7 4v16M17 4v16M3 12h4M17 12h4" />
            </svg>
            <span>Katalog</span>
          </NavLink>

          <NavLink to="/ulasan" onClick={() => setMobileOpen(false)} className={linkClass}>
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <span>Ulasan Lokal</span>
          </NavLink>
        </nav>
      )}

      {/* Mode Tertutup (Desktop): ArcHan naik ke atas, konten di bawahnya melebar penuh */}
      {isCollapsed ? (
        <header className="hidden lg:sticky lg:top-0 lg:z-30 lg:flex lg:w-full lg:items-center lg:justify-between lg:bg-[#0D0D0D]/95 lg:px-8 lg:py-5 lg:backdrop-blur">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-2xl font-extrabold tracking-tight text-[#EFE5D2]">
              Arc<span className="text-[#C28D39]">Han</span>
            </Link>

            <button
              type="button"
              onClick={onToggleCollapse}
              title="Buka sidebar"
              aria-label="Buka sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#362822]/45 text-[#EFE5D2]/80 transition hover:bg-[#362822] hover:text-[#C28D39]"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          <Link
            to="/katalog?sort=rating-desc"
            className="rounded-xl bg-[#362822]/35 px-3.5 py-2 text-xs font-semibold text-[#EFE5D2]/85 transition hover:text-[#C28D39]"
          >
            Watchlist: <span className="text-[#C28D39]">{watchlist.length}</span>
          </Link>
        </header>
      ) : (
        /* Mode Terbuka (Desktop): Sidebar di kiri memanjang ke bawah */
        <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-64 lg:flex-col lg:justify-between lg:bg-[#0D0D0D] lg:px-5 lg:py-8">
          <div className="space-y-8">
            <div className="flex items-center justify-between px-1">
              <div>
                <Link to="/" className="inline-block text-2xl font-extrabold tracking-tight text-[#EFE5D2]">
                  Arc<span className="text-[#C28D39]">Han</span>
                </Link>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#EFE5D2]/45">
                  Film &amp; Series Archive
                </p>
              </div>

              <button
                type="button"
                onClick={onToggleCollapse}
                title="Tutup sidebar"
                aria-label="Tutup sidebar"
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#362822]/45 text-[#EFE5D2]/80 transition hover:bg-[#362822] hover:text-[#C28D39]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col space-y-2">
              <NavLink to="/" end className={linkClass}>
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z" />
                </svg>
                <span>Beranda</span>
              </NavLink>

              <NavLink to="/katalog" className={linkClass}>
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M7 4v16M17 4v16M3 12h4M17 12h4" />
                </svg>
                <span>Katalog</span>
              </NavLink>

              <NavLink to="/ulasan" className={linkClass}>
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                <span>Ulasan Lokal</span>
              </NavLink>
            </nav>
          </div>

          <div className="rounded-2xl bg-[#362822]/30 p-4">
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
      )}
    </>
  );
}