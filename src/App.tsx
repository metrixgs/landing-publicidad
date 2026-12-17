import { useEffect, useState } from 'react';
import { EMPTY_REGISTRATION, FALLBACK_PRODUCTS } from './data/mockData';
import type {
  AppView,
  MediaFormatInterest,
  OrderRecord,
  RegistrationFormData,
  ReportProduct,
  ReportVariant,
  UnlockedReportData,
} from './types/metrix';
import {
  createDemoBooking,
  createLead,
  fetchCatalog,
  fetchOrder,
  fetchUnlockedReport,
} from './services/api';
import { Navbar } from './components/layout/Navbar';
import { MobileStickyBar } from './components/layout/MobileStickyBar';
import { HeroSection } from './components/landing/HeroSection';
import { FormatsSection } from './components/landing/FormatsSection';
import { FactorsSection } from './components/landing/FactorsSection';
import { PaywallCatalogSection } from './components/landing/PaywallCatalogSection';
import { WhatsAppBanner } from './components/landing/WhatsAppBanner';
import { DarkCtaBanner } from './components/landing/DarkCtaBanner';
import { GuidedTourModal } from './components/flows/GuidedTourModal';
import { RegistrationView } from './components/flows/RegistrationView';
import { ResultsMapView } from './components/flows/ResultsMapView';
import { NextStepsView } from './components/flows/NextStepsView';
import { CheckoutView } from './components/flows/CheckoutView';
import { FullReportView } from './components/flows/FullReportView';
import { UnlockedReportView } from './components/flows/UnlockedReportView';
import { CompetitionView } from './components/flows/CompetitionView';
import { DemoBookingView } from './components/flows/DemoBookingView';

const ACCESS_TOKEN_STORAGE_KEY = 'metrix_paywall_access_token';

export function App() {
  const [view, setView] = useState<AppView>('landing');
  const [previousView, setPreviousView] = useState<AppView>('landing');
  const [tourOpen, setTourOpen] = useState(false);

  const [products, setProducts] = useState<ReportProduct[]>(FALLBACK_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<ReportProduct>(
    FALLBACK_PRODUCTS[0]
  );

  const [formData, setFormData] =
    useState<RegistrationFormData>(EMPTY_REGISTRATION);
  const [leadUuid, setLeadUuid] = useState<string | null>(null);
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);

  const [reportVariant, setReportVariant] =
    useState<ReportVariant>('presidencia');
  const [includeCompetition, setIncludeCompetition] = useState(false);
  const [selectedDemoSlot, setSelectedDemoSlot] = useState<string | null>(null);
  const [demoLoading, setDemoLoading] = useState(false);

  const [accessToken, setAccessToken] = useState<string | null>(() =>
    localStorage.getItem(ACCESS_TOKEN_STORAGE_KEY)
  );
  const [unlockedReport, setUnlockedReport] =
    useState<UnlockedReportData | null>(null);

  // Load live catalog from Laravel backend + check return redirect from Stripe / Mercado Pago
  useEffect(() => {
    fetchCatalog()
      .then((res) => {
        if (res.products && res.products.length > 0) {
          setProducts(res.products);
          setSelectedProduct(res.products[0]);
        }
      })
      .catch(() => {
        // Keep fallback catalog silently
      });

    const params = new URLSearchParams(window.location.search);
    const returnedOrder = params.get('order');
    const paymentStatus = params.get('payment_status');

    if (returnedOrder && paymentStatus === 'success') {
      fetchOrder(returnedOrder)
        .then(async (res) => {
          if (res.order.is_paid && res.order.access_token) {
            await unlockWithToken(res.order.access_token, res.order);
            window.history.replaceState({}, '', window.location.pathname);
          }
        })
        .catch(() => {});
    }
  }, []);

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

  const startRegistrationWithFormat = (
    format: MediaFormatInterest = 'ambos'
  ) => {
    setFormData((prev) => ({ ...prev, formatoInteres: format }));
    setRegError(null);
    navigate('registration');
  };

  const openCheckoutForProduct = (product: ReportProduct) => {
    setSelectedProduct(product);
    navigate('checkout');
  };

  const openCheckoutBySlug = (slug: string) => {
    const match = products.find((p) => p.slug === slug) ?? products[0];
    openCheckoutForProduct(match);
  };

  const unlockWithToken = async (token: string, order?: OrderRecord) => {
    localStorage.setItem(ACCESS_TOKEN_STORAGE_KEY, token);
    setAccessToken(token);
    try {
      const reportData = await fetchUnlockedReport(token);
      setUnlockedReport(reportData);
      if (order?.product?.tier === 'top5') {
        navigate('results-unlocked');
      } else {
        navigate('unlocked-report');
      }
    } catch {
      navigate('results-unlocked');
    }
  };

  const handleRegistrationSubmit = async () => {
    setRegLoading(true);
    setRegError(null);
    try {
      const res = await createLead(formData);
      setLeadUuid(res.lead.uuid);
      navigate(accessToken ? 'results-unlocked' : 'results-locked');
    } catch (err) {
      setRegError(
        err instanceof Error
          ? err.message
          : 'No se pudo guardar tu registro. Intenta de nuevo.'
      );
    } finally {
      setRegLoading(false);
    }
  };

  const handleDemoSelectSlot = async (slot: string) => {
    setSelectedDemoSlot(slot);
    setDemoLoading(true);
    try {
      await createDemoBooking({
        lead_uuid: leadUuid,
        customer_name: formData.nombre || undefined,
        customer_email: formData.correo || undefined,
        customer_phone: formData.whatsapp || undefined,
        slot_label: slot,
        include_competition: includeCompetition,
        formato_interes: formData.formatoInteres,
      });
    } catch {
      // Proceed to confirmation screen gracefully
    } finally {
      setDemoLoading(false);
      navigate('demo-confirmed');
    }
  };

  const goBack = () => {
    switch (view) {
      case 'registration':
        navigate('landing');
        break;
      case 'next-steps':
        navigate(accessToken ? 'results-unlocked' : 'results-locked');
        break;
      case 'checkout':
        navigate(previousView === 'landing' ? 'landing' : 'next-steps');
        break;
      case 'unlocked-report':
        navigate('results-unlocked');
        break;
      case 'full-report':
        navigate(
          previousView === 'results-unlocked' ? 'results-unlocked' : 'next-steps'
        );
        break;
      case 'competition':
        navigate(previousView === 'full-report' ? 'full-report' : 'next-steps');
        break;
      case 'demo-booking':
        navigate(
          previousView === 'competition' ? 'competition' : 'next-steps'
        );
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
        onLogoClick={goHome}
        onPrimaryAction={() => startRegistrationWithFormat('ambos')}
        onBack={goBack}
      />

      {view === 'landing' && (
        <>
          <main>
            <HeroSection
              onStartRegistration={startRegistrationWithFormat}
              onOpenGuidedTour={() => setTourOpen(true)}
            />
            <FormatsSection onSelectFormat={startRegistrationWithFormat} />
            <FactorsSection />
            <PaywallCatalogSection
              products={products}
              onSelectProduct={openCheckoutForProduct}
            />
            <WhatsAppBanner
              onAction={() => startRegistrationWithFormat('ambos')}
            />
          </main>
          <DarkCtaBanner
            onAction={() => startRegistrationWithFormat('ambos')}
          />
          <MobileStickyBar
            onAction={() => startRegistrationWithFormat('ambos')}
          />
        </>
      )}

      {view === 'registration' && (
        <RegistrationView
          formData={formData}
          loading={regLoading}
          error={regError}
          onChange={setFormData}
          onSubmit={handleRegistrationSubmit}
        />
      )}

      {view === 'results-locked' && (
        <ResultsMapView
          unlocked={false}
          leadUuid={leadUuid}
          customerName={formData.nombre}
          onExploreTop5={() => navigate('next-steps')}
          onViewFullReport={() => navigate('full-report')}
        />
      )}

      {view === 'results-unlocked' && (
        <ResultsMapView
          unlocked={true}
          leadUuid={leadUuid}
          customerName={formData.nombre}
          hasUnlockedReport={Boolean(unlockedReport)}
          onExploreTop5={() => navigate('next-steps')}
          onViewFullReport={() => navigate('full-report')}
          onViewUnlockedReport={() => navigate('unlocked-report')}
        />
      )}

      {view === 'next-steps' && (
        <NextStepsView
          onUnlockTop5={() => openCheckoutBySlug('top-5')}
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
          products={products}
          selectedProduct={selectedProduct}
          onSelectProduct={setSelectedProduct}
          leadUuid={leadUuid}
          defaultName={formData.nombre}
          defaultEmail={formData.correo}
          defaultPhone={formData.whatsapp}
          formatoInteres={formData.formatoInteres}
          onPaymentUnlocked={(order) => {
            if (order.access_token) {
              unlockWithToken(order.access_token, order);
            } else {
              navigate('results-unlocked');
            }
          }}
          onCancel={goBack}
        />
      )}

      {view === 'unlocked-report' && unlockedReport && (
        <UnlockedReportView
          data={unlockedReport}
          onOpenMap={() => navigate('results-unlocked')}
          onRequestDemo={() => {
            setIncludeCompetition(unlockedReport.report.includes_competition);
            navigate('demo-booking');
          }}
        />
      )}

      {view === 'full-report' && (
        <FullReportView
          variant={reportVariant}
          onSwitchVariant={setReportVariant}
          onAcquireReport={openCheckoutBySlug}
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
            openCheckoutBySlug('reporte-competencia');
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
          loading={demoLoading}
          includeCompetition={includeCompetition}
          selectedSlot={selectedDemoSlot}
          onSelectSlot={handleDemoSelectSlot}
          onBackToNextSteps={() => navigate('next-steps')}
          onBackToHome={goHome}
        />
      )}

      <GuidedTourModal
        isOpen={tourOpen}
        onClose={() => setTourOpen(false)}
        onStartRegistration={() => {
          setTourOpen(false);
          startRegistrationWithFormat('ambos');
        }}
      />
    </div>
  );
}

export default App;
