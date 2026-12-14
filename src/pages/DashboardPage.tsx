import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bookmark,
  LogOut,
  Phone,
  Plus,
  ShieldCheck,
  Trash2,
  UserCircle2,
} from 'lucide-react';
import { useApp, type FirestoreCollectionName } from '../contexts/AppContext';
import { QuickPostLauncherModal } from '../components/ActionModals';
import { buildTelHref } from '../lib/contact';
import { THURAIYUR_AREAS } from '../types';

export function DashboardPage() {
  const {
    t,
    user,
    authReady,
    isAdmin,
    profile,
    logout,
    myPosts,
    jobs,
    businesses,
    services,
    listings,
    deletePost,
    toggleSaveItem,
    updateProfileInfo,
  } = useApp();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const [activeTab, setActiveTab] = useState<'posts' | 'saved' | 'profile'>('posts');
  const [postModalOpen, setPostModalOpen] = useState(false);

  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [villageArea, setVillageArea] = useState<string>(THURAIYUR_AREAS[0]);
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setPhone(profile.phone || '');
      setVillageArea(profile.village_area || THURAIYUR_AREAS[0]);
    }
  }, [profile]);

  if (!authReady) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-slate-500">
        Loading your Thuraiyur Connect account...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#EA580C] flex items-center justify-center mx-auto mb-4">
            <UserCircle2 className="w-7 h-7" />
          </div>
          <h1 className="font-display font-extrabold text-2xl text-[#0F172A]">
            {t.dashboard.title}
          </h1>
          <p className="text-sm text-slate-600 mt-2 mb-6 leading-relaxed">
            {t.dashboard.signInPrompt}
          </p>
          <Link
            to="/login"
            state={{ from: '/dashboard' }}
            className="inline-flex items-center justify-center w-full sm:w-auto px-6 min-h-[46px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors"
          >
            {t.nav.login}
          </Link>
        </div>
      </div>
    );
  }

  const allMySubmissions: {
    col: FirestoreCollectionName;
    id: string;
    kind: string;
    title: string;
    area: string;
    status: string;
  }[] = [
    ...myPosts.jobs.map((j) => ({ col: 'jobs' as const, id: j.id, kind: 'Job', title: j.title, area: j.village_area, status: j.status })),
    ...myPosts.businesses.map((b) => ({ col: 'businesses' as const, id: b.id, kind: 'Business', title: b.name, area: b.village_area, status: b.status })),
    ...myPosts.services.map((s) => ({ col: 'services' as const, id: s.id, kind: 'Service', title: s.name, area: s.village_area, status: s.status })),
    ...myPosts.listings.map((l) => ({
      col: 'listings' as const,
      id: l.id,
      kind: l.listingType === 'rental' ? 'Rental' : l.listingType === 'lost-found' ? 'Lost & Found' : 'Buy & Sell',
      title: l.title,
      area: l.village_area,
      status: l.status,
    })),
    ...myPosts.townUpdates.map((u) => ({ col: 'town_updates' as const, id: u.id, kind: 'Town Update', title: u.title, area: u.village_area, status: u.status })),
  ];

  const savedIds = profile?.savedListingIds || [];
  const savedCards: { id: string; kind: string; title: string; subtitle: string; phone?: string }[] = [
    ...jobs
      .filter((j) => savedIds.includes(j.id))
      .map((j) => ({ id: j.id, kind: 'Job', title: j.title, subtitle: `${j.company} · ${j.salary}`, phone: j.contactPhone })),
    ...businesses
      .filter((b) => savedIds.includes(b.id))
      .map((b) => ({ id: b.id, kind: 'Shop', title: b.name, subtitle: `${b.address}`, phone: b.contactPhone })),
    ...services
      .filter((s) => savedIds.includes(s.id))
      .map((s) => ({ id: s.id, kind: 'Service', title: s.name, subtitle: `${s.serviceArea}`, phone: s.contactPhone })),
    ...listings
      .filter((l) => savedIds.includes(l.id))
      .map((l) => ({ id: l.id, kind: l.listingType, title: l.title, subtitle: `${l.location}`, phone: l.contactPhone })),
  ];

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfileInfo({
        displayName,
        phone,
        village_area: villageArea,
      });
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Account Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={user.displayName || 'Resident profile'}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-2xl object-cover shrink-0 border border-slate-200"
            />
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-[#0F172A] text-white flex items-center justify-center font-display font-bold text-lg shrink-0">
              {(user.displayName || 'T')[0]}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0F172A] truncate">
              {profile?.displayName || user.displayName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 truncate">
              {user.email} · {profile?.village_area || 'Thuraiyur Town'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPostModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.nav.postAd}</span>
          </button>

          {isAdmin && (
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-4 min-h-[42px] rounded-xl bg-[#0F172A] hover:bg-slate-800 text-amber-300 text-xs sm:text-sm font-semibold"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t.nav.admin}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-3.5 min-h-[42px] rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>{t.nav.logout}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        {[
          { id: 'posts' as const, label: `${t.dashboard.myPosts} (${allMySubmissions.length})` },
          { id: 'saved' as const, label: `${t.dashboard.savedItems} (${savedCards.length})` },
          { id: 'profile' as const, label: t.dashboard.profile },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-[#0F172A] shadow-xs'
                : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: My Submissions */}
      {activeTab === 'posts' && (
        <div className="mt-6">
          {allMySubmissions.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
              <p className="text-sm text-slate-600 mb-4">
                You haven&apos;t posted any jobs, businesses, or ads yet.
              </p>
              <button
                type="button"
                onClick={() => setPostModalOpen(true)}
                className="px-5 min-h-[42px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold cursor-pointer"
              >
                Post Your First Listing
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
              {allMySubmissions.map((item) => (
                <div
                  key={`${item.col}-${item.id}`}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs">
                      <span className="font-semibold text-[#0D9488]">{item.kind}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500">{item.area}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span
                        className={`font-semibold ${
                          item.status === 'approved'
                            ? 'text-[#16A34A]'
                            : item.status === 'rejected'
                              ? 'text-red-600'
                              : 'text-amber-600'
                        }`}
                      >
                        {item.status === 'approved'
                          ? t.actions.approved
                          : item.status === 'rejected'
                            ? t.actions.rejected
                            : t.actions.pendingReview}
                      </span>
                    </div>
                    <div className="font-display font-bold text-base text-[#0F172A] mt-1 truncate">
                      {item.title}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => deletePost(item.col, item.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-lg border border-slate-200 hover:border-red-300 hover:bg-red-50 text-xs font-semibold text-slate-600 hover:text-red-700 self-start sm:self-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t.admin.delete}</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Saved Bookmarks */}
      {activeTab === 'saved' && (
        <div className="mt-6">
          {savedCards.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-600">
              Tap the bookmark icon on any job, shop, technician, or rental to save it here.
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
              {savedCards.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#0D9488] capitalize">{item.kind}</div>
                    <div className="font-display font-bold text-base text-[#0F172A] mt-0.5 truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5 truncate">{item.subtitle}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.phone && (
                      <a
                        href={buildTelHref(item.phone)}
                        className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-lg bg-[#0F172A] text-white text-xs font-semibold"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>{t.actions.callNow}</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleSaveItem(item.id)}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5 text-[#EA580C]" fill="currentColor" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Resident Profile Settings */}
      {activeTab === 'profile' && (
        <form
          onSubmit={handleSaveProfile}
          className="mt-6 bg-white rounded-2xl border border-slate-200 p-6 max-w-lg space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Display Name</label>
            <input
              type="text"
              required
              maxLength={100}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile Number</label>
            <input
              type="tel"
              maxLength={20}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="98424XXXXX"
              className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Home Village / Area</label>
            <select
              value={villageArea}
              onChange={(e) => setVillageArea(e.target.value)}
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {THURAIYUR_AREAS.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={savingProfile}
            className="px-5 min-h-[42px] rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
          >
            {savingProfile ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      )}

      {postModalOpen && <QuickPostLauncherModal onClose={() => setPostModalOpen(false)} />}
    </div>
  );
}
