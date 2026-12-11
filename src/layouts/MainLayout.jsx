import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#0D0D0D] text-[#EFE5D2]">
      <Navbar />

      <div className="lg:pl-64">
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>

        <footer className="border-t border-[#362822] px-4 py-6 text-center text-xs text-[#EFE5D2]/55">
          ArcHan Catalog • Built with React &amp; React Router
        </footer>
      </div>
    </div>
  );
}