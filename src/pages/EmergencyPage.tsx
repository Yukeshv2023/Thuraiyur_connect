import React, { useState } from 'react';
import { AlertTriangle, MapPin, Phone } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { CURATED_EMERGENCY } from '../data/thuraiyurData';
import { buildGoogleMapsHref, buildTelHref } from '../lib/contact';
import type { EmergencyContact } from '../types';

export function EmergencyPage() {
  const { lang, t } = useApp();
  const [filter, setFilter] = useState<'all' | EmergencyContact['category']>('all');

  const tabs: { id: 'all' | EmergencyContact['category']; label: string }[] = [
    { id: 'all', label: t.emergency.all },
    { id: 'ambulance', label: t.emergency.ambulance },
    { id: 'hospital', label: t.emergency.hospital },
    { id: 'police', label: t.emergency.police },
    { id: 'fire', label: t.emergency.fire },
    { id: 'eb', label: t.emergency.eb },
    { id: 'municipality', label: t.emergency.municipality },
    { id: 'pharmacy', label: t.emergency.pharmacy },
  ];

  const items = CURATED_EMERGENCY.filter((c) => filter === 'all' || c.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="bg-red-700 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-red-100 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-200" />
            <span>Thuraiyur 24/7 Emergency Response Directory</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight">
            {t.emergency.title}
          </h1>
          <p className="text-sm sm:text-base text-red-100 mt-2">{t.emergency.subtitle}</p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 shrink-0">
          <a
            href="tel:108"
            className="min-h-[52px] px-5 rounded-xl bg-white text-red-800 hover:bg-red-50 font-display font-extrabold text-base flex items-center justify-center gap-2 tabular-nums"
          >
            <Phone className="w-4 h-4" />
            <span>108</span>
          </a>
          <a
            href="tel:100"
            className="min-h-[52px] px-5 rounded-xl bg-red-900/70 hover:bg-red-900 border border-red-400/40 text-white font-display font-extrabold text-base flex items-center justify-center gap-2 tabular-nums"
          >
            <Phone className="w-4 h-4" />
            <span>100</span>
          </a>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mt-6 flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === tab.id
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Contact Directory Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-red-700 capitalize">{item.category}</span>
                <span className="text-slate-500">
                  {lang === 'ta' ? item.availabilityTa : item.availability}
                </span>
              </div>
              <h2 className="font-display font-bold text-lg text-[#0F172A] mt-2">
                {lang === 'ta' ? item.nameTa : item.name}
              </h2>
              <p className="text-xs text-slate-500 mt-1.5">{item.address}</p>

              <div className="mt-4 font-mono text-2xl font-bold text-[#0F172A] tabular-nums">
                {item.phone}
              </div>
              {item.altPhone && (
                <div className="mt-1 text-xs text-slate-500 font-mono tabular-nums">
                  Alt: {item.altPhone}
                </div>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
              <a
                href={buildTelHref(item.phone)}
                className="flex-1 min-h-[44px] rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>{t.actions.callNow}</span>
              </a>
              {item.altPhone && (
                <a
                  href={buildTelHref(item.altPhone)}
                  className="px-3.5 min-h-[44px] rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F172A] text-xs font-semibold flex items-center justify-center whitespace-nowrap"
                >
                  Alt
                </a>
              )}
              <a
                href={buildGoogleMapsHref(item.name)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.actions.directions}
                className="w-11 min-h-[44px] rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0D9488] flex items-center justify-center shrink-0"
              >
                <MapPin className="w-4 h-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
