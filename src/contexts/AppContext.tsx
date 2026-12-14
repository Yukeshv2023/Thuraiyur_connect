import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { TRANSLATIONS, type Translations } from '../lib/i18n';
import {
  CURATED_BUSINESSES,
  CURATED_JOBS,
  CURATED_LISTINGS,
  CURATED_SERVICES,
  CURATED_TOWN_UPDATES,
} from '../data/thuraiyurData';
import type {
  BusinessItem,
  ClassifiedListing,
  JobItem,
  Language,
  ModerationStatus,
  ServiceProviderItem,
  TownUpdateItem,
  UserProfile,
} from '../types';
import { clampText, normalizeWhatsappDigits, sanitizeImageUrl } from '../lib/contact';
import { SCHEMA_LIMITS } from '../types';

export type FirestoreCollectionName = 'jobs' | 'businesses' | 'services' | 'listings' | 'town_updates';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Translations;
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  profile: UserProfile | null;
  signInWithGoogle: () => Promise<boolean>;
  logout: () => Promise<void>;
  jobs: JobItem[];
  businesses: BusinessItem[];
  services: ServiceProviderItem[];
  listings: ClassifiedListing[];
  townUpdates: TownUpdateItem[];
  myPosts: {
    jobs: JobItem[];
    businesses: BusinessItem[];
    services: ServiceProviderItem[];
    listings: ClassifiedListing[];
    townUpdates: TownUpdateItem[];
  };
  adminPosts: {
    jobs: JobItem[];
    businesses: BusinessItem[];
    services: ServiceProviderItem[];
    listings: ClassifiedListing[];
    townUpdates: TownUpdateItem[];
  };
  loadingData: boolean;
  refreshPublicData: () => Promise<void>;
  refreshUserPosts: () => Promise<void>;
  refreshAdminPosts: () => Promise<void>;
  toggleSaveItem: (itemId: string) => Promise<void>;
  updateProfileInfo: (patch: { displayName: string; phone: string; village_area: string }) => Promise<void>;
  submitJob: (input: Omit<JobItem, 'id' | 'authorId' | 'authorName' | 'status' | 'is_verified' | 'is_featured' | 'createdAt' | 'updatedAt' | 'source'>) => Promise<void>;
  submitBusiness: (input: Omit<BusinessItem, 'id' | 'authorId' | 'rating' | 'reviewCount' | 'status' | 'is_verified' | 'is_featured' | 'createdAt' | 'updatedAt' | 'source'>) => Promise<void>;
  submitService: (input: Omit<ServiceProviderItem, 'id' | 'authorId' | 'status' | 'is_verified' | 'is_featured' | 'createdAt' | 'updatedAt' | 'source'>) => Promise<void>;
  submitListing: (input: Omit<ClassifiedListing, 'id' | 'authorId' | 'authorName' | 'status' | 'is_verified' | 'is_featured' | 'createdAt' | 'updatedAt' | 'source'>) => Promise<void>;
  submitTownUpdate: (input: Omit<TownUpdateItem, 'id' | 'authorId' | 'status' | 'is_verified' | 'is_featured' | 'createdAt' | 'updatedAt' | 'source'>) => Promise<void>;
  moderatePost: (
    col: FirestoreCollectionName,
    id: string,
    patch: { status?: ModerationStatus; is_verified?: boolean; is_featured?: boolean }
  ) => Promise<void>;
  deletePost: (col: FirestoreCollectionName, id: string) => Promise<void>;
  toast: { message: string; tone: 'success' | 'error' | 'info' } | null;
  showToast: (message: string, tone?: 'success' | 'error' | 'info') => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('thuraiyur_lang');
      return saved === 'ta' ? 'ta' : 'en';
    } catch {
      return 'en';
    }
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'error' | 'info' } | null>(null);

  const [liveJobs, setLiveJobs] = useState<JobItem[]>([]);
  const [liveBusinesses, setLiveBusinesses] = useState<BusinessItem[]>([]);
  const [liveServices, setLiveServices] = useState<ServiceProviderItem[]>([]);
  const [liveListings, setLiveListings] = useState<ClassifiedListing[]>([]);
  const [liveUpdates, setLiveUpdates] = useState<TownUpdateItem[]>([]);

  const [myPosts, setMyPosts] = useState<AppContextValue['myPosts']>({
    jobs: [],
    businesses: [],
    services: [],
    listings: [],
    townUpdates: [],
  });

  const [adminPosts, setAdminPosts] = useState<AppContextValue['adminPosts']>({
    jobs: [],
    businesses: [],
    services: [],
    listings: [],
    townUpdates: [],
  });

  const showToast = useCallback((message: string, tone: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem('thuraiyur_lang', next);
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ta' : 'en');
  }, [lang, setLang]);

  const refreshPublicData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [jobsSnap, bizSnap, srvSnap, lstSnap, updSnap] = await Promise.all([
        getDocs(query(collection(db, 'jobs'), where('status', '==', 'approved'), limit(40))),
        getDocs(query(collection(db, 'businesses'), where('status', '==', 'approved'), limit(40))),
        getDocs(query(collection(db, 'services'), where('status', '==', 'approved'), limit(40))),
        getDocs(query(collection(db, 'listings'), where('status', '==', 'approved'), limit(50))),
        getDocs(query(collection(db, 'town_updates'), where('status', '==', 'approved'), limit(40))),
      ]);

      setLiveJobs(jobsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JobItem, 'id'>), source: 'firestore' })));
      setLiveBusinesses(
        bizSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BusinessItem, 'id'>), source: 'firestore' }))
      );
      setLiveServices(
        srvSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceProviderItem, 'id'>), source: 'firestore' }))
      );
      setLiveListings(
        lstSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ClassifiedListing, 'id'>), source: 'firestore' }))
      );
      setLiveUpdates(
        updSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<TownUpdateItem, 'id'>), source: 'firestore' }))
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'public-collections');
    } finally {
      setLoadingData(false);
    }
  }, []);

  const refreshUserPosts = useCallback(async () => {
    const uid = auth.currentUser?.uid;
    if (!uid) {
      setMyPosts({ jobs: [], businesses: [], services: [], listings: [], townUpdates: [] });
      return;
    }
    try {
      const [jobsSnap, bizSnap, srvSnap, lstSnap, updSnap] = await Promise.all([
        getDocs(query(collection(db, 'jobs'), where('authorId', '==', uid), limit(30))),
        getDocs(query(collection(db, 'businesses'), where('authorId', '==', uid), limit(30))),
        getDocs(query(collection(db, 'services'), where('authorId', '==', uid), limit(30))),
        getDocs(query(collection(db, 'listings'), where('authorId', '==', uid), limit(30))),
        getDocs(query(collection(db, 'town_updates'), where('authorId', '==', uid), limit(30))),
      ]);
      setMyPosts({
        jobs: jobsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JobItem, 'id'>), source: 'firestore' })),
        businesses: bizSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BusinessItem, 'id'>), source: 'firestore' })),
        services: srvSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ServiceProviderItem, 'id'>),
          source: 'firestore',
        })),
        listings: lstSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ClassifiedListing, 'id'>),
          source: 'firestore',
        })),
        townUpdates: updSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TownUpdateItem, 'id'>),
          source: 'firestore',
        })),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'user-posts');
    }
  }, []);

  const refreshAdminPosts = useCallback(async () => {
    if (!isAdmin || !auth.currentUser) return;
    try {
      const [jobsSnap, bizSnap, srvSnap, lstSnap, updSnap] = await Promise.all([
        getDocs(query(collection(db, 'jobs'), limit(50))),
        getDocs(query(collection(db, 'businesses'), limit(50))),
        getDocs(query(collection(db, 'services'), limit(50))),
        getDocs(query(collection(db, 'listings'), limit(50))),
        getDocs(query(collection(db, 'town_updates'), limit(50))),
      ]);
      setAdminPosts({
        jobs: jobsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<JobItem, 'id'>), source: 'firestore' })),
        businesses: bizSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BusinessItem, 'id'>), source: 'firestore' })),
        services: srvSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ServiceProviderItem, 'id'>),
          source: 'firestore',
        })),
        listings: lstSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ClassifiedListing, 'id'>),
          source: 'firestore',
        })),
        townUpdates: updSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TownUpdateItem, 'id'>),
          source: 'firestore',
        })),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'admin-moderation');
    }
  }, [isAdmin]);

  // Initial public approved data fetch
  useEffect(() => {
    refreshPublicData().catch(() => {
      setLoadingData(false);
    });
  }, [refreshPublicData]);

  // Auth listener & user profile / admin check
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setIsAdmin(false);
        setProfile(null);
        setMyPosts({ jobs: [], businesses: [], services: [], listings: [], townUpdates: [] });
        setAdminPosts({ jobs: [], businesses: [], services: [], listings: [], townUpdates: [] });
        setAuthReady(true);
        return;
      }

      // Check bootstrapped or /admins/{uid} admin access
      let adminStatus =
        currentUser.emailVerified === true &&
        currentUser.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase();

      if (!adminStatus && currentUser.emailVerified) {
        try {
          const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
          adminStatus = adminSnap.exists();
        } catch {
          adminStatus = false;
        }
      }
      setIsAdmin(adminStatus);

      // Load or create user profile strictly adhering to isValidUserProfile
      const profileRef = doc(db, 'users', currentUser.uid);
      try {
        const snap = await getDoc(profileRef);
        if (snap.exists()) {
          setProfile(snap.data() as UserProfile);
        } else if (currentUser.emailVerified) {
          const initialProfile: UserProfile = {
            uid: currentUser.uid,
            displayName: clampText(currentUser.displayName || 'Thuraiyur Resident', 100),
            email: clampText(currentUser.email || '', 160),
            phone: '',
            village_area: 'Thuraiyur Town',
            photoURL: sanitizeImageUrl(currentUser.photoURL || ''),
            savedListingIds: [],
          };
          await setDoc(profileRef, {
            ...initialProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          setProfile(initialProfile);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, `users/${currentUser.uid}`);
      }

      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (authReady && user) {
      refreshUserPosts().catch(() => {});
    }
  }, [authReady, user, refreshUserPosts]);

  useEffect(() => {
    if (authReady && user && isAdmin) {
      refreshAdminPosts().catch(() => {});
    }
  }, [authReady, user, isAdmin, refreshAdminPosts]);

  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    try {
      await signInWithPopup(auth, googleProvider);
      showToast(lang === 'ta' ? 'வெற்றிகரமாக உள்நுழைந்துவிட்டீர்கள்!' : 'Signed in to Thuraiyur Connect.');
      return true;
    } catch (error) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        showToast(
          lang === 'ta' ? 'Google உள்நுழைவு ரத்து செய்யப்பட்டது.' : 'Google sign-in was cancelled.',
          'info'
        );
      } else {
        const msg = error instanceof Error ? error.message : 'Sign-in failed';
        showToast(msg, 'error');
      }
      return false;
    }
  }, [lang, showToast]);

  const logout = useCallback(async () => {
    await signOut(auth);
    showToast(lang === 'ta' ? 'வெளியேறிவிட்டீர்கள்.' : 'Logged out successfully.', 'info');
  }, [lang, showToast]);

  const toggleSaveItem = useCallback(
    async (itemId: string) => {
      if (!user || !profile) {
        showToast(
          lang === 'ta' ? 'பட்டியலை சேமிக்க Google மூலம் உள்நுழையுங்கள்.' : 'Please sign in with Google to save items.',
          'info'
        );
        return;
      }
      const existingIds = profile.savedListingIds || [];
      const exists = existingIds.includes(itemId);
      const nextIds = exists
        ? existingIds.filter((id) => id !== itemId)
        : [itemId, ...existingIds].slice(0, SCHEMA_LIMITS.SAVED_IDS_MAX);

      const profileRef = doc(db, 'users', user.uid);
      try {
        await updateDoc(profileRef, {
          savedListingIds: nextIds,
          updatedAt: serverTimestamp(),
        });
        setProfile({ ...profile, savedListingIds: nextIds });
        showToast(
          exists
            ? lang === 'ta'
              ? 'சேமிப்பிலிருந்து நீக்கப்பட்டது'
              : 'Removed from saved list'
            : lang === 'ta'
              ? 'உங்கள் கணக்கில் சேமிக்கப்பட்டது'
              : 'Saved to your account'
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user, profile, lang, showToast]
  );

  const updateProfileInfo = useCallback(
    async (patch: { displayName: string; phone: string; village_area: string }) => {
      if (!user || !profile) return;
      const cleanName = clampText(patch.displayName, 100);
      const cleanPhone = patch.phone.replace(/[^0-9+\-\s]/g, '').slice(0, 20);
      const cleanVillage = clampText(patch.village_area, 80);
      const profileRef = doc(db, 'users', user.uid);
      try {
        await updateDoc(profileRef, {
          displayName: cleanName || profile.displayName,
          phone: cleanPhone,
          village_area: cleanVillage || 'Thuraiyur Town',
          updatedAt: serverTimestamp(),
        });
        setProfile({
          ...profile,
          displayName: cleanName || profile.displayName,
          phone: cleanPhone,
          village_area: cleanVillage || 'Thuraiyur Town',
        });
        showToast(lang === 'ta' ? 'சுயவிவரம் புதுப்பிக்கப்பட்டது' : 'Profile updated.');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
      }
    },
    [user, profile, lang, showToast]
  );

  const submitJob: AppContextValue['submitJob'] = useCallback(
    async (input) => {
      if (!user) throw new Error('Sign in required');
      const wa = normalizeWhatsappDigits(input.whatsappNumber || input.contactPhone);
      const payload = {
        title: clampText(input.title, SCHEMA_LIMITS.TITLE_MAX),
        company: clampText(input.company, SCHEMA_LIMITS.COMPANY_MAX),
        category: input.category,
        location: clampText(input.location, SCHEMA_LIMITS.LOCATION_MAX),
        village_area: clampText(input.village_area, SCHEMA_LIMITS.VILLAGE_MAX),
        salary: clampText(input.salary, SCHEMA_LIMITS.SALARY_MAX),
        jobType: clampText(input.jobType, 40),
        description: clampText(input.description, SCHEMA_LIMITS.DESC_MAX),
        contactPhone: input.contactPhone.replace(/[^0-9+\-\s]/g, '').slice(0, 15),
        whatsappNumber: wa,
        authorId: user.uid,
        authorName: clampText(user.displayName || 'Local Employer', 100),
        status: (isAdmin ? 'approved' : 'pending') as ModerationStatus,
        is_verified: isAdmin,
        is_featured: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await addDoc(collection(db, 'jobs'), payload);
        await Promise.all([refreshUserPosts(), isAdmin ? refreshPublicData() : Promise.resolve(), isAdmin ? refreshAdminPosts() : Promise.resolve()]);
        showToast(
          isAdmin
            ? 'Job published live!'
            : lang === 'ta'
              ? 'வேலை பதிவு சமர்ப்பிக்கப்பட்டது! நிர்வாகி சரிபார்த்தவுடன் வெளியிடப்படும்.'
              : 'Job submitted for admin review! View status in My Account.'
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'jobs');
      }
    },
    [user, isAdmin, lang, refreshPublicData, refreshUserPosts, refreshAdminPosts, showToast]
  );

  const submitBusiness: AppContextValue['submitBusiness'] = useCallback(
    async (input) => {
      if (!user) throw new Error('Sign in required');
      const wa = normalizeWhatsappDigits(input.whatsappNumber || input.contactPhone);
      const payload = {
        name: clampText(input.name, SCHEMA_LIMITS.TITLE_MAX),
        category: input.category,
        address: clampText(input.address, SCHEMA_LIMITS.ADDRESS_MAX),
        village_area: clampText(input.village_area, SCHEMA_LIMITS.VILLAGE_MAX),
        openHour: Math.max(0, Math.min(23, Number(input.openHour) || 9)),
        closeHour: Math.max(0, Math.min(24, Number(input.closeHour) || 21)),
        hoursLabel: clampText(input.hoursLabel, 60),
        rating: 4.5,
        reviewCount: 1,
        description: clampText(input.description, SCHEMA_LIMITS.SHORT_DESC_MAX),
        contactPhone: input.contactPhone.replace(/[^0-9+\-\s]/g, '').slice(0, 15),
        whatsappNumber: wa,
        mapsQuery: clampText(input.mapsQuery || `${input.name}, ${input.address}`, 200),
        authorId: user.uid,
        status: (isAdmin ? 'approved' : 'pending') as ModerationStatus,
        is_verified: isAdmin,
        is_featured: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await addDoc(collection(db, 'businesses'), payload);
        await Promise.all([refreshUserPosts(), isAdmin ? refreshPublicData() : Promise.resolve(), isAdmin ? refreshAdminPosts() : Promise.resolve()]);
        showToast(
          isAdmin
            ? 'Business published live!'
            : lang === 'ta'
              ? 'உங்கள் கடை பதிவு சமர்ப்பிக்கப்பட்டது! சரிபார்ப்பிற்கு பிறகு வெளியிடப்படும்.'
              : 'Business submitted for review! Check status in My Account.'
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'businesses');
      }
    },
    [user, isAdmin, lang, refreshPublicData, refreshUserPosts, refreshAdminPosts, showToast]
  );

  const submitService: AppContextValue['submitService'] = useCallback(
    async (input) => {
      if (!user) throw new Error('Sign in required');
      const wa = normalizeWhatsappDigits(input.whatsappNumber || input.contactPhone);
      const payload = {
        name: clampText(input.name, 100),
        skill: input.skill,
        serviceArea: clampText(input.serviceArea, 140),
        village_area: clampText(input.village_area, SCHEMA_LIMITS.VILLAGE_MAX),
        experienceYears: Math.max(0, Math.min(60, Number(input.experienceYears) || 1)),
        workingHours: clampText(input.workingHours, 60),
        description: clampText(input.description, SCHEMA_LIMITS.SHORT_DESC_MAX),
        contactPhone: input.contactPhone.replace(/[^0-9+\-\s]/g, '').slice(0, 15),
        whatsappNumber: wa,
        authorId: user.uid,
        status: (isAdmin ? 'approved' : 'pending') as ModerationStatus,
        is_verified: isAdmin,
        is_featured: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await addDoc(collection(db, 'services'), payload);
        await Promise.all([refreshUserPosts(), isAdmin ? refreshPublicData() : Promise.resolve(), isAdmin ? refreshAdminPosts() : Promise.resolve()]);
        showToast(
          isAdmin
            ? 'Service provider published live!'
            : lang === 'ta'
              ? 'சேவையாளர் விவரம் சமர்ப்பிக்கப்பட்டது!'
              : 'Technician profile submitted for admin review!'
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'services');
      }
    },
    [user, isAdmin, lang, refreshPublicData, refreshUserPosts, refreshAdminPosts, showToast]
  );

  const submitListing: AppContextValue['submitListing'] = useCallback(
    async (input) => {
      if (!user) throw new Error('Sign in required');
      const wa = normalizeWhatsappDigits(input.whatsappNumber || input.contactPhone);
      const payload = {
        listingType: input.listingType,
        subCategory: clampText(input.subCategory, 40),
        title: clampText(input.title, SCHEMA_LIMITS.LISTING_TITLE_MAX),
        description: clampText(input.description, SCHEMA_LIMITS.DESC_MAX),
        price: Math.max(0, Math.min(100000000, Number(input.price) || 0)),
        deposit: Math.max(0, Math.min(100000000, Number(input.deposit) || 0)),
        condition: clampText(input.condition, 40),
        location: clampText(input.location, SCHEMA_LIMITS.LOCATION_MAX),
        village_area: clampText(input.village_area, SCHEMA_LIMITS.VILLAGE_MAX),
        contactPhone: input.contactPhone.replace(/[^0-9+\-\s]/g, '').slice(0, 15),
        whatsappNumber: wa,
        imageUrl: sanitizeImageUrl(input.imageUrl || ''),
        authorId: user.uid,
        authorName: clampText(user.displayName || 'Thuraiyur Resident', 100),
        status: (isAdmin ? 'approved' : 'pending') as ModerationStatus,
        is_verified: isAdmin,
        is_featured: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await addDoc(collection(db, 'listings'), payload);
        await Promise.all([refreshUserPosts(), isAdmin ? refreshPublicData() : Promise.resolve(), isAdmin ? refreshAdminPosts() : Promise.resolve()]);
        showToast(
          isAdmin
            ? 'Listing published live!'
            : lang === 'ta'
              ? 'விளம்பரம் சமர்ப்பிக்கப்பட்டது! சரிபார்ப்பிற்கு பிறகு வெளியிடப்படும்.'
              : 'Listing submitted for admin approval!'
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'listings');
      }
    },
    [user, isAdmin, lang, refreshPublicData, refreshUserPosts, refreshAdminPosts, showToast]
  );

  const submitTownUpdate: AppContextValue['submitTownUpdate'] = useCallback(
    async (input) => {
      if (!user) throw new Error('Sign in required');
      const payload = {
        category: input.category,
        title: clampText(input.title, SCHEMA_LIMITS.UPDATE_TITLE_MAX),
        titleTa: clampText(input.titleTa || input.title, 200),
        summary: clampText(input.summary, SCHEMA_LIMITS.DESC_MAX),
        summaryTa: clampText(input.summaryTa || input.summary, SCHEMA_LIMITS.DESC_MAX),
        routeOrLocation: clampText(input.routeOrLocation || '', 140),
        timingInfo: clampText(input.timingInfo || '', 120),
        village_area: clampText(input.village_area, SCHEMA_LIMITS.VILLAGE_MAX),
        authorId: user.uid,
        status: (isAdmin ? 'approved' : 'pending') as ModerationStatus,
        is_verified: isAdmin,
        is_featured: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await addDoc(collection(db, 'town_updates'), payload);
        await Promise.all([refreshUserPosts(), isAdmin ? refreshPublicData() : Promise.resolve(), isAdmin ? refreshAdminPosts() : Promise.resolve()]);
        showToast(
          isAdmin
            ? 'Town update published!'
            : lang === 'ta'
              ? 'ஊர் தகவல் சமர்ப்பிக்கப்பட்டது!'
              : 'Town announcement submitted for review!'
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, 'town_updates');
      }
    },
    [user, isAdmin, lang, refreshPublicData, refreshUserPosts, refreshAdminPosts, showToast]
  );

  const moderatePost: AppContextValue['moderatePost'] = useCallback(
    async (col, id, patch) => {
      if (!isAdmin) return;
      try {
        await updateDoc(doc(db, col, id), {
          ...patch,
          updatedAt: serverTimestamp(),
        });
        await Promise.all([refreshAdminPosts(), refreshPublicData(), refreshUserPosts()]);
        showToast('Moderation update saved.');
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `${col}/${id}`);
      }
    },
    [isAdmin, refreshAdminPosts, refreshPublicData, refreshUserPosts, showToast]
  );

  const deletePost: AppContextValue['deletePost'] = useCallback(
    async (col, id) => {
      try {
        await deleteDoc(doc(db, col, id));
        await Promise.all([refreshUserPosts(), refreshPublicData(), isAdmin ? refreshAdminPosts() : Promise.resolve()]);
        showToast(lang === 'ta' ? 'பதிவு நீக்கப்பட்டது.' : 'Post deleted.', 'info');
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `${col}/${id}`);
      }
    },
    [isAdmin, lang, refreshAdminPosts, refreshPublicData, refreshUserPosts, showToast]
  );

  const jobs = useMemo(() => [...liveJobs, ...CURATED_JOBS], [liveJobs]);
  const businesses = useMemo(() => [...liveBusinesses, ...CURATED_BUSINESSES], [liveBusinesses]);
  const services = useMemo(() => [...liveServices, ...CURATED_SERVICES], [liveServices]);
  const listings = useMemo(() => [...liveListings, ...CURATED_LISTINGS], [liveListings]);
  const townUpdates = useMemo(() => [...liveUpdates, ...CURATED_TOWN_UPDATES], [liveUpdates]);

  const value: AppContextValue = {
    lang,
    setLang,
    toggleLang,
    t: TRANSLATIONS[lang],
    user,
    authReady,
    isAdmin,
    profile,
    signInWithGoogle,
    logout,
    jobs,
    businesses,
    services,
    listings,
    townUpdates,
    myPosts,
    adminPosts,
    loadingData,
    refreshPublicData,
    refreshUserPosts,
    refreshAdminPosts,
    toggleSaveItem,
    updateProfileInfo,
    submitJob,
    submitBusiness,
    submitService,
    submitListing,
    submitTownUpdate,
    moderatePost,
    deletePost,
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
