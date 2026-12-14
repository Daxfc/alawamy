import { useState, type FormEvent } from 'react';
import type { AppRoute, AuthUser } from '../../types/marketplace';

interface LoginPageProps {
  redirectTarget?: AppRoute | null;
  onLoginSuccess: (user: AuthUser) => void;
  onBackHome: () => void;
}

export function LoginPage({
  redirectTarget,
  onLoginSuccess,
  onBackHome,
}: LoginPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [displayName, setDisplayName] = useState('');
  const [fullName, setFullName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [payoutMethod, setPayoutMethod] = useState('فودافون كاش');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setResetSent(false);
    if (!email.trim() || !password.trim()) {
      setError('من فضلك أدخل البريد الإلكتروني وكلمة المرور.');
      return;
    }
    if (mode === 'register' && !displayName.trim()) {
      setError('من فضلك أدخل الاسم الظاهر على الموقع.');
      return;
    }
    setError('');
    const nameToUse =
      mode === 'register'
        ? displayName.trim()
        : email.split('@')[0] || 'مستخدم ElaWamy';

    onLoginSuccess({
      name: nameToUse,
      fullName: fullName.trim() || undefined,
      email: email.trim(),
      birthDate: birthDate || undefined,
      payoutMethod: mode === 'register' ? payoutMethod : undefined,
    });
  };

  const handleGoogleAuth = () => {
    onLoginSuccess({
      name: 'مستخدم Google',
      email: 'google.user@elawamy.app',
    });
  };

  const inputClass =
    'h-11 w-full rounded-xl border border-gray-200 bg-canvas px-3.5 text-sm text-ink outline-none transition focus:border-primary focus:bg-white focus:ring-2 focus:ring-primary/15 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

  return (
    <section className="flex min-h-[calc(100vh-160px)] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-card dark:border-slate-800 dark:bg-slate-900">
        <div className="bg-gradient-to-l from-primary to-primary-dark px-6 py-7 text-center text-white">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
            <i className="fa-solid fa-shield-halved text-xl" />
          </div>
          <h1 className="text-2xl font-extrabold">ElaWamy</h1>
          <p className="mt-1 text-sm text-white/90">
            {redirectTarget
              ? 'سجّل دخولك للمتابعة إلى الصفحة المطلوبة'
              : 'سجّل دخولك للوصول إلى حسابك وطلباتك وخدماتك'}
          </p>
        </div>

        <div className="grid grid-cols-2 border-b border-gray-200 bg-canvas p-1.5 dark:border-slate-800 dark:bg-slate-950">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`rounded-xl py-2.5 text-sm font-bold transition ${
              mode === 'login'
                ? 'bg-white text-primary-dark shadow-sm dark:bg-slate-800 dark:text-emerald-300'
                : 'text-ink-soft hover:text-ink dark:text-slate-400'
            }`}
          >
            تسجيل الدخول
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`rounded-xl py-2.5 text-sm font-bold transition ${
              mode === 'register'
                ? 'bg-white text-primary-dark shadow-sm dark:bg-slate-800 dark:text-emerald-300'
                : 'text-ink-soft hover:text-ink dark:text-slate-400'
            }`}
          >
            إنشاء حساب جديد
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300">
              {error}
            </div>
          )}

          {resetSent && (
            <div className="rounded-xl border border-primary/30 bg-primary-light px-3.5 py-2.5 text-xs font-semibold text-primary-dark dark:bg-primary/20 dark:text-emerald-300">
              تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني.
            </div>
          )}

          {mode === 'register' && (
            <>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-ink dark:text-slate-200">
                  الاسم الظاهر على الموقع
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="الاسم الذي يظهر للعملاء"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-ink dark:text-slate-200">
                  الاسم الرباعي الكامل
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="الاسم الرباعي الكامل"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-ink dark:text-slate-200">
                  تاريخ الميلاد (بالتقويم الميلادي)
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-ink dark:text-slate-200">
                  وسيلة الدفع أو استلام الأرباح المفضلة
                </label>
                <select
                  value={payoutMethod}
                  onChange={(e) => setPayoutMethod(e.target.value)}
                  className={inputClass}
                >
                  <option value="فودافون كاش">فودافون كاش</option>
                  <option value="إنستاباي">إنستاباي (InstaPay)</option>
                  <option value="تحويل بنكي">تحويل بنكي</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-bold text-ink dark:text-slate-200">
              البريد الإلكتروني
            </label>
            <div className="relative">
              <i className="fa-regular fa-envelope pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className={`${inputClass} pr-10`}
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-bold text-ink dark:text-slate-200">
                كلمة المرور
              </label>
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() => setResetSent(true)}
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  نسيت كلمة المرور؟
                </button>
              )}
            </div>
            <div className="relative">
              <i className="fa-solid fa-lock pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft dark:text-slate-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="اكتب كلمة المرور"
                className={`${inputClass} pr-10 pl-10`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label="إظهار أو إخفاء كلمة المرور"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft hover:text-ink dark:text-slate-400"
              >
                <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="h-11 w-full rounded-xl bg-primary text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark"
          >
            {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
          </button>

          <div className="relative py-1 text-center text-xs text-ink-soft dark:text-slate-400">
            <span className="bg-white px-2 dark:bg-slate-900">أو</span>
          </div>

          <button
            type="button"
            onClick={handleGoogleAuth}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white text-sm font-bold text-ink transition hover:border-primary hover:bg-canvas dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          >
            <i className="fa-brands fa-google text-primary" />
            <span>المتابعة باستخدام Google</span>
          </button>

          <button
            type="button"
            onClick={onBackHome}
            className="flex w-full items-center justify-center gap-1.5 pt-2 text-xs font-bold text-ink-soft transition hover:text-primary dark:text-slate-400"
          >
            <i className="fa-solid fa-arrow-right" />
            العودة إلى الخدمات
          </button>
        </form>
      </div>
    </section>
  );
}
