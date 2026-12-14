import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Star,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useApp, type FirestoreCollectionName } from '../contexts/AppContext';
import type { ModerationStatus } from '../types';

interface AdminUnifiedRow {
  col: FirestoreCollectionName;
  id: string;
  kind: string;
  title: string;
  subtitle: string;
  area: string;
  status: ModerationStatus;
  is_verified: boolean;
  is_featured: boolean;
}

export function AdminPage() {
  const {
    t,
    user,
    authReady,
    isAdmin,
    signInWithGoogle,
    adminPosts,
    refreshAdminPosts,
    moderatePost,
    deletePost,
  } = useApp();

  const [queueFilter, setQueueFilter] = useState<'pending' | 'all'>('pending');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (authReady && isAdmin) {
      refreshAdminPosts().catch(() => {});
    }
  }, [authReady, isAdmin, refreshAdminPosts]);

  if (!authReady) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center text-sm text-slate-500">
        Verifying moderator access...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h1 className="font-display font-extrabold text-2xl text-[#0F172A]">{t.admin.title}</h1>
          <p className="text-sm text-slate-600 mt-2 mb-6">{t.admin.restricted}</p>
          {!user && (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="px-6 min-h-[44px] rounded-xl bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
            >
              {t.actions.loginWithGoogle}
            </button>
          )}
        </div>
      </div>
    );
  }

  const allRows: AdminUnifiedRow[] = [
    ...adminPosts.jobs.map((j) => ({
      col: 'jobs' as const,
      id: j.id,
      kind: 'Job',
      title: j.title,
      subtitle: `${j.company} · ${j.salary}`,
      area: j.village_area,
      status: j.status,
      is_verified: j.is_verified,
      is_featured: j.is_featured,
    })),
    ...adminPosts.businesses.map((b) => ({
      col: 'businesses' as const,
      id: b.id,
      kind: 'Business',
      title: b.name,
      subtitle: `${b.category} · ${b.address}`,
      area: b.village_area,
      status: b.status,
      is_verified: b.is_verified,
      is_featured: b.is_featured,
    })),
    ...adminPosts.services.map((s) => ({
      col: 'services' as const,
      id: s.id,
      kind: 'Service',
      title: s.name,
      subtitle: `${s.skill} · ${s.serviceArea}`,
      area: s.village_area,
      status: s.status,
      is_verified: s.is_verified,
      is_featured: s.is_featured,
    })),
    ...adminPosts.listings.map((l) => ({
      col: 'listings' as const,
      id: l.id,
      kind: l.listingType,
      title: l.title,
      subtitle: `${l.subCategory} · ${l.location}`,
      area: l.village_area,
      status: l.status,
      is_verified: l.is_verified,
      is_featured: l.is_featured,
    })),
    ...adminPosts.townUpdates.map((u) => ({
      col: 'town_updates' as const,
      id: u.id,
      kind: 'Town Update',
      title: u.title,
      subtitle: `${u.category} · ${u.timingInfo}`,
      area: u.village_area,
      status: u.status,
      is_verified: u.is_verified,
      is_featured: u.is_featured,
    })),
  ];

  const pendingCount = allRows.filter((r) => r.status === 'pending').length;
  const approvedCount = allRows.filter((r) => r.status === 'approved').length;
  const visibleRows = queueFilter === 'pending' ? allRows.filter((r) => r.status === 'pending') : allRows;

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await refreshAdminPosts();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0D9488] mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Administrator · {user.email}</span>
          </div>
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#0F172A] tracking-tight">
            {t.admin.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1">{t.admin.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#0F172A] cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span>Refresh Queue</span>
        </button>
      </div>

      {/* Summary Strip */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Pending Review</div>
          <div className="font-mono font-bold text-2xl sm:text-3xl text-amber-600 mt-1 tabular-nums">
            {pendingCount}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Approved Live</div>
          <div className="font-mono font-bold text-2xl sm:text-3xl text-[#16A34A] mt-1 tabular-nums">
            {approvedCount}
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5">
          <div className="text-xs font-medium text-slate-500">Total Firestore Docs</div>
          <div className="font-mono font-bold text-2xl sm:text-3xl text-[#0F172A] mt-1 tabular-nums">
            {allRows.length}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mt-6 flex items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setQueueFilter('pending')}
          className={`px-4 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            queueFilter === 'pending' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-slate-600'
          }`}
        >
          {t.admin.pendingQueue} ({pendingCount})
        </button>
        <button
          type="button"
          onClick={() => setQueueFilter('all')}
          className={`px-4 min-h-[38px] rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            queueFilter === 'all' ? 'bg-white text-[#0F172A] shadow-xs' : 'text-slate-600'
          }`}
        >
          {t.admin.allListings} ({allRows.length})
        </button>
      </div>

      {/* Moderation List */}
      <div className="mt-6 bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
        {visibleRows.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            {queueFilter === 'pending'
              ? 'All caught up! No pending resident submissions waiting for review.'
              : 'No community submissions in Firestore yet. New posts submitted via forms appear here.'}
          </div>
        ) : (
          visibleRows.map((row) => (
            <div
              key={`${row.col}-${row.id}`}
              className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 text-xs">
                  <span className="font-semibold text-[#0D9488] capitalize">{row.kind}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-slate-500">{row.area}</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span
                    className={`font-semibold capitalize ${
                      row.status === 'approved'
                        ? 'text-[#16A34A]'
                        : row.status === 'rejected'
                          ? 'text-red-600'
                          : 'text-amber-600'
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
                <div className="font-display font-bold text-base text-[#0F172A] mt-1">
                  {row.title}
                </div>
                <div className="text-xs text-slate-500 mt-0.5 truncate">{row.subtitle}</div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {row.status !== 'approved' && (
                  <button
                    type="button"
                    onClick={() => moderatePost(row.col, row.id, { status: 'approved' })}
                    className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-lg bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{t.admin.approve}</span>
                  </button>
                )}

                {row.status !== 'rejected' && (
                  <button
                    type="button"
                    onClick={() => moderatePost(row.col, row.id, { status: 'rejected' })}
                    className="inline-flex items-center gap-1.5 px-3.5 min-h-[38px] rounded-lg border border-red-200 hover:bg-red-50 text-red-700 text-xs font-semibold cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>{t.admin.reject}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => moderatePost(row.col, row.id, { is_verified: !row.is_verified })}
                  className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg border text-xs font-semibold cursor-pointer ${
                    row.is_verified
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{row.is_verified ? 'Verified' : 'Verify'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => moderatePost(row.col, row.id, { is_featured: !row.is_featured })}
                  className={`inline-flex items-center gap-1.5 px-3 min-h-[38px] rounded-lg border text-xs font-semibold cursor-pointer ${
                    row.is_featured
                      ? 'bg-orange-50 border-orange-300 text-[#EA580C]'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Star className="w-3.5 h-3.5" fill={row.is_featured ? 'currentColor' : 'none'} />
                  <span>{row.is_featured ? 'Featured' : 'Feature'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => deletePost(row.col, row.id)}
                  aria-label={t.admin.delete}
                  className="inline-flex items-center justify-center w-9 min-h-[38px] rounded-lg border border-slate-200 hover:border-red-300 hover:bg-red-50 text-slate-500 hover:text-red-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
