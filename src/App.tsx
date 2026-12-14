import { useState } from 'react';
import HeroSection from './components/HeroSection';
import AboutGlobalSection from './components/AboutGlobalSection';
import ProductShowcaseSection from './components/ProductShowcaseSection';
import TeamContactFooterSection from './components/TeamContactFooterSection';
import {
  AuthModal,
  CommunityModal,
  LegalModal,
  ProductDetailModal,
  SolarJourneyModal,
} from './components/EcovoltModals';
import type { SolarProduct } from './data/ecovoltData';

export default function App() {
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'login' | 'signup' }>({
    open: false,
    mode: 'login',
  });
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [journeyModalOpen, setJourneyModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<SolarProduct | null>(null);
  const [communityModalOpen, setCommunityModalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [prefilledMessage, setPrefilledMessage] = useState('');

  const handlePrefillAndScroll = (note: string) => {
    setPrefilledMessage(note);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900">
      <main>
        <HeroSection
          onOpenAuth={(mode) => setAuthModal({ open: true, mode })}
          onStartJourney={() => setJourneyModalOpen(true)}
          loggedInUser={loggedInUser}
          onLogout={() => setLoggedInUser(null)}
        />

        <AboutGlobalSection />

        <ProductShowcaseSection
          onOpenProductModal={(product) => setSelectedProduct(product)}
        />
      </main>

      <TeamContactFooterSection
        prefilledMessage={prefilledMessage}
        onOpenCommunityModal={() => setCommunityModalOpen(true)}
        onOpenLegalModal={(doc) => setLegalDoc(doc)}
      />

      {/* Interactive Modals */}
      <AuthModal
        open={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onAuthenticated={(displayName) => setLoggedInUser(displayName)}
      />

      <SolarJourneyModal
        open={journeyModalOpen}
        onClose={() => setJourneyModalOpen(false)}
        onApplyEstimate={handlePrefillAndScroll}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={handlePrefillAndScroll}
      />

      <CommunityModal
        open={communityModalOpen}
        onClose={() => setCommunityModalOpen(false)}
      />

      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
