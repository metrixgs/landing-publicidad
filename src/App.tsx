import { useState } from 'react';
import { EMPTY_REGISTRATION } from './data/mockData';
import type {
  AppView,
  MediaType,
  RegistrationFormData,
  ReportVariant,
} from './types/metrix';
import { Navbar } from './components/layout/Navbar';
import { MobileStickyBar } from './components/layout/MobileStickyBar';
import { HeroSection } from './components/landing/HeroSection';
import { FactorsSection } from './components/landing/FactorsSection';
import { WhatsAppBanner } from './components/landing/WhatsAppBanner';
import { DarkCtaBanner } from './components/landing/DarkCtaBanner';
import { GuidedTourModal } from './components/flows/GuidedTourModal';
import { RegistrationView } from './components/flows/RegistrationView';
import { ResultsMapView } from './components/flows/ResultsMapView';
import { NextStepsView } from './components/flows/NextStepsView';
import { CheckoutView } from './components/flows/CheckoutView';
import { FullReportView } from './components/flows/FullReportView';
import { CompetitionView } from './components/flows/CompetitionView';
import { DemoBookingView } from './components/flows/DemoBookingView';

export function App() {
  const [mediaType, setMediaType] = useState<MediaType>('lonas');
  const [view, setView] = useState<AppView>('landing');
  const [previousView, setPreviousView] = useState<AppView>('landing');
  const [tourOpen, setTourOpen] = useState(false);

  const [formData, setFormData] =
    useState<RegistrationFormData>(EMPTY_REGISTRATION);
  const [reportVariant, setReportVariant] =
    useState<ReportVariant>('presidencia');
  const [includeCompetition, setIncludeCompetition] = useState(false);
  const [selectedDemoSlot, setSelectedDemoSlot] = useState<string | null>(null);

  const navigate = (next: AppView) => {
    setPreviousView(view);
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setTourOpen(false);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    switch (view) {
      case 'registration':
        navigate('landing');
        break;
      case 'next-steps':
        navigate('results-locked');
        break;
      case 'checkout':
        navigate('next-steps');
        break;
      case 'full-report':
        navigate(previousView === 'results-unlocked' ? 'results-unlocked' : 'next-steps');
        break;
      case 'competition':
        navigate(previousView === 'full-report' ? 'full-report' : 'next-steps');
        break;
      case 'demo-booking':
        navigate(previousView === 'competition' ? 'competition' : 'next-steps');
        break;
      case 'demo-confirmed':
        navigate('next-steps');
        break;
      default:
        goHome();
    }
  };

  const navbarMode =
    view === 'landing'
      ? 'landing'
      : view === 'results-locked' || view === 'results-unlocked'
        ? 'map'
        : 'flow';

  return (
    <div className="min-h-screen bg-[#F2F4F0] text-[#0C130C]">
      <Navbar
        mode={navbarMode}
        mediaType={mediaType}
        onMediaTypeChange={setMediaType}
        onLogoClick={goHome}
        onPrimaryAction={() => navigate('registration')}
        onBack={goBack}
      />

      {view === 'landing' && (
        <>
          <main>
            <HeroSection
              mediaType={mediaType}
              onStartRegistration={() => navigate('registration')}
              onOpenGuidedTour={() => setTourOpen(true)}
            />
            <FactorsSection />
            <WhatsAppBanner onAction={() => navigate('registration')} />
          </main>
          <DarkCtaBanner onAction={() => navigate('registration')} />
          <MobileStickyBar onAction={() => navigate('registration')} />
        </>
      )}

      {view === 'registration' && (
        <RegistrationView
          formData={formData}
          onChange={setFormData}
          onSubmit={() => navigate('results-locked')}
        />
      )}

      {view === 'results-locked' && (
        <ResultsMapView
          unlocked={false}
          onExploreTop5={() => navigate('next-steps')}
          onViewFullReport={() => navigate('full-report')}
        />
      )}

      {view === 'results-unlocked' && (
        <ResultsMapView
          unlocked={true}
          onExploreTop5={() => navigate('next-steps')}
          onViewFullReport={() => navigate('full-report')}
        />
      )}

      {view === 'next-steps' && (
        <NextStepsView
          onUnlockTop5={() => navigate('checkout')}
          onViewReport={() => navigate('full-report')}
          onRequestDemo={() => {
            setIncludeCompetition(false);
            navigate('demo-booking');
          }}
          onCheckCompetition={() => navigate('competition')}
          onBackToFreeSection={() => navigate('results-locked')}
        />
      )}

      {view === 'checkout' && (
        <CheckoutView
          onSimulatePayment={() => navigate('results-unlocked')}
          onCancel={() => navigate('next-steps')}
        />
      )}

      {view === 'full-report' && (
        <FullReportView
          variant={reportVariant}
          onSwitchVariant={setReportVariant}
          onCheckCompetition={() => navigate('competition')}
          onReviewDemo={() => {
            setIncludeCompetition(false);
            navigate('demo-booking');
          }}
        />
      )}

      {view === 'competition' && (
        <CompetitionView
          onSelectYes={() => {
            setIncludeCompetition(true);
            navigate('demo-booking');
          }}
          onSelectNo={() => {
            setIncludeCompetition(false);
            navigate('demo-booking');
          }}
          onBackToNextSteps={() => navigate('next-steps')}
        />
      )}

      {(view === 'demo-booking' || view === 'demo-confirmed') && (
        <DemoBookingView
          confirmed={view === 'demo-confirmed'}
          includeCompetition={includeCompetition}
          selectedSlot={selectedDemoSlot}
          onSelectSlot={(slot) => {
            setSelectedDemoSlot(slot);
            navigate('demo-confirmed');
          }}
          onBackToNextSteps={() => navigate('next-steps')}
          onBackToHome={goHome}
        />
      )}

      <GuidedTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        onStartRegistration={() => {
          setTourOpen(false);
          navigate('registration');
        }}
      />
    </div>
  );
}

export default App;
