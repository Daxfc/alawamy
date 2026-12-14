import { useEffect, useRef, useState } from 'react';
import type { AppRoute, AuthUser } from '../../types/marketplace';

interface NavbarProps {
  currentRoute: AppRoute;
  cartCount: number;
  user: AuthUser | null;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (
    route: AppRoute,
    options?: { scrollToId?: string; redirectAfterLogin?: AppRoute }
  ) => void;
  onLogout: () => void;
}

interface NavItem {
  label: string;
  route: AppRoute;
  iconClass: string;
  scrollToId?: string;
  requiresAuth?: boolean;
}

const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'الرئيسية', route: '/', iconClass: 'fa-solid fa-house' },
  { label: 'الخدمات', route: '/', scrollToId: 'services', iconClass: 'fa-solid fa-grip' },
  { label: 'التصنيفات', route: '/category', iconClass: 'fa-solid fa-layer-group' },
  { label: 'حجز الحلاقين', route: '/barbers', iconClass: 'fa-solid fa-scissors' },
  { label: 'أضف خدمة', route: '/add-service', requiresAuth: true, iconClass: 'fa-solid fa-circle-plus' },
  { label: 'طلبات الخدمات', route: '/service-requests', iconClass: 'fa-solid fa-thumbtack' },
];

const MORE_NAV_ITEMS: NavItem[] = [
  { label: 'العروض', route: '/offers', requiresAuth: true, iconClass: 'fa-solid fa-tag' },
  { label: 'المجتمع', route: '/community', iconClass: 'fa-solid fa-users' },
  { label: 'تحميل التطبيق', route: '/download', iconClass: 'fa-solid fa-mobile-screen-button' },
];

export function Navbar({
  currentRoute,
  cartCount,
  user,
  isDark,
  onToggleTheme,
  onNavigate,
  onLogout,
}: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleItemClick = (item: NavItem) => {
    setDrawerOpen(false);
    setMoreOpen(false);
    if (item.requiresAuth && !user) {
      onNavigate('/login', { redirectAfterLogin: item.route });
      return;
    }
    onNavigate(item.route, { scrollToId: item.scrollToId });
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-2 px-3 py-3 sm:px-4">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              setMoreOpen(false);
              onNavigate('/');
            }}
            className="shrink-0 whitespace-nowrap text-xl font-extrabold tracking-tight text-primary transition hover:text-primary-dark sm:text-2xl"
          >
            ElaWamy
          </button>

          {/* Single-row Desktop Navigation (xl+) */}
          <nav className="hidden flex-nowrap items-center gap-1 xl:flex">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive = currentRoute === item.route && !item.scrollToId;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleItemClick(item)}
                  className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300'
                      : 'text-ink-soft hover:bg-gray-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <div className="relative" ref={moreRef}>
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-semibold text-ink-soft transition hover:bg-gray-100 hover:text-primary dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <span>المزيد</span>
                <i
                  className={`fa-solid fa-chevron-down text-xs transition-transform ${
                    moreOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {moreOpen && (
                <div className="absolute left-0 top-full mt-2 w-48 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-card dark:border-slate-700 dark:bg-slate-900">
                  {MORE_NAV_ITEMS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleItemClick(item)}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-right text-sm font-semibold text-ink transition hover:bg-primary-light hover:text-primary-dark dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <i className={`${item.iconClass} w-4 text-primary`} />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 flex-nowrap items-center gap-1.5">
            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? 'الوضع النهاري' : 'الوضع الليلي'}
              aria-label={isDark ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-ink-soft transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-amber-400"
            >
              <i className={`fa-solid ${isDark ? 'fa-sun' : 'fa-moon'} text-base`} />
            </button>

            <button
              type="button"
              title="الرسائل"
              aria-label="الرسائل"
              onClick={() =>
                user
                  ? onNavigate('/messages')
                  : onNavigate('/login', { redirectAfterLogin: '/messages' })
              }
              className={`hidden h-10 w-10 items-center justify-center rounded-xl border transition sm:inline-flex ${
                currentRoute === '/messages'
                  ? 'border-primary bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300'
                  : 'border-gray-200 bg-white text-ink-soft hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <i className="fa-solid fa-envelope text-base" />
            </button>

            <button
              type="button"
              title="الدعم الفني"
              aria-label="الدعم الفني"
              onClick={() => onNavigate('/support')}
              className={`hidden h-10 w-10 items-center justify-center rounded-xl border transition sm:inline-flex ${
                currentRoute === '/support'
                  ? 'border-primary bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300'
                  : 'border-gray-200 bg-white text-ink-soft hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <i className="fa-solid fa-headset text-base" />
            </button>

            <button
              type="button"
              title="السلة"
              aria-label="السلة"
              onClick={() => onNavigate('/cart')}
              className={`relative inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 text-sm font-bold transition sm:px-3 ${
                currentRoute === '/cart'
                  ? 'border-primary bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300'
                  : 'border-gray-200 bg-white text-ink hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              <i className="fa-solid fa-cart-shopping text-base text-primary" />
              <span className="hidden md:inline">السلة</span>
              {cartCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => onNavigate('/profile')}
                  className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border border-primary/30 bg-primary-light px-3 text-sm font-bold text-primary-dark transition hover:bg-primary hover:text-white dark:bg-primary/20 dark:text-emerald-300"
                >
                  <i className="fa-solid fa-user text-sm" />
                  <span>{user.name}</span>
                </button>
                <button
                  type="button"
                  onClick={onLogout}
                  title="خروج"
                  aria-label="خروج"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-red-600 transition hover:bg-red-50 dark:border-slate-700 dark:bg-slate-800"
                >
                  <i className="fa-solid fa-right-from-bracket text-sm" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('/login')}
                className="hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-primary bg-white px-3.5 text-sm font-bold text-primary transition hover:bg-primary hover:text-white dark:bg-slate-900 sm:inline-flex"
              >
                <i className="fa-solid fa-right-to-bracket text-sm" />
                <span>دخول / تسجيل</span>
              </button>
            )}

            {/* Mobile / Tablet Side Drawer Trigger */}
            <button
              type="button"
              aria-label="فتح القائمة"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-ink transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 xl:hidden"
            >
              <i className="fa-solid fa-bars text-lg" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Animated Side Drawer + Blur Backdrop */}
      <div
        className={`fixed inset-0 z-[120] transition-opacity duration-300 xl:hidden ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Backdrop (click/blur closes drawer) */}
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
        />

        {/* Slide-in Panel from Left to Right */}
        <aside
          className={`absolute bottom-0 left-0 top-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-slate-900 ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4 dark:border-slate-800">
            <span className="text-xl font-extrabold text-primary">ElaWamy</span>
            <button
              type="button"
              aria-label="إغلاق القائمة"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 text-ink-soft transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
            >
              <i className="fa-solid fa-xmark text-lg" />
            </button>
          </div>

          <div className="custom-scrollbar flex-1 space-y-1 overflow-y-auto p-3">
            {[...PRIMARY_NAV_ITEMS, ...MORE_NAV_ITEMS].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItemClick(item)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-semibold transition ${
                  currentRoute === item.route && !item.scrollToId
                    ? 'bg-primary-light text-primary-dark dark:bg-primary/20 dark:text-emerald-300'
                    : 'text-ink hover:bg-canvas dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <i className={`${item.iconClass} w-5 text-primary`} />
                <span>{item.label}</span>
              </button>
            ))}

            <div className="my-2 border-t border-gray-100 dark:border-slate-800" />

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                if (user) {
                  onNavigate('/messages');
                } else {
                  onNavigate('/login', { redirectAfterLogin: '/messages' });
                }
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-semibold text-ink hover:bg-canvas dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <i className="fa-solid fa-envelope w-5 text-primary" />
              <span>الرسائل</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onNavigate('/support');
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-right text-sm font-semibold text-ink hover:bg-canvas dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <i className="fa-solid fa-headset w-5 text-primary" />
              <span>الدعم الفني</span>
            </button>
          </div>

          <div className="border-t border-gray-200 p-4 dark:border-slate-800">
            {user ? (
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onNavigate('/profile');
                  }}
                  className="flex-1 rounded-xl bg-primary-light px-3 py-2.5 text-sm font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300"
                >
                  {user.name}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onLogout();
                  }}
                  className="rounded-xl border border-red-200 px-3 py-2.5 text-sm font-bold text-red-600 dark:border-red-900"
                >
                  خروج
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onNavigate('/login');
                }}
                className="w-full rounded-xl bg-primary py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
              >
                تسجيل الدخول
              </button>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
