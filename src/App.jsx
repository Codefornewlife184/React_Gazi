import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import SeoStructuredData from './components/SeoStructuredData';
import { ScrollToTop, RevealSetup } from './hooks/useReveal';
import { QuoteProvider } from './context/QuoteContext';
import { LanguageProvider } from './context/LanguageContext';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import References from './pages/References';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <LanguageProvider>
      <QuoteProvider>
        <SeoStructuredData />
        <ScrollToTop />
        <RevealSetup />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hakkimizda" element={<About />} />
            <Route path="/hizmetlerimiz" element={<Services />} />
            <Route path="/hizmetlerimiz/:slug" element={<ServiceDetail />} />
            <Route path="/referanslar" element={<References />} />
            <Route path="/galeri" element={<Gallery />} />
            <Route path="/iletisim" element={<Contact />} />
            <Route path="/cerez-politikasi" element={<Legal pageKey="cerez" />} />
            <Route path="/gizlilik-politikasi" element={<Legal pageKey="gizlilik" />} />
            <Route path="/kullanim-kosullari" element={<Legal pageKey="kullanim" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
      </QuoteProvider>
    </LanguageProvider>
  );
}
