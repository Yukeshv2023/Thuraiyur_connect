import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { SubmissionFormModal } from '../components/ActionModals';
import { buildTelHref, buildWhatsAppHref } from '../lib/contact';
import { THURAIYUR_AREAS, type JobCategory } from '../types';

export function JobsPage() {
  const { t, jobs, profile, toggleSaveItem } = useApp();
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<'all' | JobCategory>('all');
  const [areaFilter, setAreaFilter] = useState<string>('all');
  const [searchText, setSearchText] = useState(searchParams.get('q') || '');
  const [showPostModal, setShowPostModal] = useState(false);

  const tabs: { id: 'all' | JobCategory; label: string }[] = [
    { id: 'all', label: t.jobs.all },
    { id: 'company', label: t.jobs.company },
    { id: 'part-time', label: t.jobs.partTime },
    { id: 'freshers', label: t.jobs.freshers },
    { id: 'daily-wage', label: t.jobs.dailyWage },
  ];

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return jobs.filter((job) => {
      if (activeCategory !== 'all' && job.category !== activeCategory) return false;
      if (areaFilter !== 'all' && job.village_area !== areaFilter) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.description.toLowerCase().includes(q)
      );
    });
  }, [jobs, activeCategory, areaFilter, searchText]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight">
            {t.jobs.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">{t.jobs.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowPostModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.actions.postJob}</span>
        </button>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3.5 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === tab.id
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search role, shop, road..."
              className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#EA580C]"
            />
          </div>
          <select
            aria-label="Filter by area"
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            className="min-h-[42px] px-3 rounded-xl bg-white border border-slate-200 text-sm text-[#0F172A]"
          >
            <option value="all">All Thuraiyur Areas</option>
            {THURAIYUR_AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Jobs Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <p className="text-slate-600 text-sm">{t.jobs.empty}</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((job) => {
            const saved = profile?.savedListingIds?.includes(job.id);
            return (
              <article
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                        <span className="font-semibold text-[#EA580C]">{job.jobType}</span>
                        {job.is_featured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#0F172A]">{t.actions.featured}</span>
                          </>
                        )}
                        {job.is_verified && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {t.actions.verified}
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display font-bold text-lg text-[#0F172A] mt-1.5">
                        {job.title}
                      </h2>
                      <p className="text-sm font-semibold text-slate-700 mt-0.5">{job.company}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSaveItem(job.id)}
                      aria-label={saved ? t.actions.saved : t.actions.save}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        saved ? 'text-[#EA580C] bg-orange-50' : 'text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                    <span>{job.location}</span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{job.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono font-semibold text-sm sm:text-base text-[#0F172A] tabular-nums">
                    {job.salary}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={buildTelHref(job.contactPhone)}
                      className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4" />
                      <span>{t.actions.applyNow}</span>
                    </a>
                    <a
                      href={buildWhatsAppHref(
                        job.whatsappNumber,
                        `Hello ${job.company}, I am interested in the "${job.title}" vacancy listed on Thuraiyur Connect.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.actions.whatsappHr}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {showPostModal && (
        <SubmissionFormModal type="job" onClose={() => setShowPostModal(false)} />
      )}
    </div>
  );
}
