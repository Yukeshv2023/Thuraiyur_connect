import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bus,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  Search,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { SubmissionFormModal } from '../components/ActionModals';
import { CURATED_BUS_SCHEDULES } from '../data/thuraiyurData';
import type { BusCorridor, TownUpdateCategory } from '../types';

type BusOperatorFilter = 'all' | 'govt' | 'private';

export function TownUpdatesPage() {
  const { lang, t, townUpdates } = useApp();
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as 'all' | TownUpdateCategory) || 'all';
  const [activeTab, setActiveTab] = useState<'all' | TownUpdateCategory>(initialTab);
  const [searchText, setSearchText] = useState(searchParams.get('q') || '');
  const [busOperatorFilter, setBusOperatorFilter] = useState<BusOperatorFilter>('all');
  const [corridorFilter, setCorridorFilter] = useState<'all' | BusCorridor>('all');
  const [showPostModal, setShowPostModal] = useState(false);

  const tabs: { id: 'all' | TownUpdateCategory; label: string }[] = [
    { id: 'all', label: t.updates.all },
    { id: 'bus', label: t.updates.bus },
    { id: 'news', label: t.updates.news },
    { id: 'festival', label: t.updates.festival },
    { id: 'education', label: t.updates.education },
    { id: 'scheme', label: t.updates.scheme },
    { id: 'alert', label: t.updates.alert },
  ];

  const corridorOptions: { id: 'all' | BusCorridor; label: string }[] = [
    { id: 'all', label: lang === 'ta' ? 'அனைத்து வழித்தடங்கள்' : 'All Corridors' },
    { id: 'trichy', label: lang === 'ta' ? 'திருச்சி' : 'Trichy' },
    { id: 'perambalur', label: lang === 'ta' ? 'பெரம்பலூர்' : 'Perambalur' },
    { id: 'musiri-namakkal', label: lang === 'ta' ? 'முசிறி & நாமக்கல்' : 'Musiri & Namakkal' },
    { id: 'attur-salem', label: lang === 'ta' ? 'ஆத்தூர் & சேலம்' : 'Attur & Salem' },
    { id: 'pachaimalai-local', label: lang === 'ta' ? 'பச்சைமலை & கிராமங்கள்' : 'Pachaimalai & Villages' },
    { id: 'long-distance', label: lang === 'ta' ? 'சென்னை / கோவை / பெங்களூரு' : 'Chennai / CBE / BLR' },
  ];

  const categoryLabels: Record<TownUpdateCategory, string> = {
    bus: t.updates.bus,
    news: t.updates.news,
    festival: t.updates.festival,
    education: t.updates.education,
    scheme: t.updates.scheme,
    alert: t.updates.alert,
  };

  const filteredBuses = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return CURATED_BUS_SCHEDULES.filter((bus) => {
      if (busOperatorFilter === 'govt' && bus.operatorType === 'private') return false;
      if (busOperatorFilter === 'private' && bus.operatorType !== 'private') return false;
      if (corridorFilter !== 'all' && bus.corridor !== corridorFilter) return false;
      if (!q) return true;
      return (
        bus.operatorName.toLowerCase().includes(q) ||
        bus.operatorNameTa.toLowerCase().includes(q) ||
        bus.routeTitle.toLowerCase().includes(q) ||
        bus.routeTitleTa.toLowerCase().includes(q) ||
        bus.via.toLowerCase().includes(q) ||
        bus.busType.toLowerCase().includes(q) ||
        bus.timings.toLowerCase().includes(q)
      );
    });
  }, [busOperatorFilter, corridorFilter, searchText]);

  const filteredUpdates = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return townUpdates.filter((u) => {
      if (activeTab !== 'all' && u.category !== activeTab) return false;
      if (!q) return true;
      return (
        u.title.toLowerCase().includes(q) ||
        u.titleTa.toLowerCase().includes(q) ||
        u.summary.toLowerCase().includes(q) ||
        u.routeOrLocation.toLowerCase().includes(q)
      );
    });
  }, [townUpdates, activeTab, searchText]);

  const govtCount = CURATED_BUS_SCHEDULES.filter((b) => b.operatorType !== 'private').length;
  const pvtCount = CURATED_BUS_SCHEDULES.filter((b) => b.operatorType === 'private').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight">
            {t.updates.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
            {t.updates.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowPostModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.actions.postUpdate}</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={
              lang === 'ta'
                ? 'TNSTC, தனியார் பஸ், திருச்சி, சென்னை தேடு...'
                : 'Search TNSTC, Private bus, SETC, Salem...'
            }
            className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#EA580C]"
          />
        </div>
      </div>

      {/* Complete Government (TNSTC / SETC) & Private Bus Directory */}
      {(activeTab === 'all' || activeTab === 'bus') && (
        <section className="mt-6 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 bg-[#0F172A] text-white flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Bus className="w-5 h-5 text-[#F97316] shrink-0" />
              <div>
                <h2 className="font-display font-bold text-base sm:text-lg">
                  {lang === 'ta'
                    ? 'துறையூர் பேருந்து நிலையம் — அனைத்து அரசு (TNSTC / SETC) & தனியார் பேருந்துகள்'
                    : 'Thuraiyur Bus Stand — All Government (TNSTC / SETC) & Private Buses'}
                </h2>
                <p className="text-xs text-slate-300 mt-0.5 tabular-nums">
                  {lang === 'ta'
                    ? `அரசு சேவைகள்: ${govtCount} · தனியார் சேவைகள்: ${pvtCount}`
                    : `Government Services: ${govtCount} · Private Services: ${pvtCount}`}
                </p>
              </div>
            </div>

            {/* Operator Switcher (All / Government / Private) */}
            <div className="flex items-center gap-1 p-1 bg-slate-800 rounded-xl w-fit">
              {[
                { id: 'all' as const, label: lang === 'ta' ? 'அனைத்தும்' : 'All Buses' },
                { id: 'govt' as const, label: lang === 'ta' ? 'அரசு (TNSTC/SETC)' : 'Govt (TNSTC / SETC)' },
                { id: 'private' as const, label: lang === 'ta' ? 'தனியார் (Private)' : 'Private Buses' },
              ].map((op) => (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setBusOperatorFilter(op.id)}
                  className={`px-3 min-h-[34px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    busOperatorFilter === op.id
                      ? 'bg-[#EA580C] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {op.label}
                </button>
              ))}
            </div>
          </div>

          {/* Corridor Sub-Filters */}
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
            {corridorOptions.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCorridorFilter(c.id)}
                className={`px-3 min-h-[34px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  corridorFilter === c.id
                    ? 'bg-[#0F172A] text-white border-[#0F172A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Bus Schedule Table */}
          {filteredBuses.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No bus routes match your filter. Try switching to All Buses or clearing search.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 bg-slate-50/70">
                    <th className="py-3 px-5 font-semibold">Operator & Service</th>
                    <th className="py-3 px-4 font-semibold">Route & Via Villages</th>
                    <th className="py-3 px-4 font-semibold">Departure Timings</th>
                    <th className="py-3 px-5 font-semibold">Bay / Frequency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredBuses.map((bus) => {
                    const isPrivate = bus.operatorType === 'private';
                    const isSetc = bus.operatorType === 'govt-setc';
                    return (
                      <tr key={bus.id} className="hover:bg-slate-50/70 align-top">
                        <td className="py-4 px-5 min-w-[230px]">
                          <div className="flex items-center gap-2 text-xs font-semibold">
                            <span
                              className={
                                isPrivate
                                  ? 'text-[#EA580C]'
                                  : isSetc
                                    ? 'text-[#0D9488]'
                                    : 'text-[#16A34A]'
                              }
                            >
                              {isPrivate
                                ? lang === 'ta'
                                  ? 'தனியார் பேருந்து'
                                  : 'Private Bus'
                                : isSetc
                                  ? lang === 'ta'
                                    ? 'அரசு SETC'
                                    : 'Govt SETC'
                                  : lang === 'ta'
                                    ? 'அரசு TNSTC'
                                    : 'Govt TNSTC'}
                            </span>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="text-slate-500 font-normal">{bus.busType}</span>
                          </div>
                          <div className="font-semibold text-[#0F172A] mt-1 leading-snug">
                            {lang === 'ta' ? bus.operatorNameTa : bus.operatorName}
                          </div>
                        </td>
                        <td className="py-4 px-4 min-w-[240px]">
                          <div className="font-semibold text-[#0F172A]">
                            {lang === 'ta' ? bus.routeTitleTa : bus.routeTitle}
                          </div>
                          <div className="text-xs text-slate-500 mt-1 leading-relaxed">
                            {lang === 'ta' ? bus.viaTa : bus.via}
                          </div>
                        </td>
                        <td className="py-4 px-4 min-w-[220px] font-mono text-xs text-slate-700 tabular-nums leading-relaxed">
                          {bus.timings}
                        </td>
                        <td className="py-4 px-5 min-w-[150px] whitespace-nowrap">
                          <div className="text-xs font-semibold text-[#0D9488]">
                            {lang === 'ta' ? bus.frequencyTa : bus.frequency}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">{bus.platform}</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* Town Updates Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredUpdates.map((upd) => (
          <article
            key={upd.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <span
                  className={`font-semibold ${
                    upd.category === 'alert' ? 'text-red-700' : 'text-[#0D9488]'
                  }`}
                >
                  {categoryLabels[upd.category]}
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="text-slate-500">{upd.village_area}</span>
                {upd.is_verified && (
                  <>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t.actions.verified}
                    </span>
                  </>
                )}
              </div>

              <h3 className="font-display font-bold text-lg text-[#0F172A] mt-2">
                {lang === 'ta' && upd.titleTa ? upd.titleTa : upd.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {lang === 'ta' && upd.summaryTa ? upd.summaryTa : upd.summary}
              </p>
            </div>

            <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0D9488]" />
                <span>{upd.routeOrLocation}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#0F172A] font-medium">
                <Clock className="w-3.5 h-3.5 text-[#EA580C]" />
                <span>{upd.timingInfo}</span>
              </span>
            </div>
          </article>
        ))}
      </div>

      {showPostModal && (
        <SubmissionFormModal type="update" onClose={() => setShowPostModal(false)} />
      )}
    </div>
  );
}
