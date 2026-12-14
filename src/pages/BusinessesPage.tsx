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
  Star,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { SubmissionFormModal } from '../components/ActionModals';
import {
  buildGoogleMapsHref,
  buildTelHref,
  buildWhatsAppHref,
  isBusinessOpenNow,
} from '../lib/contact';
import type { BusinessCategory } from '../types';

export function BusinessesPage() {
  const { t, businesses, profile, toggleSaveItem } = useApp();
  const [searchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as 'all' | BusinessCategory) || 'all';
  const [activeCategory, setActiveCategory] = useState<'all' | BusinessCategory>(initialCategory);
  const [onlyOpenNow, setOnlyOpenNow] = useState(false);
  const [searchText, setSearchText] = useState(searchParams.get('q') || '');
  const [showAddModal, setShowAddModal] = useState(false);

  const categories: { id: 'all' | BusinessCategory; label: string }[] = [
    { id: 'all', label: t.businesses.all },
    { id: 'school', label: t.businesses.school },
    { id: 'taxi', label: t.businesses.taxi },
    { id: 'grocery', label: t.businesses.grocery },
    { id: 'textile', label: t.businesses.textile },
    { id: 'restaurant', label: t.businesses.restaurant },
    { id: 'mobile', label: t.businesses.mobile },
    { id: 'electrical', label: t.businesses.electrical },
    { id: 'medical', label: t.businesses.medical },
    { id: 'hardware', label: t.businesses.hardware },
    { id: 'salon', label: t.businesses.salon },
  ];

  const categoryLabelMap: Record<BusinessCategory, string> = {
    grocery: t.businesses.grocery,
    textile: t.businesses.textile,
    restaurant: t.businesses.restaurant,
    mobile: t.businesses.mobile,
    electrical: t.businesses.electrical,
    medical: t.businesses.medical,
    hardware: t.businesses.hardware,
    salon: t.businesses.salon,
    school: t.businesses.school,
    taxi: t.businesses.taxi,
  };

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return businesses.filter((b) => {
      if (activeCategory !== 'all' && b.category !== activeCategory) return false;
      if (onlyOpenNow && !isBusinessOpenNow(b.openHour, b.closeHour)) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
      );
    });
  }, [businesses, activeCategory, onlyOpenNow, searchText]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight">
            {t.businesses.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
            {t.businesses.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.actions.addBusiness}</span>
        </button>
      </div>

      {/* Category Filter Buttons */}
      <div className="mt-6 space-y-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-white text-[#0F172A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0F172A]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search grocery, medical, restaurant, street..."
              className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlyOpenNow((v) => !v)}
            className={`inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              onlyOpenNow
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{t.actions.openNow}</span>
          </button>
        </div>
      </div>

      {/* Business Cards */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((shop) => {
          const openNow = isBusinessOpenNow(shop.openHour, shop.closeHour);
          const saved = profile?.savedListingIds?.includes(shop.id);
          return (
            <article
              key={shop.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-semibold text-[#0D9488]">
                        {categoryLabelMap[shop.category] || shop.category}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className={`font-semibold ${openNow ? 'text-[#16A34A]' : 'text-slate-500'}`}>
                        {openNow ? t.actions.openNow : t.actions.closedNow}
                      </span>
                      {shop.is_verified && (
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
                      {shop.name}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSaveItem(shop.id)}
                    aria-label={saved ? t.actions.saved : t.actions.save}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 cursor-pointer ${
                      saved ? 'text-[#EA580C] bg-orange-50' : 'text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                  </button>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600 mt-2 tabular-nums">
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A]">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    {shop.rating.toFixed(1)}
                  </span>
                  <span className="text-slate-400">({shop.reviewCount} reviews)</span>
                  <span aria-hidden="true">·</span>
                  <span>{shop.hoursLabel}</span>
                </div>

                <div className="mt-2.5 flex items-start gap-1.5 text-xs text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-[#0D9488] mt-0.5 shrink-0" />
                  <span>{shop.address}</span>
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{shop.description}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2">
                <a
                  href={buildTelHref(shop.contactPhone)}
                  className="min-h-[42px] rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.actions.callNow}</span>
                </a>
                <a
                  href={buildWhatsAppHref(
                    shop.whatsappNumber,
                    `Hello ${shop.name}, I found your business on Thuraiyur Connect and would like to enquire.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{t.actions.whatsapp}</span>
                </a>
                <a
                  href={buildGoogleMapsHref(shop.mapsQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] rounded-xl bg-teal-50 hover:bg-teal-100 text-[#0D9488] text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t.actions.directions}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {showAddModal && (
        <SubmissionFormModal type="business" onClose={() => setShowAddModal(false)} />
      )}
    </div>
  );
}
