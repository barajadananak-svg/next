

import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import QuotePage from './pages/QuotePage';
import AboutPage from './pages/AboutPage';
import GalleryPage from './pages/GalleryPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import ServiceDetail from './pages/ServiceDetail';
import ServicesPage from './pages/ServicesPage';
import VolumeCalculator from './pages/VolumeCalculator';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import AreaDetail from './pages/AreaDetail';
import BlogDetail from './pages/BlogDetail';
import BlogPage from './pages/BlogPage';

// Wrapper to handle layout logic (don't show header/footer on admin)
const AppContent: React.FC = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hakkimizda" element={<AboutPage />} />
        <Route path="/galeri" element={<GalleryPage />} />
        <Route path="/sss" element={<FaqPage />} />
        <Route path="/iletisim" element={<ContactPage />} />
        <Route path="/teklif-al" element={<QuotePage />} />
        <Route path="/hacim-hesaplama" element={<VolumeCalculator />} />
        {/* Hizmetler Ana Sayfası */}
        <Route path="/hizmetler" element={<ServicesPage />} /> 
        {/* Hizmet Detay Sayfası */}
        <Route path="/hizmetler/:slug" element={<ServiceDetail />} />
        <Route path="/bolgeler/:slug" element={<AreaDetail />} />
        {/* Blog Ana Sayfası */}
        <Route path="/blog" element={<BlogPage />} />
        {/* Blog Detay Sayfası */}
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
};

export default App;
