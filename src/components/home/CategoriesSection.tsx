import { CATEGORIES } from '../../data/marketplaceData';
import type { ServiceCategory } from '../../types/marketplace';

interface CategoriesSectionProps {
  selectedCategory: ServiceCategory | 'all';
  onSelectCategory: (category: ServiceCategory) => void;
}

export function CategoriesSection({
  selectedCategory,
  onSelectCategory,
}: CategoriesSectionProps) {
  return (
    <section className="py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-5">
          <h2 className="text-xl font-extrabold text-ink dark:text-white sm:text-2xl">
            تصفح حسب المجال
          </h2>
          <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">
            اختر المجال الذي تبحث عنه
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`group flex flex-col items-center gap-2.5 rounded-2xl border p-4 text-center transition ${
                  isActive
                    ? 'border-primary bg-primary-light shadow-card dark:bg-primary/20'
                    : 'border-gray-200 bg-white hover:-translate-y-0.5 hover:border-primary hover:shadow-card dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-lg text-primary-dark transition group-hover:scale-110 dark:bg-primary/20 dark:text-emerald-300">
                  <i className={category.iconClass} />
                </span>
                <span className="text-xs font-bold text-ink dark:text-slate-200 sm:text-sm">
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
