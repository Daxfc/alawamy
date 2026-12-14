import type { AppRoute, AuthUser } from '../../types/marketplace';

interface SellerCtaSectionProps {
  user: AuthUser | null;
  onNavigate: (route: AppRoute, options?: { redirectAfterLogin?: AppRoute }) => void;
}

export function SellerCtaSection({ user, onNavigate }: SellerCtaSectionProps) {
  return (
    <section className="py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-3xl border border-primary/20 bg-primary/10 px-6 py-10 text-center dark:bg-primary/15 sm:py-12">
          <p className="text-sm font-bold text-primary-dark dark:text-emerald-300">
            للمستقلين وأصحاب المهارات
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-ink dark:text-white sm:text-3xl">
            حوّل مهارتك إلى مصدر دخل
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-ink-soft dark:text-slate-300 sm:text-base">
            أضف خدمتك، اعرض مهاراتك، واستقبل طلبات العملاء من خلال ElaWamy.
          </p>
          <button
            type="button"
            onClick={() =>
              user
                ? onNavigate('/add-service')
                : onNavigate('/login', { redirectAfterLogin: '/add-service' })
            }
            className="mt-6 rounded-xl bg-primary px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark"
          >
            أضف خدمتك الآن
          </button>
        </div>
      </div>
    </section>
  );
}
