const TRUST_ITEMS = [
  {
    iconClass: 'fa-solid fa-bag-shopping',
    title: 'خدمات متنوعة',
    description: 'اكتشف مهارات وخدمات من مجالات مختلفة',
  },
  {
    iconClass: 'fa-solid fa-wallet',
    title: 'أسعار واضحة',
    description: 'اعرف السعر ومدة التسليم قبل الطلب',
  },
  {
    iconClass: 'fa-solid fa-lock',
    title: 'تجربة سهلة',
    description: 'ابحث واطلب وتابع طلبك من مكان واحد',
  },
];

export function TrustBar() {
  return (
    <section className="py-6 sm:py-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 md:grid-cols-3">
        {TRUST_ITEMS.map((item) => (
          <div
            key={item.title}
            className="flex items-start gap-3.5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-light text-lg text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
              <i className={item.iconClass} />
            </span>
            <div>
              <h3 className="text-base font-extrabold text-ink dark:text-white">
                {item.title}
              </h3>
              <p className="mt-0.5 text-sm text-ink-soft dark:text-slate-400">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
