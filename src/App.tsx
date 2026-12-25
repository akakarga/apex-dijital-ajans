import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SelectionProvider } from './context/SelectionContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { CatalogPage } from './pages/CatalogPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AffiliatesPage, PortfolioPage, ProjectsPage, SponsorsPage } from './pages/ShowcasePages';

export function AppRoutes() {
  return (
    <SelectionProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/cozumler/:slug" element={<SolutionDetailPage />} />
          <Route path="/katalog" element={<CatalogPage />} />
          <Route path="/portfoy" element={<PortfolioPage />} />
          <Route path="/projeler" element={<ProjectsPage />} />
          <Route path="/istirakler" element={<AffiliatesPage />} />
          <Route path="/sponsorlar" element={<SponsorsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/hakkimizda" element={<AboutPage />} />
          <Route path="/bilgi-al" element={<ContactPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="/gizlilik" element={<PrivacyPage />} />
          <Route path="/paketler" element={<Navigate to="/katalog" replace />} />
          <Route path="/hizmetler" element={<Navigate to="/katalog" replace />} />
          <Route path="/sistemler" element={<Navigate to="/cozumler/isletme-sistemleri" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </SelectionProvider>
  );
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
