import { useState, type FormEvent } from 'react';
import {
  APK_DOWNLOAD_URL,
  BARBER_SALONS,
  CATEGORIES,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_REQUESTS,
} from '../../data/marketplaceData';
import type {
  AppRoute,
  AuthUser,
  BarberSalon,
  CommunityPost,
  ServiceCategory,
  ServiceItem,
  ServiceRequestItem,
  SupportTicket,
} from '../../types/marketplace';

function SubPageHeader({
  title,
  subtitle,
  onBack,
}: {
  title: string;
  subtitle: string;
  onBack: () => void;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4 dark:border-slate-800">
      <div>
        <h1 className="text-xl font-extrabold text-ink dark:text-white sm:text-2xl">
          {title}
        </h1>
        <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">{subtitle}</p>
      </div>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-bold text-ink transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <i className="fa-solid fa-arrow-right" />
        العودة للرئيسية
      </button>
    </div>
  );
}

const fieldCls =
  'h-11 w-full rounded-xl border border-gray-200 bg-canvas px-3.5 text-sm text-ink outline-none focus:border-primary focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

const textareaCls =
  'w-full rounded-xl border border-gray-200 bg-canvas p-3.5 text-sm text-ink outline-none focus:border-primary focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

export function ServiceDetailPage({
  service,
  onAddToCart,
  onBack,
}: {
  service: ServiceItem | null;
  onAddToCart: (service: ServiceItem) => void;
  onBack: () => void;
}) {
  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <SubPageHeader title="تفاصيل الخدمة" subtitle="الخدمة غير موجودة" onBack={onBack} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <SubPageHeader
        title={service.title}
        subtitle={`التصنيف: ${service.category} • مقدم الخدمة: ${service.sellerName}`}
        onBack={onBack}
      />
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-base leading-relaxed text-ink dark:text-slate-200">
          {service.description}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-ink-soft dark:text-slate-400">
          <span>
            <i className="fa-regular fa-clock ml-1 text-primary" />
            مدة التسليم: {service.deliveryDays} أيام
          </span>
          <span>
            <i className="fa-solid fa-star ml-1 text-amber-500" />
            التقييم: {service.rating.toFixed(1)} ({service.reviewsCount} تقييم)
          </span>
          <span className="font-extrabold text-primary-dark dark:text-emerald-400">
            يبدأ من {service.priceEgp.toLocaleString('ar-EG')} ج.م
          </span>
        </div>
        <div className="mt-6">
          <button
            type="button"
            onClick={() => onAddToCart(service)}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary-dark"
          >
            <i className="fa-solid fa-cart-plus" />
            أضف إلى السلة
          </button>
        </div>
      </div>
    </div>
  );
}

export function CartPage({
  items,
  onRemove,
  onClear,
  onBack,
}: {
  items: ServiceItem[];
  onRemove: (index: number) => void;
  onClear: () => void;
  onBack: () => void;
}) {
  const [ordered, setOrdered] = useState(false);
  const total = items.reduce((sum, item) => sum + item.priceEgp, 0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <SubPageHeader
        title="🛒 سلة الخدمات"
        subtitle="احتفظ بالخدمات التي تريد العودة إليها قبل الشراء."
        onBack={onBack}
      />

      {ordered && (
        <div className="mb-6 flex items-center gap-2 rounded-2xl border border-primary/30 bg-primary-light p-4 text-sm font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
          <i className="fa-solid fa-circle-check" />
          تم تأكيد طلبك بنجاح!
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center text-sm text-ink-soft dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          السلة فارغة حاليًا.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <h3 className="font-extrabold text-ink dark:text-white">{item.title}</h3>
                <p className="text-xs text-ink-soft dark:text-slate-400">{item.description}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold text-primary-dark dark:text-emerald-400">
                  {item.priceEgp.toLocaleString('ar-EG')} ج.م
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(idx)}
                  aria-label="حذف"
                  className="text-red-500 hover:text-red-700"
                >
                  <i className="fa-solid fa-trash" />
                </button>
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
            <span className="text-lg font-extrabold text-ink dark:text-white">
              الإجمالي: {total.toLocaleString('ar-EG')} ج.م
            </span>
            <button
              type="button"
              onClick={() => {
                onClear();
                setOrdered(true);
              }}
              className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              إتمام الطلب
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function BarbersPage({
  user,
  onNavigate,
}: {
  user: AuthUser | null;
  onNavigate: (route: AppRoute, options?: { redirectAfterLogin?: AppRoute }) => void;
}) {
  const [search, setSearch] = useState('');
  const [selectedSalon, setSelectedSalon] = useState<BarberSalon | null>(null);
  const [selectedService, setSelectedService] = useState('');
  const [selectedBarber, setSelectedBarber] = useState('');
  const [bookingDay, setBookingDay] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [clientName, setClientName] = useState(user?.name ?? '');
  const [clientPhone, setClientPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('الدفع في الصالون');
  const [confirmedMsg, setConfirmedMsg] = useState('');

  const filteredSalons = BARBER_SALONS.filter(
    (s) =>
      !search.trim() ||
      s.name.includes(search.trim()) ||
      s.city.includes(search.trim())
  );

  const openBooking = (salon: BarberSalon) => {
    setSelectedSalon(salon);
    setSelectedService(salon.services[0]);
    setSelectedBarber(salon.barbers[0]);
    setSelectedSlot(salon.slots[0]);
    setConfirmedMsg('');
  };

  const handleConfirm = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSalon || !clientName.trim() || !clientPhone.trim()) return;
    setConfirmedMsg(
      `تم تأكيد الحجز ✅ في صالون ${selectedSalon.name} (${selectedSlot}) - ${selectedService}`
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
      <div className="mb-8 rounded-3xl border border-primary/20 bg-gradient-to-l from-primary-light to-white p-6 text-center shadow-sm dark:from-slate-900 dark:to-slate-900 sm:p-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-sm">
          <i className="fa-solid fa-scissors text-xl" />
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-ink dark:text-white sm:text-3xl">
          احجز حلاقتك من غير انتظار
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-soft dark:text-slate-300 sm:text-base">
          اختار صالون الحلاقة، الخدمة، الحلاق، والوقت المناسب. الموعد بيتقفل تلقائيًا بمجرد نجاح الحجز.
        </p>
        <a
          href="#salons-list"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
        >
          استكشف الصالونات
        </a>
      </div>

      <div id="salons-list" className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-xl font-extrabold text-ink dark:text-white sm:text-2xl">
          صالونات الحلاقة الرجالي
        </h2>
        <div className="relative w-full sm:w-80">
          <i className="fa-solid fa-magnifying-glass pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="بحث بالاسم أو المدينة (مثال: دمنهور)"
            className={`${fieldCls} pr-10 bg-white dark:bg-slate-900`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filteredSalons.map((salon) => (
          <div
            key={salon.id}
            className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-card dark:border-slate-800 dark:bg-slate-900"
          >
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
                  <i className="fa-solid fa-location-dot" />
                  {salon.city}
                </span>
                <span className="text-xs font-semibold text-ink-soft dark:text-slate-400">
                  <i className="fa-regular fa-clock ml-1 text-primary" />
                  {salon.hours}
                </span>
              </div>
              <h3 className="text-xl font-extrabold text-ink dark:text-white">{salon.name}</h3>
              <p className="mt-1 text-xs text-ink-soft dark:text-slate-400">
                <i className="fa-solid fa-phone ml-1 text-primary" />
                {salon.phone}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBooking(salon)}
              className="mt-5 w-full rounded-xl bg-primary py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              اختار واحجز
            </button>
          </div>
        ))}
      </div>

      {selectedSalon && (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h3 className="text-xl font-extrabold text-ink dark:text-white">
            احجز موعدك — {selectedSalon.name} ({selectedSalon.city})
          </h3>

          {confirmedMsg && (
            <div className="mt-4 rounded-xl border border-primary/30 bg-primary-light p-3.5 text-sm font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
              {confirmedMsg}
            </div>
          )}

          <form onSubmit={handleConfirm} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
                الخدمة
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className={fieldCls}
              >
                {selectedSalon.services.map((srv) => (
                  <option key={srv} value={srv}>
                    {srv}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
                الحلاق
              </label>
              <select
                value={selectedBarber}
                onChange={(e) => setSelectedBarber(e.target.value)}
                className={fieldCls}
              >
                {selectedSalon.barbers.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
                اليوم
              </label>
              <input
                type="date"
                required
                value={bookingDay}
                onChange={(e) => setBookingDay(e.target.value)}
                className={fieldCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
                المواعيد المتاحة
              </label>
              <select
                value={selectedSlot}
                onChange={(e) => setSelectedSlot(e.target.value)}
                className={fieldCls}
              >
                {selectedSalon.slots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
                اسم العميل
              </label>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="اكتب اسمك"
                className={fieldCls}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
                رقم الهاتف
              </label>
              <input
                type="tel"
                required
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="010xxxxxxxx"
                className={fieldCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
                طريقة الدفع
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className={fieldCls}
              >
                <option value="الدفع في الصالون">الدفع في الصالون</option>
                <option value="الدفع أونلاين" disabled={!user}>
                  الدفع أونلاين {user ? '' : '(سجّل الدخول أولًا)'}
                </option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-white transition hover:bg-primary-dark"
              >
                أكد الحجز
              </button>
            </div>
          </form>
        </div>
      )}

      {!user && (
        <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-lg font-extrabold text-ink dark:text-white">
            عندك صالون؟ أو عايز تتابع حجوزاتك؟
          </h3>
          <p className="mt-1 text-sm text-ink-soft dark:text-slate-400">
            سجّل دخولك لإتمام الحجز أو إضافة صالون وإدارة مواعيده.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/login', { redirectAfterLogin: '/barbers' })}
            className="mt-4 rounded-xl border-2 border-primary px-5 py-2 text-sm font-bold text-primary transition hover:bg-primary hover:text-white"
          >
            دخول / تسجيل
          </button>
        </div>
      )}
    </div>
  );
}

export function DownloadPage({ onBack }: { onBack: () => void }) {
  const steps = [
    'اضغط على زر «تنزيل تطبيق العوامي» لبدء تحميل ملف APK.',
    'افتح الملف بعد اكتمال التحميل من شريط الإشعارات أو مجلد التنزيلات.',
    'اسمح بالتثبيت من مصادر غير معروفة إذا طلب جهازك ذلك.',
    'أكمل التثبيت وافتح تطبيق ElaWamy.',
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-primary-light px-3.5 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
          <i className="fa-brands fa-android text-base" />
          تطبيق العوامي لأجهزة Android
        </span>
        <h1 className="mt-4 text-2xl font-extrabold text-ink dark:text-white sm:text-3xl">
          حمّل تطبيق العوامي
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-slate-300 sm:text-base">
          استخدم العوامي من هاتفك للوصول إلى سوق الخدمات الرقمية ومتابعة تجربتك بسهولة.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-gray-100 bg-canvas p-4 dark:border-slate-800 dark:bg-slate-800/60 sm:grid-cols-3">
          <div>
            <span className="text-xs text-ink-soft dark:text-slate-400">النظام</span>
            <p className="font-bold text-ink dark:text-white">نظام Android</p>
          </div>
          <div>
            <span className="text-xs text-ink-soft dark:text-slate-400">الصيغة</span>
            <p className="font-bold text-ink dark:text-white">ملف APK</p>
          </div>
          <div>
            <span className="text-xs text-ink-soft dark:text-slate-400">الحجم</span>
            <p className="font-bold text-ink dark:text-white">الحجم التقريبي: 66 ميجابايت</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={APK_DOWNLOAD_URL}
            download="elawamy-android.apk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark"
          >
            <i className="fa-solid fa-download" />
            تنزيل تطبيق العوامي
          </a>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-ink transition hover:border-primary hover:text-primary dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <i className="fa-solid fa-arrow-right" />
            العودة إلى موقع العوامي
          </button>
        </div>

        <div className="mt-8 border-t border-gray-100 pt-6 dark:border-slate-800">
          <h2 className="text-lg font-extrabold text-ink dark:text-white">طريقة التثبيت</h2>
          <ol className="mt-3 space-y-2.5 text-sm text-ink-soft dark:text-slate-300">
            {steps.map((s, idx) => (
              <li key={s} className="flex items-start gap-2.5">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
                  {idx + 1}
                </span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300">
            تنبيه: هذا الملف للتثبيت المباشر (APK) وليس عبر متجر Google Play.
          </p>
        </div>
      </div>
    </div>
  );
}

export function SupportPage({
  user,
  onNavigate,
}: {
  user: AuthUser | null;
  onNavigate: (route: AppRoute, options?: { redirectAfterLogin?: AppRoute }) => void;
}) {
  const [issueType, setIssueType] = useState('الحساب');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [tickets, setTickets] = useState<SupportTicket[]>([]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!user || !title.trim() || !details.trim()) return;
    setTickets((prev) => [
      {
        id: `t-${Date.now()}`,
        issueType,
        title: title.trim(),
        details: details.trim(),
        status: 'قيد المراجعة',
        createdAt: 'الآن',
      },
      ...prev,
    ]);
    setTitle('');
    setDetails('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <SubPageHeader
        title="الدعم الفني"
        subtitle="لو عندك مشكلة أو استفسار، افتح تذكرة وسنساعدك."
        onBack={() => onNavigate('/')}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900"
        >
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              نوع المشكلة
            </label>
            <select
              value={issueType}
              onChange={(e) => setIssueType(e.target.value)}
              className={fieldCls}
            >
              <option value="الحساب">الحساب</option>
              <option value="طلب أو خدمة">طلب أو خدمة</option>
              <option value="الدفع">الدفع</option>
              <option value="مشكلة تقنية">مشكلة تقنية</option>
              <option value="أخرى">أخرى</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              عنوان المشكلة
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="اكتب عنوانًا مختصرًا"
              className={fieldCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              شرح المشكلة
            </label>
            <textarea
              rows={4}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="اشرح التفاصيل هنا..."
              className={textareaCls}
            />
          </div>

          {!user ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300">
              يجب تسجيل الدخول أولًا لاستخدام الدعم الفني.{' '}
              <button
                type="button"
                onClick={() => onNavigate('/login', { redirectAfterLogin: '/support' })}
                className="font-bold text-primary underline"
              >
                تسجيل الدخول
              </button>
            </div>
          ) : (
            <button
              type="submit"
              className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-white transition hover:bg-primary-dark"
            >
              إرسال التذكرة
            </button>
          )}
        </form>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-extrabold text-ink dark:text-white">تذاكري</h2>
          {!user ? (
            <p className="mt-3 text-sm text-ink-soft dark:text-slate-400">
              سجّل الدخول لعرض تذاكر الدعم.
            </p>
          ) : tickets.length === 0 ? (
            <p className="mt-3 text-sm text-ink-soft dark:text-slate-400">
              لا توجد تذاكر دعم مفتوحة حاليًا.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-gray-100 bg-canvas p-3.5 dark:border-slate-800 dark:bg-slate-800"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-primary-dark dark:text-emerald-300">
                      {t.issueType}
                    </span>
                    <span className="text-ink-soft dark:text-slate-400">{t.status}</span>
                  </div>
                  <h3 className="mt-1 font-bold text-ink dark:text-white">{t.title}</h3>
                  <p className="mt-0.5 text-xs text-ink-soft dark:text-slate-300">{t.details}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function CommunityPage({ onBack }: { onBack: () => void }) {
  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_COMMUNITY_POSTS);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    setPosts((prev) => [
      {
        id: `post-${Date.now()}`,
        title: title.trim(),
        content: content.trim(),
        author: 'عضو ElaWamy',
        date: 'الآن',
      },
      ...prev,
    ]);
    setTitle('');
    setContent('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <SubPageHeader
        title="👥 مجتمع ElaWamy"
        subtitle="شارك نصيحة أو خبرة أو سؤالًا مع المجتمع"
        onBack={onBack}
      />

      <form
        onSubmit={handlePublish}
        className="mb-6 space-y-3 rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900"
      >
        <input
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="عنوان المنشور"
          className={fieldCls}
        />
        <textarea
          rows={3}
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="شارك نصيحة أو خبرة أو سؤالًا"
          className={textareaCls}
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
          >
            نشر
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between text-xs text-ink-soft dark:text-slate-400">
              <span className="font-bold text-primary-dark dark:text-emerald-300">
                {post.author}
              </span>
              <span>{post.date}</span>
            </div>
            <h3 className="mt-1.5 text-base font-extrabold text-ink dark:text-white">
              {post.title}
            </h3>
            <p className="mt-1 text-sm text-ink-soft dark:text-slate-300">{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServiceRequestsPage({
  user,
  onNavigate,
}: {
  user: AuthUser | null;
  onNavigate: (route: AppRoute, options?: { redirectAfterLogin?: AppRoute }) => void;
}) {
  const [requests, setRequests] = useState<ServiceRequestItem[]>(INITIAL_REQUESTS);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('برمجة');
  const [maxBudget, setMaxBudget] = useState('500');
  const [maxDays, setMaxDays] = useState('5');
  const [details, setDetails] = useState('');

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !details.trim()) return;
    setRequests((prev) => [
      {
        id: `req-${Date.now()}`,
        title: title.trim(),
        category,
        maxBudgetEgp: Number(maxBudget) || 500,
        maxDays: Number(maxDays) || 5,
        details: details.trim(),
        createdAt: 'الآن',
      },
      ...prev,
    ]);
    setTitle('');
    setDetails('');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <SubPageHeader
        title="📌 طلبات الخدمات غير الموجودة"
        subtitle="اطلب ما تحتاجه واستقبل عروض البائعين"
        onBack={() => onNavigate('/')}
      />

      <form
        onSubmit={handlePublish}
        className="mb-8 space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              ما الخدمة التي تبحث عنها؟
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثال: برمجة تطبيق متجر"
              className={fieldCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              التصنيف
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ServiceCategory)}
              className={fieldCls}
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              أعلى ميزانية (ج.م)
            </label>
            <input
              type="number"
              min={10}
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              className={fieldCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              أقصى مدة بالأيام
            </label>
            <input
              type="number"
              min={1}
              value={maxDays}
              onChange={(e) => setMaxDays(e.target.value)}
              className={fieldCls}
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
            اشرح ما تحتاجه
          </label>
          <textarea
            rows={3}
            required
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="اكتب تفاصيل الخدمة المطلوبة..."
            className={textareaCls}
          />
        </div>

        <button
          type="submit"
          className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary-dark"
        >
          نشر طلب
        </button>
      </form>

      <h2 className="mb-4 text-xl font-extrabold text-ink dark:text-white">الطلبات المفتوحة</h2>
      {!user ? (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm font-semibold text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-300">
          سجّل الدخول لعرض الطلبات المفتوحة والتقديم عليها.{' '}
          <button
            type="button"
            onClick={() => onNavigate('/login', { redirectAfterLogin: '/service-requests' })}
            className="font-bold text-primary underline"
          >
            دخول / تسجيل
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-extrabold text-ink dark:text-white">{req.title}</h3>
                <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
                  أعلى ميزانية: {req.maxBudgetEgp.toLocaleString('ar-EG')} ج.م • {req.maxDays} أيام
                </span>
              </div>
              <p className="mt-1.5 text-sm text-ink-soft dark:text-slate-300">{req.details}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function AddServicePage({
  user,
  onAddService,
  onBack,
}: {
  user: AuthUser;
  onAddService: (service: ServiceItem) => void;
  onBack: () => void;
}) {
  const [title, setTitle] = useState(user.name);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ServiceCategory>('برمجة');
  const [priceEgp, setPriceEgp] = useState('150');
  const [deliveryDays, setDeliveryDays] = useState('3');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    onAddService({
      id: `srv-${Date.now()}`,
      title: title.trim() || user.name,
      description: description.trim(),
      category,
      deliveryDays: Number(deliveryDays) || 3,
      rating: 0,
      reviewsCount: 0,
      priceEgp: Number(priceEgp) || 50,
      sellerName: user.name,
      sellerId: 'local-user',
      createdAt: new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <SubPageHeader
        title="أضف خدمة"
        subtitle="اعرض مهارتك للعملاء على ElaWamy"
        onBack={onBack}
      />
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900"
      >
        <div>
          <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
            اسم البائع / العنوان
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={fieldCls}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
            وصف الخدمة
          </label>
          <input
            type="text"
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="مثال: تصميم شعار احترافي"
            className={fieldCls}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              التصنيف
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ServiceCategory)}
              className={fieldCls}
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              السعر (ج.م)
            </label>
            <input
              type="number"
              min={10}
              value={priceEgp}
              onChange={(e) => setPriceEgp(e.target.value)}
              className={fieldCls}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-ink dark:text-slate-200">
              مدة التسليم (أيام)
            </label>
            <input
              type="number"
              min={1}
              value={deliveryDays}
              onChange={(e) => setDeliveryDays(e.target.value)}
              className={fieldCls}
            />
          </div>
        </div>
        <button
          type="submit"
          className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-white transition hover:bg-primary-dark"
        >
          نشر الخدمة
        </button>
      </form>
    </div>
  );
}

export function MessagesPage({ onBack }: { onBack: () => void }) {
  const [chats, setChats] = useState([
    { id: 1, sender: 'أحمد محمد', text: 'مرحبًا، متاح لتنفيذ طلبك خلال 3 أيام.' },
    { id: 2, sender: 'محمد العوامي', text: 'تم استلام تفاصيل الموقع الجديد.' },
  ]);
  const [reply, setReply] = useState('');

  const sendReply = (e: FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setChats((prev) => [...prev, { id: Date.now(), sender: 'أنت', text: reply.trim() }]);
    setReply('');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <SubPageHeader
        title="الرسائل"
        subtitle="تواصل مباشر مع مقدمي الخدمات"
        onBack={onBack}
      />
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-3">
          {chats.map((c) => (
            <div
              key={c.id}
              className="flex items-start gap-3 rounded-xl border border-gray-100 bg-canvas p-3.5 dark:border-slate-800 dark:bg-slate-800"
            >
              <i className="fa-solid fa-message mt-1 text-primary" />
              <div>
                <p className="text-xs font-extrabold text-ink dark:text-white">{c.sender}</p>
                <p className="text-sm text-ink-soft dark:text-slate-300">{c.text}</p>
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={sendReply} className="mt-4 flex gap-2">
          <input
            type="text"
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="اكتب رسالتك..."
            className={`${fieldCls} flex-1`}
          />
          <button
            type="submit"
            className="rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark"
          >
            إرسال
          </button>
        </form>
      </div>
    </div>
  );
}

export function OffersPage({
  services,
  onOpenService,
  onBack,
}: {
  services: ServiceItem[];
  onOpenService: (service: ServiceItem) => void;
  onBack: () => void;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <SubPageHeader
        title="العروض"
        subtitle="أفضل العروض والخصومات المتاحة على الخدمات"
        onBack={onBack}
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="rounded-2xl border border-primary/25 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
              <i className="fa-solid fa-tag" /> خصم 15%
            </span>
            <h3 className="mt-3 text-lg font-extrabold text-ink dark:text-white">{srv.title}</h3>
            <p className="mt-1 text-sm text-ink-soft dark:text-slate-300">{srv.description}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm font-extrabold text-primary-dark dark:text-emerald-400">
                {Math.round(srv.priceEgp * 0.85).toLocaleString('ar-EG')} ج.م
              </span>
              <button
                type="button"
                onClick={() => onOpenService(srv)}
                className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white hover:bg-primary-dark"
              >
                عرض الخدمة
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GenericSectionPage({
  route,
  onBack,
}: {
  route: '/orders' | '/profile' | '/favorites' | '/seller-dashboard' | '/creator';
  onBack: () => void;
}) {
  const map: Record<typeof route, { title: string; subtitle: string; body: string }> = {
    '/orders': {
      title: 'الطلبات',
      subtitle: 'متابعة حالة طلباتك',
      body: 'جميع طلباتك الحالية والمكتملة تظهر هنا.',
    },
    '/profile': {
      title: 'حسابي',
      subtitle: 'إدارة الحساب الشخصي',
      body: 'أهلاً بك في ملفك الشخصي على ElaWamy.',
    },
    '/favorites': {
      title: 'المفضلة ♥',
      subtitle: 'الخدمات المحفوظة',
      body: 'ارجع إلى خدماتك المفضلة في أي وقت.',
    },
    '/seller-dashboard': {
      title: 'لوحة البائع',
      subtitle: 'إدارة خدماتك وطلباتك',
      body: 'راقب أداء خدماتك وطلبات العملاء.',
    },
    '/creator': {
      title: 'من عمل الموقع',
      subtitle: 'ElaWamy | سوق الخدمات الرقمية العربية',
      body: 'مبني بـ React + Vite + TypeScript + Tailwind CSS + Three.js + FontAwesome.',
    },
  };
  const meta = map[route];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <SubPageHeader title={meta.title} subtitle={meta.subtitle} onBack={onBack} />
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-ink-soft dark:text-slate-300">{meta.body}</p>
      </div>
    </div>
  );
}
