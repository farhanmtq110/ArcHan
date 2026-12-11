import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ArcHanProvider } from './context/ArcHanContext';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import MovieDetailPage from './pages/MovieDetailPage';
import ReviewFormPage from './pages/ReviewFormPage';

export default function App() {
  return (
    <ArcHanProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="katalog" element={<CatalogPage />} />
            <Route path="film/:id" element={<MovieDetailPage />} />
            <Route path="ulasan" element={<ReviewFormPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ArcHanProvider>
  );
}