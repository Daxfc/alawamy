import { HOW_IT_WORKS_STEPS } from '../../data/marketplaceData';

export function HowItWorksSection() {
  return (
    <section className="py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-6">
          <h2 className="text-xl font-extrabold text-ink dark:text-white sm:text-2xl">
            كيف تعمل ElaWamy؟
          </h2>
          <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">
            خطوات بسيطة للشراء والبيع
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-extrabold text-white">
                {item.step}
              </span>
              <h3 className="text-base font-extrabold text-ink dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft dark:text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
