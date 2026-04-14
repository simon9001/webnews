import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import BreakingTicker from './components/layout/BreakingTicker';

// Lazy load pages for performance
const HomePage = lazy(() => import('./pages/HomePage'));
const CategoryPage = lazy(() => import('./pages/CategoryPage'));
const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const SearchPage = lazy(() => import('./pages/SearchPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));

// A wrapper to handle hiding the header/footer on the Admin route if desired
// Here we'll just keep the header for consistency, or hide it. 
// Standard publications usually separate backend entirely, but in a SPA we can check route.
const Layout = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdmin && <BreakingTicker />}
      {!isAdmin && <Header />}
      
      <main className={!isAdmin ? "" : ""} style={{ minHeight: '80vh' }}>
        {children}
      </main>

      {!isAdmin && <Footer />}
    </>
  );
};

// Loading fallback for Suspense
const Loading = () => (
  <div style={{ height: '60vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', color: 'var(--brand)' }}>Loading...</div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/article/:id" element={<ArticlePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/admin/*" element={<AdminPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
