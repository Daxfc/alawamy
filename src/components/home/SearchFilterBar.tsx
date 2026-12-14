import { CATEGORIES } from '../../data/marketplaceData';
import type { ServiceCategory, ServiceFilters, SortOption } from '../../types/marketplace';

interface SearchFilterBarProps {
  filters: ServiceFilters;
  onUpdateFilter: <K extends keyof ServiceFilters>(
    key: K,
    value: ServiceFilters[K]
  ) => void;
  onReset: () => void;
  heading?: string;
  subheading?: string;
}

export function SearchFilterBar({
  filters,
  onUpdateFilter,
  onReset,
  heading = 'ماذا تحتاج؟',
  subheading = 'ابحث عن الخدمة المناسبة لك',
}: SearchFilterBarProps) {
  const inputClass =
    'h-11 w-full rounded-xl border border-gray-200 bg-canvas px-3.5 text-sm text-ink outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800';

  return (
    <section className="py-4">
      <div className="mx-auto max-w-7xl px-4">
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="text-xl font-extrabold text-ink dark:text-white sm:text-2xl">
            {heading}
          </h2>
          <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">{subheading}</p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <div className="relative sm:col-span-2 lg:col-span-6">
              <i className="fa-solid fa-magnifying-glass pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-400" />
              <input
                type="search"
                className={`${inputClass} pr-10`}
                placeholder="مثال: تصميم شعار، برمجة موقع، ترجمة..."
                value={filters.query}
                onChange={(e) => onUpdateFilter('query', e.target.value)}
              />
            </div>

            <div className="relative">
              <select
                className={`${inputClass} appearance-none pl-10`}
                aria-label="التصنيف"
                value={filters.category}
                onChange={(e) =>
                  onUpdateFilter('category', e.target.value as ServiceCategory | 'all')
                }
              >
                <option value="all">كل التصنيفات</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <i className="fa-solid fa-chevron-down pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-soft dark:text-slate-400" />
            </div>

            <div className="relative">
              <select
                className={`${inputClass} appearance-none pl-10`}
                aria-label="الترتيب"
                value={filters.sortBy}
                onChange={(e) =>
                  onUpdateFilter('sortBy', e.target.value as SortOption)
                }
              >
                <option value="newest">الأحدث</option>
                <option value="rating-desc">الأعلى تقييمًا</option>
                <option value="price-asc">السعر من الأقل للأعلى</option>
                <option value="price-desc">السعر من الأعلى للأقل</option>
                <option value="delivery-asc">الأسرع تسليمًا</option>
              </select>
              <i className="fa-solid fa-chevron-down pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-soft dark:text-slate-400" />
            </div>

            <input
              type="number"
              min={0}
              className={inputClass}
              placeholder="أقل سعر (مثال: 50)"
              value={filters.minPrice}
              onChange={(e) => onUpdateFilter('minPrice', e.target.value)}
            />

            <input
              type="number"
              min={0}
              className={inputClass}
              placeholder="أعلى سعر (مثال: 500)"
              value={filters.maxPrice}
              onChange={(e) => onUpdateFilter('maxPrice', e.target.value)}
            />

            <div className="relative">
              <select
                className={`${inputClass} appearance-none pl-10`}
                aria-label="مدة التسليم"
                value={filters.maxDeliveryDays}
                onChange={(e) => onUpdateFilter('maxDeliveryDays', e.target.value)}
              >
                <option value="">أي مدة</option>
                <option value="1">يوم واحد</option>
                <option value="3">حتى 3 أيام</option>
                <option value="7">حتى أسبوع</option>
                <option value="14">حتى أسبوعين</option>
                <option value="30">حتى 30 يومًا</option>
              </select>
              <i className="fa-solid fa-chevron-down pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-soft dark:text-slate-400" />
            </div>

            <div className="relative">
              <select
                className={`${inputClass} appearance-none pl-10`}
                aria-label="التقييم"
                value={filters.minRating}
                onChange={(e) => onUpdateFilter('minRating', e.target.value)}
              >
                <option value="">أي تقييم</option>
                <option value="4">4 نجوم فأعلى</option>
                <option value="4.5">4.5 نجوم فأعلى</option>
                <option value="5">5 نجوم</option>
              </select>
              <i className="fa-solid fa-chevron-down pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-ink-soft dark:text-slate-400" />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-ink-soft dark:text-slate-400">
              {filters.query ||
              filters.category !== 'all' ||
              filters.minPrice ||
              filters.maxPrice ||
              filters.maxDeliveryDays ||
              filters.minRating
                ? 'تم تطبيق فلاتر البحث'
                : 'بدون فلاتر إضافية'}
            </span>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-ink-soft transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            >
              <i className="fa-solid fa-rotate-left text-xs" />
              مسح الفلاتر
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
