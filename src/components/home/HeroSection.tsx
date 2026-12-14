import type { AppRoute, AuthUser } from '../../types/marketplace';
import { Hero3DCanvas } from '../three/Hero3DCanvas';

interface HeroSectionProps {
  user: AuthUser | null;
  onNavigate: (
    route: AppRoute,
    options?: { scrollToId?: string; redirectAfterLogin?: AppRoute }
  ) => void;
}

export function HeroSection({ user, onNavigate }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-gray-200/70 bg-gradient-to-b from-white via-primary-light/30 to-canvas py-14 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 md:py-24">
      <Hero3DCanvas />

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <span className="mb-4 inline-block rounded-full bg-primary-light/90 px-4 py-1.5 text-xs font-bold text-primary-dark shadow-sm backdrop-blur-sm dark:bg-primary/20 dark:text-emerald-300 sm:text-sm">
          سوق الخدمات الرقمية العربية
        </span>

        <h1 className="mb-4 text-2xl font-extrabold leading-tight text-ink dark:text-white sm:text-4xl md:text-5xl">
          اطلب خدمتك أو ابدأ بيع مهارتك
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-sm text-ink-soft dark:text-slate-300 sm:text-lg">
          اكتشف خدمات رقمية من مجالات مختلفة، قارن بين مقدمي الخدمات، وابدأ طلبك بسهولة.
        </p>

        <div className="mb-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={() => onNavigate('/', { scrollToId: 'services' })}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-primary-dark"
          >
            <i className="fa-solid fa-compass" />
            اكتشف الخدمات
          </button>

          <button
            type="button"
            onClick={() =>
              user
                ? onNavigate('/add-service')
                : onNavigate('/login', { redirectAfterLogin: '/add-service' })
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white/95 px-6 py-3 text-sm font-bold text-ink shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800/95 dark:text-slate-100"
          >
            <i className="fa-solid fa-plus" />
            ابدأ بيع خدماتك
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/download')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-darkbtn px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-ink dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            <i className="fa-solid fa-download" />
            حمّل تطبيق العوامي
          </button>
        </div>

        {!user && (
          <p className="text-sm text-ink-soft dark:text-slate-400">
            لديك حساب؟{' '}
            <button
              type="button"
              onClick={() => onNavigate('/login')}
              className="font-bold text-primary underline-offset-4 hover:underline"
            >
              سجل الدخول الآن
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
