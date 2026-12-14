import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { SubmissionFormModal } from '../components/ActionModals';
import { buildTelHref, buildWhatsAppHref } from '../lib/contact';
import type { ServiceSkill } from '../types';

export function ServicesPage() {
  const { t, services, profile, toggleSaveItem } = useApp();
  const [searchParams] = useSearchParams();
  const [activeSkill, setActiveSkill] = useState<'all' | ServiceSkill>('all');
  const [searchText, setSearchText] = useState(searchParams.get('q') || '');
  const [showAddModal, setShowAddModal] = useState(false);

  const skillTabs: { id: 'all' | ServiceSkill; label: string }[] = [
    { id: 'all', label: t.services.all },
    { id: 'car-taxi', label: t.services.carTaxi },
    { id: 'electrician', label: t.services.electrician },
    { id: 'plumber', label: t.services.plumber },
    { id: 'mechanic', label: t.services.mechanic },
    { id: 'ac-repair', label: t.services.acRepair },
    { id: 'carpenter', label: t.services.carpenter },
    { id: 'home-cleaning', label: t.services.homeCleaning },
    { id: 'computer-service', label: t.services.computerService },
    { id: 'vehicle-repair', label: t.services.vehicleRepair },
  ];

  const skillLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    skillTabs.forEach((s) => {
      map[s.id] = s.label;
    });
    return map;
  }, [skillTabs]);

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return services.filter((srv) => {
      if (activeSkill !== 'all' && srv.skill !== activeSkill) return false;
      if (!q) return true;
      return (
        srv.name.toLowerCase().includes(q) ||
        srv.skill.toLowerCase().includes(q) ||
        srv.serviceArea.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q)
      );
    });
  }, [services, activeSkill, searchText]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight">
            {t.services.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
            {t.services.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.actions.addService}</span>
        </button>
      </div>

      {/* Skill Filter Tabs & Search */}
      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {skillTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSkill(tab.id)}
              className={`px-3.5 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSkill === tab.id
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search electrician, plumber, AC, village..."
            className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#EA580C]"
          />
        </div>
      </div>

      {/* Providers Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((srv) => {
          const saved = profile?.savedListingIds?.includes(srv.id);
          return (
            <article
              key={srv.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-semibold text-[#EA580C]">
                        {skillLabelMap[srv.skill] || srv.skill}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-mono font-semibold text-slate-600 tabular-nums">
                        {srv.experienceYears} {t.services.yrsExp}
                      </span>
                      {srv.is_verified && (
                        <>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {t.actions.verified}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="font-display font-bold text-lg text-[#0F172A] mt-1.5">
                      {srv.name}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSaveItem(srv.id)}
                    aria-label={saved ? t.actions.saved : t.actions.save}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 cursor-pointer ${
                      saved ? 'text-[#EA580C] bg-orange-50' : 'text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0D9488] mt-0.5 shrink-0" />
                    <span>{srv.serviceArea}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{srv.workingHours}</span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{srv.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                <a
                  href={buildTelHref(srv.contactPhone)}
                  className="min-h-[42px] rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.actions.callNow}</span>
                </a>
                <a
                  href={buildWhatsAppHref(
                    srv.whatsappNumber,
                    `Hello ${srv.name}, I need ${skillLabelMap[srv.skill] || srv.skill} service in Thuraiyur (found on Thuraiyur Connect).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.actions.whatsapp}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {showAddModal && (
        <SubmissionFormModal type="service" onClose={() => setShowAddModal(false)} />
      )}
    </div>
  );
}
