import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

function GoogleGIcon() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.88-3a7.17 7.17 0 0 1-10.67-3.77H1.39v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.39 14.33a7.2 7.2 0 0 1 0-4.66V6.57H1.39a12 12 0 0 0 0 10.86l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.39 6.57l4 3.1A7.15 7.15 0 0 1 12 4.75Z"
      />
    </svg>
  );
}

interface LoginLocationState {
  from?: string;
}

export function LoginPage() {
  const { t, user, authReady, signInWithGoogle } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);

  const state = (location.state as LoginLocationState | null) || null;
  const rawFrom = state?.from;
  const redirectTarget =
    rawFrom && rawFrom.startsWith('/') && !rawFrom.startsWith('//') && rawFrom !== '/login'
      ? rawFrom
      : '/dashboard';

  useEffect(() => {
    if (authReady && user) {
      navigate(redirectTarget, { replace: true });
    }
  }, [authReady, user, navigate, redirectTarget]);

  const handleGoogleContinue = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const ok = await signInWithGoogle();
      if (ok) {
        navigate(redirectTarget, { replace: true });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-14">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-2 items-stretch">
        {/* Left Visual Panel: Thuraiyur Sunrise Identity */}
        <div className="relative min-h-[260px] lg:min-h-[500px] bg-[#0F172A] text-white flex flex-col justify-between p-6 sm:p-8 lg:p-10 overflow-hidden">
          <img
            src="/assets/aistudio/Hero_section_background_3820cf9d.png"
            alt="Thuraiyur town sunrise archway with Pachaimalai hills"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/75 to-[#0F172A]/50"
          />

          <div className="relative z-10 flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#F97316] to-[#EA580C] flex items-center justify-center text-white font-display font-extrabold text-sm shadow-sm">
              TC
            </span>
            <div>
              <div className="font-display font-bold text-base leading-tight text-white">
                {t.brandName}
              </div>
              <div className="text-xs text-orange-200">{t.brandTagline}</div>
            </div>
          </div>

          <div className="relative z-10 mt-10 lg:mt-0 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight text-white text-balance">
                {t.login.heroHeading}
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed max-w-md">
                {t.login.heroDesc}
              </p>
            </div>

            <ul className="space-y-2.5 pt-2 border-t border-white/15 text-sm text-slate-100">
              {[t.login.benefitPost, t.login.benefitSave, t.login.benefitManage].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Form Panel: Google Login */}
        <div className="p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
          <div className="max-w-sm w-full mx-auto space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0D9488]">
                {t.brandName} · {t.brandTagline}
              </p>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0F172A] tracking-tight text-balance">
                {t.login.title}
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t.login.subtitle}
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleGoogleContinue}
                disabled={submitting || !authReady}
                className="w-full min-h-[50px] px-5 rounded-xl bg-white hover:bg-slate-50 active:scale-[0.99] border border-slate-300 shadow-xs text-[#0F172A] text-sm sm:text-base font-semibold flex items-center justify-center gap-3 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                {submitting ? (
                  <Loader2 className="w-5 h-5 animate-spin text-[#EA580C]" aria-hidden="true" />
                ) : (
                  <GoogleGIcon />
                )}
                <span>{submitting ? t.login.signingIn : t.login.continueWithGoogle}</span>
              </button>

              <p className="text-xs text-slate-500 leading-relaxed flex items-start gap-2 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.login.accountHint}</span>
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#0F172A] transition-colors py-1"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{t.login.backToHome}</span>
              </Link>
              <Link
                to="/emergency"
                className="font-medium text-red-600 hover:text-red-700 transition-colors py-1"
              >
                {t.nav.emergency}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
