import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  Compass,
  MapPin,
  Megaphone,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  Star,
  Store,
  Wrench,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { CURATED_BUS_SCHEDULES, CURATED_EMERGENCY } from '../data/thuraiyurData';
import {
  buildGoogleMapsHref,
  buildTelHref,
  buildWhatsAppHref,
  isBusinessOpenNow,
} from '../lib/contact';

type SearchScope = 'all' | 'jobs' | 'businesses' | 'services' | 'updates' | 'marketplace' | 'rentals';

export function HomePage() {
  const { lang, t, jobs, businesses, services, listings, townUpdates, profile, toggleSaveItem } = useApp();
  const navigate = useNavigate();

  const [queryText, setQueryText] = useState('');
  const [searchScope, setSearchScope] = useState<SearchScope>('all');

  const quickExamples = [
    { label: lang === 'ta' ? 'எலக்ட்ரீஷியன்' : 'Electrician', q: 'Electrician', scope: 'services' as SearchScope },
    { label: lang === 'ta' ? 'அரசு & தனியார் பஸ்' : 'Trichy Bus', q: 'Trichy', scope: 'updates' as SearchScope },
    { label: lang === 'ta' ? 'பள்ளிகள்' : 'Schools', q: 'School', scope: 'businesses' as SearchScope },
    { label: lang === 'ta' ? 'கார் டாக்ஸி' : 'Car Taxi', q: 'Taxi', scope: 'businesses' as SearchScope },
    { label: lang === 'ta' ? 'மெடிக்கல் ஷாப்' : 'Medical Shop', q: 'Medical', scope: 'businesses' as SearchScope },
  ];

  // Instant unified search results across modules
  const instantResults = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    if (q.length < 2) return [];

    const results: { id: string; kind: string; title: string; subtitle: string; to: string }[] = [];

    if (searchScope === 'all' || searchScope === 'jobs') {
      jobs
        .filter(
          (j) =>
            j.title.toLowerCase().includes(q) ||
            j.company.toLowerCase().includes(q) ||
            j.location.toLowerCase().includes(q)
        )
        .slice(0, 3)
        .forEach((j) =>
          results.push({
            id: j.id,
            kind: t.nav.jobs,
            title: j.title,
            subtitle: `${j.company} · ${j.salary}`,
            to: `/jobs?q=${encodeURIComponent(queryText)}`,
          })
        );
    }

    if (searchScope === 'all' || searchScope === 'businesses') {
      businesses
        .filter(
          (b) =>
            b.name.toLowerCase().includes(q) ||
            b.category.toLowerCase().includes(q) ||
            b.address.toLowerCase().includes(q) ||
            b.description.toLowerCase().includes(q)
        )
        .slice(0, 3)
        .forEach((b) =>
          results.push({
            id: b.id,
            kind: t.nav.businesses,
            title: b.name,
            subtitle: `${b.village_area} · ${b.hoursLabel}`,
            to: `/businesses?q=${encodeURIComponent(queryText)}`,
          })
        );
    }

    if (searchScope === 'all' || searchScope === 'services') {
      services
        .filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.skill.toLowerCase().includes(q) ||
            s.description.toLowerCase().includes(q)
        )
        .slice(0, 3)
        .forEach((s) =>
          results.push({
            id: s.id,
            kind: t.nav.services,
            title: s.name,
            subtitle: `${s.serviceArea} · ${s.experienceYears} ${t.services.yrsExp}`,
            to: `/services?q=${encodeURIComponent(queryText)}`,
          })
        );
    }

    if (searchScope === 'all' || searchScope === 'updates') {
      CURATED_BUS_SCHEDULES
        .filter(
          (b) =>
            b.routeTitle.toLowerCase().includes(q) ||
            b.operatorName.toLowerCase().includes(q) ||
            b.via.toLowerCase().includes(q) ||
            b.busType.toLowerCase().includes(q)
        )
        .slice(0, 3)
        .forEach((b) =>
          results.push({
            id: b.id,
            kind: b.operatorType === 'private' ? 'Private Bus' : 'Govt Bus',
            title: lang === 'ta' ? b.routeTitleTa : b.routeTitle,
            subtitle: `${lang === 'ta' ? b.operatorNameTa : b.operatorName} · ${b.frequency}`,
            to: `/town-updates?tab=bus&q=${encodeURIComponent(queryText)}`,
          })
        );

      townUpdates
        .filter(
          (u) =>
            u.title.toLowerCase().includes(q) ||
            u.titleTa.toLowerCase().includes(q) ||
            u.summary.toLowerCase().includes(q)
        )
        .slice(0, 2)
        .forEach((u) =>
          results.push({
            id: u.id,
            kind: t.nav.townUpdates,
            title: lang === 'ta' && u.titleTa ? u.titleTa : u.title,
            subtitle: u.timingInfo || u.routeOrLocation,
            to: `/town-updates?q=${encodeURIComponent(queryText)}`,
          })
        );
    }

    if (searchScope === 'all' || searchScope === 'marketplace' || searchScope === 'rentals') {
      listings
        .filter((l) => {
          if (searchScope === 'marketplace' && l.listingType !== 'marketplace') return false;
          if (searchScope === 'rentals' && l.listingType !== 'rental') return false;
          return l.title.toLowerCase().includes(q) || l.description.toLowerCase().includes(q);
        })
        .slice(0, 3)
        .forEach((l) =>
          results.push({
            id: l.id,
            kind: l.listingType === 'rental' ? t.nav.rentals : l.listingType === 'lost-found' ? t.nav.lostFound : t.nav.marketplace,
            title: l.title,
            subtitle: `${l.location}`,
            to:
              l.listingType === 'rental'
                ? `/rentals?q=${encodeURIComponent(queryText)}`
                : l.listingType === 'lost-found'
                  ? `/lost-found?q=${encodeURIComponent(queryText)}`
                  : `/marketplace?q=${encodeURIComponent(queryText)}`,
          })
        );
    }

    return results.slice(0, 7);
  }, [queryText, searchScope, jobs, businesses, services, townUpdates, listings, lang, t]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = queryText.trim();
    const querySuffix = q ? `?q=${encodeURIComponent(q)}` : '';
    const routeMap: Record<SearchScope, string> = {
      all: instantResults[0]?.to || `/businesses${querySuffix}`,
      jobs: `/jobs${querySuffix}`,
      businesses: `/businesses${querySuffix}`,
      services: `/services${querySuffix}`,
      updates: `/town-updates${querySuffix}`,
      marketplace: `/marketplace${querySuffix}`,
      rentals: `/rentals${querySuffix}`,
    };
    navigate(routeMap[searchScope]);
  };

  const quickCategories = [
    {
      to: '/jobs',
      title: t.categories.localJobs,
      desc: t.categories.localJobsDesc,
      icon: Briefcase,
      accent: 'text-[#EA580C] bg-orange-50',
      count: `${jobs.length}`,
    },
    {
      to: '/businesses',
      title: t.categories.nearbyShops,
      desc: t.categories.nearbyShopsDesc,
      icon: Store,
      accent: 'text-[#0D9488] bg-teal-50',
      count: `${businesses.length}`,
    },
    {
      to: '/services',
      title: t.categories.localServices,
      desc: t.categories.localServicesDesc,
      icon: Wrench,
      accent: 'text-[#0F172A] bg-slate-100',
      count: `${services.length}`,
    },
    {
      to: '/marketplace',
      title: t.categories.buySell,
      desc: t.categories.buySellDesc,
      icon: ShoppingBag,
      accent: 'text-[#EA580C] bg-orange-50',
      count: `${listings.filter((l) => l.listingType === 'marketplace').length}`,
    },
    {
      to: '/rentals',
      title: t.categories.rentals,
      desc: t.categories.rentalsDesc,
      icon: Building2,
      accent: 'text-[#0D9488] bg-teal-50',
      count: `${listings.filter((l) => l.listingType === 'rental').length}`,
    },
    {
      to: '/town-updates',
      title: t.categories.townUpdates,
      desc: t.categories.townUpdatesDesc,
      icon: Bus,
      accent: 'text-[#0F172A] bg-slate-100',
      count: `${townUpdates.length}`,
    },
    {
      to: '/lost-found',
      title: t.categories.lostFound,
      desc: t.categories.lostFoundDesc,
      icon: Compass,
      accent: 'text-amber-700 bg-amber-50',
      count: `${listings.filter((l) => l.listingType === 'lost-found').length}`,
    },
    {
      to: '/emergency',
      title: t.categories.emergency,
      desc: t.categories.emergencyDesc,
      icon: AlertTriangle,
      accent: 'text-red-700 bg-red-50',
      count: `${CURATED_EMERGENCY.length}`,
    },
  ];

  const featuredJobs = jobs.filter((j) => j.is_featured).slice(0, 3);
  const topShops = businesses.filter((b) => b.is_verified).slice(0, 4);
  const latestUpdates = townUpdates.slice(0, 4);
  const prioritySos = CURATED_EMERGENCY.filter((c) => c.isPriority);

  return (
    <div>
      {/* HERO SECTION WITH ATTACHED SUNRISE TOWN BANNER */}
      <section className="relative overflow-hidden bg-[#0F172A] min-h-[470px] sm:min-h-[530px] flex items-center">
        <img
          src="/assets/aistudio/Hero_section_background_3820cf9d.png"
          alt="Thuraiyur Connect sunrise town archway with TNSTC buses, shops, and Pachaimalai hills"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 hero-overlay" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 py-14 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-orange-200 mb-3">
              Thuraiyur · Tiruchirappalli District · {t.brandTagline}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-[1.12] tracking-tight">
              {t.hero.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-100/90 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* UNIFIED SMART SEARCH BAR */}
            <div className="mt-7 relative">
              <form
                onSubmit={handleSearchSubmit}
                className="bg-white rounded-2xl p-2 shadow-xl border border-white/20 flex flex-col sm:flex-row items-stretch gap-2"
              >
                <select
                  aria-label="Filter search category"
                  value={searchScope}
                  onChange={(e) => setSearchScope(e.target.value as SearchScope)}
                  className="sm:w-44 min-h-[44px] px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-medium text-[#0F172A] focus:outline-none focus:border-[#EA580C]"
                >
                  <option value="all">{t.hero.allCategories}</option>
                  <option value="jobs">{t.nav.jobs}</option>
                  <option value="businesses">{t.nav.businesses}</option>
                  <option value="services">{t.nav.services}</option>
                  <option value="updates">{t.nav.townUpdates}</option>
                  <option value="marketplace">{t.nav.marketplace}</option>
                  <option value="rentals">{t.nav.rentals}</option>
                </select>

                <div className="relative flex-1 flex items-center">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" aria-hidden="true" />
                  <input
                    type="search"
                    value={queryText}
                    onChange={(e) => setQueryText(e.target.value)}
                    placeholder={t.hero.searchPlaceholder}
                    className="w-full min-h-[44px] pl-10 pr-3 rounded-xl text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="min-h-[44px] px-6 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.hero.searchButton}
                </button>
              </form>

              {/* Live Instant Results Dropdown */}
              {instantResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden z-30">
                  {instantResults.map((hit) => (
                    <Link
                      key={`${hit.kind}-${hit.id}`}
                      to={hit.to}
                      className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-slate-50 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0F172A] truncate">{hit.title}</div>
                        <div className="text-xs text-slate-500 truncate mt-0.5">
                          <span className="font-semibold text-[#EA580C]">{hit.kind}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{hit.subtitle}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </Link>
                  ))}
                </div>
              )}

              {/* Quick Tap Search Suggestions */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-200">
                <span className="text-slate-300 font-medium">{t.hero.popularSearches}</span>
                {quickExamples.map((ex) => (
                  <button
                    key={ex.q}
                    type="button"
                    onClick={() => {
                      setQueryText(ex.q);
                      setSearchScope(ex.scope);
                    }}
                    className="underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-[#F97316] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY SOS QUICK-DIAL STRIP */}
      <section aria-label="Emergency SOS Quick Bar" className="bg-red-700 text-white border-b border-red-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm font-semibold">
            <AlertTriangle className="w-4 h-4 text-amber-200 shrink-0" aria-hidden="true" />
            <span>{t.home.sosBannerTitle}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {prioritySos.map((item) => (
              <a
                key={item.id}
                href={buildTelHref(item.phone)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {item.category === 'ambulance'
                    ? '108 Ambulance'
                    : item.category === 'police'
                      ? '100 Police'
                      : item.category === 'fire'
                        ? '101 Fire'
                        : 'EB 9498794987'}
                </span>
              </a>
            ))}
            <Link
              to="/emergency"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white text-red-800 hover:bg-red-50 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <span>{t.home.sosOpenHub}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8 QUICK-ACCESS CATEGORY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0F172A] tracking-tight">
              {t.home.quickAccessTitle}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{t.home.quickAccessSub}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
          {quickCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.to}
                to={cat.to}
                className="group bg-white rounded-2xl border border-slate-200 hover:border-[#EA580C]/60 p-4 sm:p-5 transition-all hover:-translate-y-0.5 flex flex-col justify-between min-h-[132px]"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${cat.accent}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                    {cat.count}
                  </span>
                </div>
                <div className="mt-4">
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A] group-hover:text-[#EA580C] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{cat.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* LIVE HIGHLIGHTS: URGENT JOBS & TOWN ANNOUNCEMENTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Featured & Urgent Jobs (7 columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0F172A]">
              {t.home.urgentJobsTitle}
            </h2>
            <Link
              to="/jobs"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap"
            >
              <span>{t.home.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3.5">
            {featuredJobs.map((job) => {
              const saved = profile?.savedListingIds?.includes(job.id);
              return (
                <article
                  key={job.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-300 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A]">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 mt-1">
                        <span className="font-semibold text-[#0F172A]">{job.company}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{job.jobType}</span>
                        {job.is_verified && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              {t.actions.verified}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveItem(job.id)}
                      aria-label={saved ? t.actions.saved : t.actions.save}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        saved ? 'text-[#EA580C] bg-orange-50' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <p className="text-sm text-slate-600 mt-3 line-clamp-2">{job.description}</p>

                  <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono font-semibold text-sm text-[#0F172A] tabular-nums">
                      {job.salary}
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={buildTelHref(job.contactPhone)}
                        className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.actions.applyNow}</span>
                      </a>
                      <a
                        href={buildWhatsAppHref(
                          job.whatsappNumber,
                          `Hello ${job.company}, I saw the "${job.title}" job on Thuraiyur Connect and would like to apply.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 min-h-[40px] rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.actions.whatsappHr}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Latest Town Updates & Bus Info (5 columns) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0F172A]">
              {t.home.recentUpdatesTitle}
            </h2>
            <Link
              to="/town-updates"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D9488] hover:text-teal-800 whitespace-nowrap"
            >
              <span>{t.home.viewAll}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
            {latestUpdates.map((upd) => (
              <div key={upd.id} className="p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Megaphone className="w-3.5 h-3.5 text-[#0D9488] shrink-0" aria-hidden="true" />
                  <span className="font-semibold text-[#0D9488] capitalize">{upd.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums truncate">{upd.timingInfo}</span>
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-[#0F172A] mt-1.5">
                  {lang === 'ta' && upd.titleTa ? upd.titleTa : upd.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed line-clamp-2">
                  {lang === 'ta' && upd.summaryTa ? upd.summaryTa : upd.summary}
                </p>
                <div className="mt-2 text-xs text-slate-400">{upd.routeOrLocation}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED TOP-RATED LOCAL SHOPS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-3 mb-6">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#0F172A]">
            {t.home.verifiedShopsTitle}
          </h2>
          <Link
            to="/businesses"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {topShops.map((shop) => {
            const openNow = isBusinessOpenNow(shop.openHour, shop.closeHour);
            return (
              <article
                key={shop.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#0D9488] capitalize">{shop.category}</span>
                    <span className={`font-semibold ${openNow ? 'text-[#16A34A]' : 'text-slate-500'}`}>
                      {openNow ? t.actions.openNow : t.actions.closedNow}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base text-[#0F172A] mt-2 leading-snug">
                    {shop.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 mt-1.5 tabular-nums">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                    <span className="font-semibold text-[#0F172A]">{shop.rating.toFixed(1)}</span>
                    <span className="text-slate-400">({shop.reviewCount})</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{shop.hoursLabel}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-2.5 line-clamp-2">{shop.address}</p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-100 grid grid-cols-3 gap-1.5">
                  <a
                    href={buildTelHref(shop.contactPhone)}
                    className="min-h-[38px] rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ta' ? 'அழை' : 'Call'}</span>
                  </a>
                  <a
                    href={buildWhatsAppHref(
                      shop.whatsappNumber,
                      `Hello ${shop.name}, I found your shop on Thuraiyur Connect.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] rounded-lg bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WA</span>
                  </a>
                  <a
                    href={buildGoogleMapsHref(shop.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[38px] rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-xs font-semibold flex items-center justify-center gap-1"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#0D9488]" aria-hidden="true" />
                    <span>{lang === 'ta' ? 'மேப்' : 'Map'}</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
