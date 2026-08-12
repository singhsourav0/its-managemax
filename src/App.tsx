import React, { useState } from 'react';
import { PageType } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HomeMinimalSection } from './components/HomeMinimalSection';
import { ProductShowcase } from './components/ProductShowcase';
import { SolutionsSection } from './components/SolutionsSection';
import { ServicesGrid } from './components/ServicesGrid';
import { WhatsAppSandbox } from './components/WhatsAppSandbox';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectEstimator } from './components/ProjectEstimator';
import { AboutSection } from './components/AboutSection';
import { CareersSection } from './components/CareersSection';
import { ContactSection } from './components/ContactSection';
import { EduPulseSection } from './components/EduPulseSection';
import { CareMatrixSection } from './components/CareMatrixSection';
import { LogiTrackSection } from './components/LogiTrackSection';
import { Connect360Section } from './components/Connect360Section';
import { WorkflowAutomateSection } from './components/WorkflowAutomateSection';
import { AiSolutionAdvisor } from './components/AiSolutionAdvisor';
import { CommandPalette } from './components/CommandPalette';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [selectedProductIdModal, setSelectedProductIdModal] = useState<string | null>(null);
  const [estimatorDataForContact, setEstimatorDataForContact] = useState<any>(null);

  const handleNavigate = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProductDemo = (productId: string) => {
    setSelectedProductIdModal(productId);
    if (currentPage !== 'products') {
      setCurrentPage('products');
    }
  };

  const handleApplyEstimatorToContact = (estimateData: any) => {
    setEstimatorDataForContact(estimateData);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Top Navbar with Dropdowns */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* Main Routed Page Content */}
      <main className="flex-1">
        {currentPage === 'home' && (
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
        )}

        {currentPage === 'products' && (
          <ProductShowcase
            onNavigate={handleNavigate}
            selectedProductIdModal={selectedProductIdModal}
            onCloseModal={() => setSelectedProductIdModal(null)}
            onOpenModal={handleOpenProductDemo}
          />
        )}

        {currentPage === 'edupulse' && (
          <EduPulseSection onNavigate={handleNavigate} />
        )}

        {currentPage === 'carematrix' && (
          <CareMatrixSection onNavigate={handleNavigate} />
        )}

        {currentPage === 'logitrack' && (
          <LogiTrackSection onNavigate={handleNavigate} />
        )}

        {currentPage === 'connect360' && (
          <Connect360Section onNavigate={handleNavigate} />
        )}

        {currentPage === 'workflowautomate' && (
          <WorkflowAutomateSection onNavigate={handleNavigate} />
        )}

        {currentPage === 'solutions' && (
          <SolutionsSection onNavigate={handleNavigate} />
        )}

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

        {currentPage === 'services' && (
          <ServicesGrid onNavigate={handleNavigate} />
        )}

        {currentPage === 'whatsapp' && (
          <WhatsAppSandbox onNavigate={handleNavigate} />
        )}

        {currentPage === 'portfolio' && (
          <PortfolioSection onNavigate={handleNavigate} />
        )}

        {currentPage === 'estimator' && (
          <ProjectEstimator
            onNavigate={handleNavigate}
            onApplyEstimatorToContact={handleApplyEstimatorToContact}
          />
        )}

        {currentPage === 'about' && (
          <AboutSection onNavigate={handleNavigate} />
        )}

        {currentPage === 'careers' && (
          <CareersSection onNavigate={handleNavigate} />
        )}

        {currentPage === 'contact' && (
          <ContactSection
            onNavigate={handleNavigate}
            estimatorData={estimatorDataForContact}
          />
        )}
      </main>

      {/* Floating AI Solution Advisor Widget */}
      <AiSolutionAdvisor onNavigate={handleNavigate} />

      {/* Global Command Palette Overlay */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
        onOpenProductDemo={handleOpenProductDemo}
      />

      {/* Corporate Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
