import type { ServiceItem } from '../../types/marketplace';
import { ServiceCard } from './ServiceCard';

interface ServicesGridProps {
  services: ServiceItem[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onOpenService: (service: ServiceItem) => void;
  onResetFilters: () => void;
  subtitle?: string;
}

export function ServicesGrid({
  services,
  isFavorite,
  onToggleFavorite,
  onOpenService,
  onResetFilters,
  subtitle = 'اختر الخدمة المناسبة لاحتياجك',
}: ServicesGridProps) {
  return (
    <section id="services" className="py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-ink dark:text-white sm:text-2xl">
              الخدمات
            </h2>
            <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">{subtitle}</p>
          </div>
          <span className="rounded-full bg-primary-light px-3.5 py-1 text-sm font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
            {services.length.toLocaleString('ar-EG')} خدمة
          </span>
        </div>

        {services.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-semibold text-ink-soft dark:text-slate-400">
              لا توجد خدمات مطابقة لمعايير البحث الحالية.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-4 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-primary transition hover:border-primary dark:border-slate-700 dark:bg-slate-800"
            >
              مسح الفلاتر
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                isFavorite={isFavorite(service.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenService={onOpenService}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
