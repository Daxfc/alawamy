import type { ServiceItem } from '../../types/marketplace';

interface ServiceCardProps {
  service: ServiceItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenService: (service: ServiceItem) => void;
}

function renderStars(rating: number) {
  const filled = Math.round(rating);
  return '★'.repeat(filled) + '☆'.repeat(5 - filled);
}

export function ServiceCard({
  service,
  isFavorite,
  onToggleFavorite,
  onOpenService,
}: ServiceCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-card dark:border-slate-800 dark:bg-slate-900">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
              {service.category}
            </span>
            <span className="text-xs font-semibold text-ink-soft dark:text-slate-400">
              <i className="fa-regular fa-clock ml-1" />
              {service.deliveryDays} أيام
            </span>
          </div>
          <button
            type="button"
            aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
            onClick={() => onToggleFavorite(service.id)}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
              isFavorite
                ? 'border-red-500 bg-red-50 text-red-600 dark:bg-red-950/40'
                : 'border-gray-200 bg-white text-ink-soft hover:border-red-300 hover:text-red-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <i className={`${isFavorite ? 'fa-solid' : 'fa-regular'} fa-heart text-sm`} />
          </button>
        </div>

        <h3 className="text-lg font-extrabold text-ink dark:text-white">
          {service.title}
        </h3>
        <p className="mt-1 text-sm text-ink-soft dark:text-slate-300">
          {service.description}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-amber-500">
          <span>{renderStars(service.rating)}</span>
          <span className="text-ink-soft dark:text-slate-400">
            {service.rating.toFixed(1)} ({service.reviewsCount} تقييم)
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2 text-xs text-ink-soft dark:text-slate-400">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-light font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
            ب
          </span>
          <span>مقدم الخدمة:</span>
          <span className="font-bold text-ink dark:text-slate-200">
            {service.sellerName}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-gray-100 pt-4 dark:border-slate-800">
        <span className="text-sm font-extrabold text-primary-dark dark:text-emerald-400">
          يبدأ من {service.priceEgp.toLocaleString('ar-EG')} ج.م
        </span>
        <button
          type="button"
          onClick={() => onOpenService(service)}
          className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white transition hover:bg-primary-dark"
        >
          عرض الخدمة
        </button>
      </div>
    </article>
  );
}
