import React, { useState, useEffect, Suspense, lazy } from 'react';
import { PageType } from './types';
import { applyRouteSeo, normalizePathname, pageToPath, pathToPage } from './routes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HomeMinimalSection } from './components/HomeMinimalSection';

// Route-level code splitting: non-home pages load only when visited
const ProductShowcase = lazy(() =>
  import('./components/ProductShowcase').then((m) => ({ default: m.ProductShowcase }))
);
const SolutionsSection = lazy(() =>
  import('./components/SolutionsSection').then((m) => ({ default: m.SolutionsSection }))
);
const ServicesGrid = lazy(() =>
  import('./components/ServicesGrid').then((m) => ({ default: m.ServicesGrid }))
);
const WhatsAppSandbox = lazy(() =>
  import('./components/WhatsAppSandbox').then((m) => ({ default: m.WhatsAppSandbox }))
);
const PortfolioSection = lazy(() =>
  import('./components/PortfolioSection').then((m) => ({ default: m.PortfolioSection }))
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }))
);
const CareersSection = lazy(() =>
  import('./components/CareersSection').then((m) => ({ default: m.CareersSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const EduPulseSection = lazy(() =>
  import('./components/EduPulseSection').then((m) => ({ default: m.EduPulseSection }))
);
const CareMatrixSection = lazy(() =>
  import('./components/CareMatrixSection').then((m) => ({ default: m.CareMatrixSection }))
);
const LogiTrackSection = lazy(() =>
  import('./components/LogiTrackSection').then((m) => ({ default: m.LogiTrackSection }))
);
const Connect360Section = lazy(() =>
  import('./components/Connect360Section').then((m) => ({ default: m.Connect360Section }))
);
const WorkflowAutomateSection = lazy(() =>
  import('./components/WorkflowAutomateSection').then((m) => ({ default: m.WorkflowAutomateSection }))
);
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }))
);

const PageFallback = () => (
  <div className="min-h-[60vh] bg-white flex items-center justify-center px-4">
    <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
      <span className="w-2.5 h-2.5 rounded-full bg-[#F94D1E] animate-pulse" />
      <span>Loading view...</span>
    </div>
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>(() =>
    typeof window !== 'undefined' ? pathToPage(window.location.pathname) : 'home'
  );
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [selectedProductIdModal, setSelectedProductIdModal] = useState<string | null>(null);

  // Sync URL & per-page SEO meta tags (title, canonical, description, OpenGraph, JSON-LD)
  useEffect(() => {
    applyRouteSeo(currentPage);
  }, [currentPage]);

  // Prevent browser scroll restoration + handle browser Back/Forward buttons
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    const onPopState = () => {
      const resolvedPage = pathToPage(window.location.pathname);
      setCurrentPage(resolvedPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut without eagerly mounting CommandPalette
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleNavigate = (page: PageType) => {
    const targetPath = pageToPath(page);
    if (normalizePathname(window.location.pathname) !== normalizePathname(targetPath)) {
      window.history.pushState({ page }, '', targetPath);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenProductDemo = (productId: string) => {
    setSelectedProductIdModal(productId);
    if (currentPage !== 'products') {
      const targetPath = pageToPath('products');
      if (normalizePathname(window.location.pathname) !== normalizePathname(targetPath)) {
        window.history.pushState({ page: 'products' }, '', targetPath);
      }
      setCurrentPage('products');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1221] flex flex-col font-sans selection:bg-[#F94D1E]/15 selection:text-[#0B1221]">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' ? (
          <>
            <HeroSection
              onNavigate={handleNavigate}
              onOpenProductDemo={handleOpenProductDemo}
            />
            <HomeMinimalSection
              onNavigate={handleNavigate}
              onOpenProductDemo={handleOpenProductDemo}
            />
          </>
        ) : (
          <Suspense fallback={<PageFallback />}>
            {currentPage === 'products' && (
              <ProductShowcase
                onNavigate={handleNavigate}
                selectedProductIdModal={selectedProductIdModal}
                onCloseModal={() => setSelectedProductIdModal(null)}
                onOpenModal={handleOpenProductDemo}
              />
            )}

            {currentPage === 'edupulse' && <EduPulseSection onNavigate={handleNavigate} />}
            {currentPage === 'carematrix' && <CareMatrixSection onNavigate={handleNavigate} />}
            {currentPage === 'logitrack' && <LogiTrackSection onNavigate={handleNavigate} />}
            {currentPage === 'connect360' && <Connect360Section onNavigate={handleNavigate} />}
            {currentPage === 'workflowautomate' && <WorkflowAutomateSection onNavigate={handleNavigate} />}
            {currentPage === 'solutions' && <SolutionsSection onNavigate={handleNavigate} />}
            {currentPage === 'solutions-education' && (
              <SolutionsSection onNavigate={handleNavigate} defaultSector="Education" />
            )}
            {currentPage === 'solutions-healthcare' && (
              <SolutionsSection onNavigate={handleNavigate} defaultSector="Healthcare" />
            )}
            {currentPage === 'solutions-retail' && (
              <SolutionsSection onNavigate={handleNavigate} defaultSector="Retail" />
            )}
            {currentPage === 'solutions-sme' && (
              <SolutionsSection onNavigate={handleNavigate} defaultSector="SME" />
            )}
            {currentPage === 'services' && <ServicesGrid onNavigate={handleNavigate} />}
            {currentPage === 'whatsapp' && <WhatsAppSandbox onNavigate={handleNavigate} />}
            {currentPage === 'portfolio' && <PortfolioSection onNavigate={handleNavigate} />}
            {currentPage === 'about' && <AboutSection onNavigate={handleNavigate} />}
            {currentPage === 'careers' && <CareersSection onNavigate={handleNavigate} />}
            {currentPage === 'contact' && <ContactSection onNavigate={handleNavigate} />}
          </Suspense>
        )}
      </main>

      {/* Command Palette lazy-loaded only when opened */}
      {commandPaletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={commandPaletteOpen}
            onClose={() => setCommandPaletteOpen(false)}
            onNavigate={handleNavigate}
            onOpenProductDemo={handleOpenProductDemo}
          />
        </Suspense>
      )}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
