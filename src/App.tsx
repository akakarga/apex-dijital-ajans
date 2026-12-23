import { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SelectionProvider } from './context/SelectionContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const SolutionDetailPage = lazy(() =>
  import('./pages/SolutionDetailPage').then((m) => ({ default: m.SolutionDetailPage }))
);
const CatalogPage = lazy(() =>
  import('./pages/CatalogPage').then((m) => ({ default: m.CatalogPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

export function App() {
  return (
    <SelectionProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/cozumler/:slug" element={<SolutionDetailPage />} />
            <Route path="/katalog" element={<CatalogPage />} />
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
      </BrowserRouter>
    </SelectionProvider>
  );
}

export default App;
