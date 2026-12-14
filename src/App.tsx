import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { TopLoadingBar } from './components/layout/TopLoadingBar';
import { HeroSection } from './components/home/HeroSection';
import { CategoriesSection } from './components/home/CategoriesSection';
import { SearchFilterBar } from './components/home/SearchFilterBar';
import { TrustBar } from './components/home/TrustBar';
import { ServicesGrid } from './components/home/ServicesGrid';
import { HowItWorksSection } from './components/home/HowItWorksSection';
import { SellerCtaSection } from './components/home/SellerCtaSection';
import { LoginPage } from './components/pages/LoginPage';
import {
  AddServicePage,
  BarbersPage,
  CartPage,
  CommunityPage,
  DownloadPage,
  GenericSectionPage,
  MessagesPage,
  OffersPage,
  ServiceDetailPage,
  ServiceRequestsPage,
  SupportPage,
} from './components/pages/SecondaryViews';
import { INITIAL_SERVICES } from './data/marketplaceData';
import { useServiceFilters } from './hooks/useServiceFilters';
import { useFavorites } from './hooks/useFavorites';
import { useTheme } from './hooks/useTheme';
import type { AppRoute, AuthUser, ServiceItem } from './types/marketplace';

export default function App() {
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [route, setRoute] = useState<AppRoute>('/');
  const [redirectAfterLogin, setRedirectAfterLogin] = useState<AppRoute | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [cartItems, setCartItems] = useState<ServiceItem[]>([]);
  const [user, setUser] = useState<AuthUser | null>(null);

  const { isDark, toggleTheme } = useTheme();

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingVisible, setLoadingVisible] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const triggerLoadingBar = useCallback((onComplete?: () => void) => {
    clearTimers();
    setLoadingVisible(true);
    setLoadingProgress(0);

    const t0 = window.setTimeout(() => setLoadingProgress(30), 20);
    const t1 = window.setTimeout(() => setLoadingProgress(75), 180);
    const t2 = window.setTimeout(() => {
      onComplete?.();
      setLoadingProgress(100);
    }, 450);
    const t3 = window.setTimeout(() => {
      setLoadingVisible(false);
      setLoadingProgress(0);
    }, 750);

    timersRef.current = [t0, t1, t2, t3];
  }, []);

  useEffect(() => {
    triggerLoadingBar();
    return () => clearTimers();
  }, [triggerLoadingBar]);

  const { filters, filteredServices, updateFilter, selectCategory, resetFilters } =
    useServiceFilters(services);
  const { toggleFavorite, isFavorite } = useFavorites();

  const navigate = (
    nextRoute: AppRoute,
    options?: { scrollToId?: string; redirectAfterLogin?: AppRoute }
  ) => {
    triggerLoadingBar(() => {
      setRoute(nextRoute);
      setRedirectAfterLogin(options?.redirectAfterLogin ?? null);

      if (options?.scrollToId) {
        window.setTimeout(() => {
          document
            .getElementById(options.scrollToId!)
            ?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  };

  const handleOpenService = (service: ServiceItem) => {
    setSelectedService(service);
    navigate('/service');
  };

  const handleAddToCart = (service: ServiceItem) => {
    setCartItems((prev) => [...prev, service]);
    navigate('/cart');
  };

  const handleLoginSuccess = (loggedUser: AuthUser) => {
    setUser(loggedUser);
    const target = redirectAfterLogin ?? '/';
    setRedirectAfterLogin(null);
    navigate(target);
  };

  const handleAddService = (newService: ServiceItem) => {
    setServices((prev) => [newService, ...prev]);
    navigate('/', { scrollToId: 'services' });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-canvas text-ink transition-colors dark:bg-slate-950 dark:text-slate-100">
      <TopLoadingBar progress={loadingProgress} visible={loadingVisible} />

      <Navbar
        currentRoute={route}
        cartCount={cartItems.length}
        user={user}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNavigate={navigate}
        onLogout={() => {
          setUser(null);
          navigate('/');
        }}
      />

      <main className="flex-1">
        {route === '/' && (
          <>
            <HeroSection user={user} onNavigate={navigate} />
            <CategoriesSection
              selectedCategory={filters.category}
              onSelectCategory={selectCategory}
            />
            <SearchFilterBar
              filters={filters}
              onUpdateFilter={updateFilter}
              onReset={resetFilters}
            />
            <TrustBar />
            <ServicesGrid
              services={filteredServices}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
              onOpenService={handleOpenService}
              onResetFilters={resetFilters}
            />
            <HowItWorksSection />
            <SellerCtaSection user={user} onNavigate={navigate} />
          </>
        )}

        {route === '/category' && (
          <div className="py-8">
            <div className="mx-auto max-w-7xl px-4 pb-4">
              <h1 className="text-2xl font-extrabold text-ink dark:text-white sm:text-3xl">
                تصفح الخدمات
              </h1>
              <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">
                اكتشف خدمات موثوقة، وقارن السعر والتقييم ومدة التسليم قبل الطلب.
              </p>
            </div>
            <CategoriesSection
              selectedCategory={filters.category}
              onSelectCategory={selectCategory}
            />
            <SearchFilterBar
              filters={filters}
              onUpdateFilter={updateFilter}
              onReset={resetFilters}
              heading="ابحث داخل الخدمات"
              subheading="استخدم البحث والفلاتر للوصول للخدمة المناسبة."
            />
            <ServicesGrid
              services={filteredServices}
              isFavorite={isFavorite}
              onToggleFavorite={toggleFavorite}
              onOpenService={handleOpenService}
              onResetFilters={resetFilters}
              subtitle="خدمات متاحة للطلب في هذا التصنيف"
            />
          </div>
        )}

        {route === '/login' && (
          <LoginPage
            redirectTarget={redirectAfterLogin}
            onLoginSuccess={handleLoginSuccess}
            onBackHome={() => navigate('/')}
          />
        )}

        {route === '/service' && (
          <ServiceDetailPage
            service={selectedService}
            onAddToCart={handleAddToCart}
            onBack={() => navigate('/')}
          />
        )}

        {route === '/cart' && (
          <CartPage
            items={cartItems}
            onRemove={(idx) => setCartItems((prev) => prev.filter((_, i) => i !== idx))}
            onClear={() => setCartItems([])}
            onBack={() => navigate('/')}
          />
        )}

        {route === '/add-service' && user && (
          <AddServicePage
            user={user}
            onAddService={handleAddService}
            onBack={() => navigate('/')}
          />
        )}

        {route === '/barbers' && <BarbersPage user={user} onNavigate={navigate} />}
        {route === '/download' && <DownloadPage onBack={() => navigate('/')} />}
        {route === '/support' && <SupportPage user={user} onNavigate={navigate} />}
        {route === '/messages' && <MessagesPage onBack={() => navigate('/')} />}
        {route === '/offers' && (
          <OffersPage
            services={services}
            onOpenService={handleOpenService}
            onBack={() => navigate('/')}
          />
        )}
        {route === '/community' && <CommunityPage onBack={() => navigate('/')} />}
        {route === '/service-requests' && (
          <ServiceRequestsPage user={user} onNavigate={navigate} />
        )}

        {(route === '/orders' ||
          route === '/profile' ||
          route === '/favorites' ||
          route === '/seller-dashboard' ||
          route === '/creator') && (
          <GenericSectionPage route={route} onBack={() => navigate('/')} />
        )}
      </main>

      <Footer user={user} onNavigate={navigate} />
    </div>
  );
}
