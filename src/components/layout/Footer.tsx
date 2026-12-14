import type { AppRoute, AuthUser } from '../../types/marketplace';

interface FooterProps {
  user: AuthUser | null;
  onNavigate: (
    route: AppRoute,
    options?: { scrollToId?: string; redirectAfterLogin?: AppRoute }
  ) => void;
}

const FOOTER_LINKS: {
  label: string;
  route: AppRoute;
  scrollToId?: string;
  requiresAuth?: boolean;
}[] = [
  { label: 'الرئيسية', route: '/' },
  { label: 'الخدمات', route: '/', scrollToId: 'services' },
  { label: 'حجز الحلاقين', route: '/barbers' },
  { label: 'تحميل التطبيق', route: '/download' },
  { label: 'أضف خدمة', route: '/add-service', requiresAuth: true },
  { label: 'الطلبات', route: '/orders' },
  { label: 'حسابي', route: '/profile' },
  { label: 'الدعم الفني', route: '/support' },
  { label: 'من عمل الموقع', route: '/creator' },
];

export function Footer({ user, onNavigate }: FooterProps) {
  return (
    <footer className="mt-12 border-t border-gray-200 bg-white py-9 transition-colors dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-start justify-between gap-6 pb-6">
          <div>
            <div className="text-xl font-extrabold text-primary">ElaWamy</div>
            <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">
              سوق الخدمات الرقمية العربية
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  type="button"
                  onClick={() => {
                    if (link.requiresAuth && !user) {
                      onNavigate('/login', { redirectAfterLogin: link.route });
                    } else {
                      onNavigate(link.route, { scrollToId: link.scrollToId });
                    }
                  }}
                  className="text-sm font-medium text-ink-soft transition hover:text-primary dark:text-slate-400 dark:hover:text-emerald-400"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-gray-100 pt-5 text-center text-xs text-ink-soft dark:border-slate-800 dark:text-slate-500">
          © {new Date().getFullYear()} ElaWamy. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}
