import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  ShoppingBag,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { SubmissionFormModal } from '../components/ActionModals';
import { buildTelHref, buildWhatsAppHref, formatINR } from '../lib/contact';
import type { ListingType } from '../types';

const SUBCATEGORY_CONFIG: Record<ListingType, { id: string; label: string }[]> = {
  marketplace: [
    { id: 'all', label: 'All Items' },
    { id: 'bikes', label: 'Used Bikes' },
    { id: 'mobiles', label: 'Mobiles' },
    { id: 'laptops', label: 'Laptops' },
    { id: 'furniture', label: 'Furniture' },
    { id: 'appliances', label: 'Appliances' },
    { id: 'agri', label: 'Agri Equipment' },
  ],
  rental: [
    { id: 'all', label: 'All Rentals' },
    { id: 'house', label: 'Rental Houses' },
    { id: 'room', label: 'Single Rooms' },
    { id: 'pg', label: 'PG / Hostel' },
    { id: 'shop', label: 'Shop Rentals' },
    { id: 'commercial', label: 'Commercial Spaces' },
  ],
  'lost-found': [
    { id: 'all', label: 'All Reports' },
    { id: 'lost', label: 'Lost Items' },
    { id: 'found', label: 'Found Items' },
  ],
};

export function ClassifiedsPage({ listingType }: { listingType: ListingType }) {
  const { t, listings, profile, toggleSaveItem } = useApp();
  const [searchParams] = useSearchParams();
  const [subFilter, setSubFilter] = useState('all');
  const [searchText, setSearchText] = useState(searchParams.get('q') || '');
  const [showModal, setShowModal] = useState(false);

  const pageMeta =
    listingType === 'marketplace'
      ? { title: t.marketplace.title, subtitle: t.marketplace.subtitle, icon: ShoppingBag }
      : listingType === 'rental'
        ? { title: t.rentals.title, subtitle: t.rentals.subtitle, icon: Building2 }
        : { title: t.lostFound.title, subtitle: t.lostFound.subtitle, icon: Compass };

  const FallbackIcon = pageMeta.icon;

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return listings.filter((item) => {
      if (item.listingType !== listingType) return false;
      if (subFilter !== 'all' && item.subCategory !== subFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q)
      );
    });
  }, [listings, listingType, subFilter, searchText]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight">
            {pageMeta.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5 max-w-2xl">
            {pageMeta.subtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{t.actions.postListing}</span>
        </button>
      </div>

      {/* Subcategory Filters & Search */}
      <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
          {SUBCATEGORY_CONFIG[listingType].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubFilter(tab.id)}
              className={`px-3.5 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subFilter === tab.id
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
            placeholder="Search listings in Thuraiyur..."
            className="w-full min-h-[42px] pl-10 pr-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#EA580C]"
          />
        </div>
      </div>

      {/* Listings Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
          No listings match this filter yet. Be the first to post!
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => {
            const saved = profile?.savedListingIds?.includes(item.id);
            return (
              <article
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Resilient Media Container */}
                  <div className="h-44 bg-gradient-to-br from-slate-100 to-slate-200/70 relative flex items-center justify-center overflow-hidden">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-400 px-4 text-center">
                        <FallbackIcon className="w-9 h-9 text-slate-400/80 mb-2" />
                        <span className="text-xs font-medium text-slate-500 capitalize">
                          {item.subCategory} · {item.village_area}
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleSaveItem(item.id)}
                      aria-label={saved ? t.actions.saved : t.actions.save}
                      className={`absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center shadow-xs transition-colors cursor-pointer ${
                        saved
                          ? 'bg-[#EA580C] text-white'
                          : 'bg-white/90 text-slate-600 hover:bg-white'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span
                        className={`font-semibold capitalize ${
                          item.condition === 'Lost'
                            ? 'text-red-700'
                            : item.condition === 'Found'
                              ? 'text-[#16A34A]'
                              : 'text-[#0D9488]'
                        }`}
                      >
                        {item.condition}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500 capitalize">{item.subCategory}</span>
                      {item.is_verified && (
                        <>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="inline-flex items-center gap-1 text-[#16A34A] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {t.actions.verified}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="font-display font-bold text-base sm:text-lg text-[#0F172A] mt-1.5 leading-snug">
                      {item.title}
                    </h2>

                    {listingType !== 'lost-found' && (
                      <div className="mt-2 flex items-baseline gap-2 font-mono tabular-nums">
                        <span className="text-lg font-bold text-[#0F172A]">
                          {formatINR(item.price)}
                          {listingType === 'rental' ? '/mo' : ''}
                        </span>
                        {listingType === 'rental' && item.deposit > 0 && (
                          <span className="text-xs text-slate-500">
                            Deposit {formatINR(item.deposit)}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-2.5 flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-[#0D9488] shrink-0" />
                      <span className="truncate">{item.location}</span>
                    </div>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                  <a
                    href={buildTelHref(item.contactPhone)}
                    className="min-h-[42px] rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{t.actions.callNow}</span>
                  </a>
                  <a
                    href={buildWhatsAppHref(
                      item.whatsappNumber,
                      `Hello ${item.authorName}, I saw "${item.title}" on Thuraiyur Connect and would like to connect.`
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
      )}

      {showModal && (
        <SubmissionFormModal type={listingType} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
}
