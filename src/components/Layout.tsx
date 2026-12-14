import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  Home,
  Languages,
  LogIn,
  LogOut,
  Menu,
  PhoneCall,
  Plus,
  ShieldCheck,
  Store,
  UserCircle2,
  Wrench,
  X,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { QuickPostLauncherModal } from './ActionModals';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { lang, toggleLang, t, user, isAdmin, logout, toast } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/jobs', label: t.nav.jobs },
    { to: '/businesses', label: t.nav.businesses },
    { to: '/services', label: t.nav.services },
    { to: '/marketplace', label: t.nav.marketplace },
    { to: '/rentals', label: t.nav.rentals },
    { to: '/town-updates', label: t.nav.townUpdates },
  ];

  const handlePrimaryCta = () => {
    if (!user) {
      navigate('/login');
    } else {
      setPostModalOpen(true);
    }
  };

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] pb-16 md:pb-0">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 h-14 md:h-16 bg-[#0F172A]/95 backdrop-blur-md border-b border-slate-800 text-white">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 lg:gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] rounded-lg"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#F97316] to-[#EA580C] flex items-center justify-center text-white font-display font-extrabold text-sm shadow-sm">
              TC
            </span>
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white">
              {t.brandName}
            </span>
          </Link>

          {/* Zone 2: Clean Typography Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-300"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 ${
                    isActive
                      ? 'text-white border-[#F97316]'
                      : 'text-slate-300 border-transparent hover:text-white hover:border-slate-500'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Language Toggle + Primary Action */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Switch language between English and Tamil"
              className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Languages className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
              <span>{lang === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="hidden sm:inline-flex items-center gap-1.5 px-2.5 min-h-[38px] text-xs font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
                  title={t.nav.dashboard}
                >
                  <UserCircle2 className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                  <span className="max-w-[90px] truncate">{user.displayName?.split(' ')[0] || t.nav.dashboard}</span>
                </Link>

                {isAdmin && (
                  <Link
                    to="/admin"
                    className="hidden xl:inline-flex items-center gap-1 px-2 min-h-[38px] text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>{t.nav.admin}</span>
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handlePrimaryCta}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-lg bg-[#EA580C] hover:bg-[#F97316] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>{t.nav.postAd}</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg border border-slate-700 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  title={t.nav.logout}
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden md:inline">{t.nav.logout}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 min-h-[38px] sm:min-h-[40px] rounded-lg bg-[#EA580C] hover:bg-[#F97316] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span className="sm:hidden">{t.nav.login}</span>
                <span className="hidden sm:inline">{t.nav.loginPost}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between px-5 py-4 bg-[#0F172A] text-white">
                <div>
                  <div className="font-display font-bold text-base">{t.brandName}</div>
                  <div className="text-xs text-slate-300">{t.brandTagline}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-200 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 border-b border-slate-200 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handlePrimaryCta();
                  }}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  {user ? <Plus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                  <span>{user ? t.nav.postAd : t.nav.loginPost}</span>
                </button>
              </div>

              <nav className="p-3 flex flex-col gap-0.5">
                {[
                  ...navItems,
                  { to: '/lost-found', label: t.nav.lostFound },
                  { to: '/emergency', label: t.nav.emergency },
                  { to: '/dashboard', label: t.nav.dashboard },
                  ...(isAdmin ? [{ to: '/admin', label: t.nav.admin }] : []),
                ].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `min-h-[44px] px-3.5 rounded-xl flex items-center text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-orange-50 text-[#EA580C] font-semibold'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="p-4 border-t border-slate-200 space-y-3">
              {user ? (
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0F172A] truncate">{user.displayName}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-red-600 cursor-pointer shrink-0"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.nav.logout}</span>
                  </button>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  {lang === 'ta'
                    ? 'துறையூர் மக்களின் தினசரி இணைப்பு.'
                    : 'Built for Thuraiyur town & surrounding villages.'}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="font-display font-bold text-lg text-white">
              {t.brandName} · <span className="text-[#F97316] font-semibold">{t.brandTagline}</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              {lang === 'ta'
                ? 'துறையூர், பெருமாள் மலை, கூலிப்பட்டி, பச்சைமலை, உப்பிலியபுரம் மற்றும் சுற்றுப்புற கிராம மக்களுக்கான தினசரி தகவல் மற்றும் சேவை தளம்.'
                : 'Hyperlocal daily utility hub serving Thuraiyur town, Perumal Malai, Koolipatti, Pachaimalai foothills, Uppiliyapuram, Sobanapuram, and surrounding villages in Tiruchirappalli district.'}
            </p>
            <p className="text-xs text-slate-500">
              Thuraiyur – 621010, Tiruchirappalli District, Tamil Nadu
            </p>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-white">
              {lang === 'ta' ? 'முக்கிய பிரிவுகள்' : 'Town Directory'}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/jobs" className="hover:text-white transition-colors">{t.nav.jobs}</Link></li>
              <li><Link to="/businesses" className="hover:text-white transition-colors">{t.nav.businesses}</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">{t.nav.services}</Link></li>
              <li><Link to="/town-updates" className="hover:text-white transition-colors">{t.nav.townUpdates}</Link></li>
              <li><Link to="/emergency" className="hover:text-white transition-colors">{t.nav.emergency}</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm font-semibold text-white">
              {lang === 'ta' ? 'சமூக சேவைகள்' : 'Community & Account'}
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link to="/marketplace" className="hover:text-white transition-colors">{t.nav.marketplace}</Link></li>
              <li><Link to="/rentals" className="hover:text-white transition-colors">{t.nav.rentals}</Link></li>
              <li><Link to="/lost-found" className="hover:text-white transition-colors">{t.nav.lostFound}</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">{t.nav.dashboard}</Link></li>
              {!user && (
                <li><Link to="/login" className="hover:text-white transition-colors">{t.nav.login}</Link></li>
              )}
              {isAdmin && (
                <li><Link to="/admin" className="text-amber-300 hover:text-amber-200 transition-colors">{t.nav.admin}</Link></li>
              )}
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800/80 py-4 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>© {new Date().getFullYear()} Thuraiyur Connect (நம்ம ஊர் இணைப்பு)</span>
            <span>
              {lang === 'ta'
                ? 'அவசர உதவி: 108 ஆம்புலன்ஸ் · 100 காவல் · 101 தீயணைப்பு'
                : 'Emergency Helplines: 108 Ambulance · 100 Police · 101 Fire · 1912 EB'}
            </span>
          </div>
        </div>
      </footer>

      {/* Mobile Compact Bottom Navigation Bar (Thumb Zone) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-5 items-center"
      >
        {[
          { to: '/', label: t.nav.home, icon: Home },
          { to: '/jobs', label: t.nav.jobs, icon: Briefcase },
          { to: '/businesses', label: t.nav.businesses, icon: Store },
          { to: '/services', label: t.nav.services, icon: Wrench },
          { to: '/emergency', label: 'SOS', icon: PhoneCall, isSos: true },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = tab.to === '/' ? location.pathname === '/' : location.pathname.startsWith(tab.to);
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className={`flex flex-col items-center justify-center h-full transition-colors ${
                tab.isSos
                  ? active
                    ? 'text-red-700 font-bold'
                    : 'text-red-600'
                  : active
                    ? 'text-[#EA580C] font-semibold'
                    : 'text-slate-500 hover:text-[#0F172A]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] mt-0.5 leading-none truncate max-w-[60px]">{tab.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Toast Feedback Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-18 md:bottom-6 right-4 z-50 max-w-sm px-4 py-3 rounded-xl shadow-lg border text-sm font-medium flex items-center gap-3 ${
            toast.tone === 'error'
              ? 'bg-red-50 border-red-200 text-red-900'
              : toast.tone === 'info'
                ? 'bg-[#0F172A] border-slate-700 text-white'
                : 'bg-emerald-950 border-emerald-800 text-emerald-50'
          }`}
        >
          <span>{toast.message}</span>
        </div>
      )}

      {/* Quick Post Ad Launcher Modal */}
      {postModalOpen && (
        <QuickPostLauncherModal onClose={() => setPostModalOpen(false)} />
      )}
    </div>
  );
}

// Re-export Building2 unused warning check avoided by using it in QuickPost if needed
export { Building2 };
