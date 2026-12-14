import React, { useState } from 'react';
import {
  Briefcase,
  Building2,
  Megaphone,
  Search,
  ShoppingBag,
  Store,
  Wrench,
  X,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import {
  SCHEMA_LIMITS,
  THURAIYUR_AREAS,
  type BusinessCategory,
  type JobCategory,
  type ListingType,
  type ServiceSkill,
  type TownUpdateCategory,
} from '../types';

export type PostModalType =
  | 'job'
  | 'business'
  | 'service'
  | 'marketplace'
  | 'rental'
  | 'lost-found'
  | 'update';

export function QuickPostLauncherModal({ onClose }: { onClose: () => void }) {
  const { t, lang } = useApp();
  const [selected, setSelected] = useState<PostModalType | null>(null);

  if (selected) {
    return <SubmissionFormModal type={selected} onClose={onClose} />;
  }

  const options: { id: PostModalType; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
    {
      id: 'job',
      label: t.actions.postJob,
      desc: lang === 'ta' ? 'கடை, நிறுவனம் அல்லது தினக்கூலி வேலை' : 'Hire staff, drivers, freshers or daily helpers',
      icon: Briefcase,
    },
    {
      id: 'business',
      label: t.actions.addBusiness,
      desc: lang === 'ta' ? 'உங்கள் கடையை துறையூர் வழிகாட்டியில் சேர்க்க' : 'List your shop with Call, WhatsApp & Maps',
      icon: Store,
    },
    {
      id: 'service',
      label: t.actions.addService,
      desc: lang === 'ta' ? 'எலக்ட்ரீஷியன், பிளம்பர், ஏசி, மெக்கானிக்' : 'Offer electrician, plumbing, AC or repair services',
      icon: Wrench,
    },
    {
      id: 'marketplace',
      label: lang === 'ta' ? 'பொருள் விற்க (Buy & Sell)' : 'Sell Pre-Owned Item',
      desc: lang === 'ta' ? 'பைக், மொபைல், பர்னிச்சர், விவசாய கருவி' : 'Post used bikes, phones, furniture or agri tools',
      icon: ShoppingBag,
    },
    {
      id: 'rental',
      label: lang === 'ta' ? 'வாடகை வீடு / கடை பதிவிடு' : 'Post Rental House / Shop',
      desc: lang === 'ta' ? 'வீடுகள், தனி அறை, பிஜி, வணிக கடைகள்' : 'List house, room, PG or commercial space',
      icon: Building2,
    },
    {
      id: 'lost-found',
      label: lang === 'ta' ? 'காணாமல் போனவை / கிடைத்தவை' : 'Report Lost or Found Item',
      desc: lang === 'ta' ? 'தொலைந்த மொபைல், ஆவணங்கள், சாவி' : 'Help reunite lost documents, keys or phones',
      icon: Search,
    },
    {
      id: 'update',
      label: t.actions.postUpdate,
      desc: lang === 'ta' ? 'பஸ் தகவல், கோவில் திருவிழா, ஊர் அறிவிப்பு' : 'Share bus updates, temple festivals or civic alerts',
      icon: Megaphone,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="font-display font-bold text-lg text-[#0F172A]">
              {lang === 'ta' ? 'எதை பதிவிட விரும்புகிறீர்கள்?' : 'What would you like to post?'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'ta'
                ? 'துறையூர் மக்களுக்கு இலவசமாக பதிவிடுங்கள்.'
                : 'Free community submissions reviewed by Thuraiyur Connect moderators.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.actions.close}
            className="w-10 h-10 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          {options.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelected(opt.id)}
                className="text-left p-4 rounded-xl border border-slate-200 hover:border-[#EA580C] hover:bg-orange-50/40 transition-colors flex items-start gap-3 cursor-pointer"
              >
                <span className="w-10 h-10 rounded-lg bg-slate-100 text-[#0F172A] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#EA580C]" />
                </span>
                <div>
                  <div className="font-semibold text-sm text-[#0F172A]">{opt.label}</div>
                  <div className="text-xs text-slate-500 mt-0.5 leading-snug">{opt.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function SubmissionFormModal({
  type,
  onClose,
}: {
  type: PostModalType;
  onClose: () => void;
}) {
  const {
    user,
    signInWithGoogle,
    t,
    lang,
    submitJob,
    submitBusiness,
    submitService,
    submitListing,
    submitTownUpdate,
  } = useApp();

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Shared & domain form fields
  const [title, setTitle] = useState('');
  const [titleTa, setTitleTa] = useState('');
  const [company, setCompany] = useState('');
  const [jobCategory, setJobCategory] = useState<JobCategory>('company');
  const [bizCategory, setBizCategory] = useState<BusinessCategory>('grocery');
  const [serviceSkill, setServiceSkill] = useState<ServiceSkill>('electrician');
  const [updateCategory, setUpdateCategory] = useState<TownUpdateCategory>('news');
  const [subCategory, setSubCategory] = useState(
    type === 'rental' ? 'house' : type === 'lost-found' ? 'lost' : 'bikes'
  );
  const [location, setLocation] = useState('');
  const [villageArea, setVillageArea] = useState<string>(THURAIYUR_AREAS[0]);
  const [salary, setSalary] = useState('');
  const [jobType, setJobType] = useState('Full-Time');
  const [openHour, setOpenHour] = useState(9);
  const [closeHour, setCloseHour] = useState(21);
  const [hoursLabel, setHoursLabel] = useState('9:00 AM – 9:00 PM');
  const [experienceYears, setExperienceYears] = useState(3);
  const [price, setPrice] = useState('');
  const [deposit, setDeposit] = useState('');
  const [condition, setCondition] = useState(
    type === 'rental' ? 'Available' : type === 'lost-found' ? 'Lost' : 'Good'
  );
  const [imageUrl, setImageUrl] = useState('');
  const [timingInfo, setTimingInfo] = useState('');
  const [description, setDescription] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');

  if (!user) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
        <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-center">
          <h2 className="font-display font-bold text-lg text-[#0F172A]">
            {lang === 'ta' ? 'பதிவிட உள்நுழையுங்கள்' : 'Sign in to post on Thuraiyur Connect'}
          </h2>
          <p className="text-sm text-slate-600 mt-2 mb-6">{t.dashboard.signInPrompt}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={signInWithGoogle}
              className="px-5 min-h-[44px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold cursor-pointer"
            >
              {t.actions.loginWithGoogle}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 min-h-[44px] rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
            >
              {t.actions.cancel}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const validatePhone = () => {
    if (type === 'update') return true;
    const clean = contactPhone.trim();
    if (!SCHEMA_LIMITS.PHONE_REGEX.test(clean) || clean.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (title.trim().length < 3) {
      setErrorMsg('Please enter a descriptive title (at least 3 characters).');
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg('Please provide a clear description (at least 10 characters).');
      return;
    }
    if (!validatePhone()) return;

    setSubmitting(true);
    try {
      const wa = whatsappNumber.trim() || contactPhone.trim();
      if (type === 'job') {
        await submitJob({
          title,
          company: company || 'Local Employer',
          category: jobCategory,
          location: location || villageArea,
          village_area: villageArea,
          salary: salary || 'As per experience',
          jobType,
          description,
          contactPhone,
          whatsappNumber: wa,
        });
      } else if (type === 'business') {
        await submitBusiness({
          name: title,
          category: bizCategory,
          address: location || `${villageArea}, Thuraiyur`,
          village_area: villageArea,
          openHour,
          closeHour,
          hoursLabel,
          description,
          contactPhone,
          whatsappNumber: wa,
          mapsQuery: `${title} ${location || villageArea}`,
        });
      } else if (type === 'service') {
        await submitService({
          name: title,
          skill: serviceSkill,
          serviceArea: location || `${villageArea} & Thuraiyur`,
          village_area: villageArea,
          experienceYears,
          workingHours: hoursLabel,
          description,
          contactPhone,
          whatsappNumber: wa,
        });
      } else if (type === 'marketplace' || type === 'rental' || type === 'lost-found') {
        const listingType: ListingType = type;
        await submitListing({
          listingType,
          subCategory,
          title,
          description,
          price: type === 'lost-found' ? 0 : Number(price) || 0,
          deposit: type === 'rental' ? Number(deposit) || 0 : 0,
          condition: type === 'lost-found' ? (subCategory === 'found' ? 'Found' : 'Lost') : condition,
          location: location || villageArea,
          village_area: villageArea,
          contactPhone,
          whatsappNumber: wa,
          imageUrl,
        });
      } else if (type === 'update') {
        await submitTownUpdate({
          category: updateCategory,
          title,
          titleTa,
          summary: description,
          summaryTa: description,
          routeOrLocation: location || villageArea,
          timingInfo: timingInfo || 'Today',
          village_area: villageArea,
        });
      }
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const headingMap: Record<PostModalType, string> = {
    job: t.actions.postJob,
    business: t.actions.addBusiness,
    service: t.actions.addService,
    marketplace: lang === 'ta' ? 'பொருள் விற்பனை விளம்பரம்' : 'Post Buy & Sell Item',
    rental: lang === 'ta' ? 'வாடகை வீடு / கடை பதிவிடு' : 'Post Rental Listing',
    'lost-found': lang === 'ta' ? 'காணாமல் போனவை / கிடைத்தவை' : 'Post Lost & Found Report',
    update: t.actions.postUpdate,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-display font-bold text-lg text-[#0F172A]">{headingMap[type]}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.actions.close}
            className="w-10 h-10 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {type === 'business'
                ? 'Shop / Business Name *'
                : type === 'service'
                  ? 'Technician / Provider Name *'
                  : type === 'job'
                    ? 'Job Title / Role *'
                    : 'Title *'}
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                type === 'job'
                  ? 'e.g., Sales Staff, Delivery Boy, Accountant'
                  : type === 'business'
                    ? 'e.g., Sri Lakshmi Maligai'
                    : type === 'service'
                      ? 'e.g., S. Kumar — Licensed Electrician'
                      : 'Enter clear title'
              }
              className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          {type === 'update' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tamil Title (Optional / தமிழ் தலைப்பு)
              </label>
              <input
                type="text"
                maxLength={180}
                value={titleTa}
                onChange={(e) => setTitleTa(e.target.value)}
                placeholder="தமிழ் தலைப்பு (விருப்பமானால்)"
                className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#EA580C]"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {type === 'job' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Shop Name *</label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g., Murugan Textiles"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Job Category</label>
                  <select
                    value={jobCategory}
                    onChange={(e) => setJobCategory(e.target.value as JobCategory)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#EA580C]"
                  >
                    <option value="company">Company Vacancy</option>
                    <option value="part-time">Part-Time</option>
                    <option value="freshers">Freshers</option>
                    <option value="daily-wage">Daily Wage</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Salary / Wage *</label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={salary}
                    onChange={(e) => setSalary(e.target.value)}
                    placeholder="e.g., ₹12,000 – ₹15,000 / mo"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Job Type</label>
                  <input
                    type="text"
                    maxLength={40}
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                    placeholder="Full-Time / Part-Time / Shift"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#EA580C]"
                  />
                </div>
              </>
            )}

            {type === 'business' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Shop Category</label>
                  <select
                    value={bizCategory}
                    onChange={(e) => setBizCategory(e.target.value as BusinessCategory)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="grocery">Grocery Shop</option>
                    <option value="textile">Textile Shop</option>
                    <option value="restaurant">Restaurant</option>
                    <option value="mobile">Mobile Shop</option>
                    <option value="electrical">Electrical Shop</option>
                    <option value="medical">Medical Shop</option>
                    <option value="hardware">Hardware Shop</option>
                    <option value="salon">Salon</option>
                    <option value="school">School / College</option>
                    <option value="taxi">Car & Taxi Service</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Opening Hours Label</label>
                  <input
                    type="text"
                    maxLength={60}
                    value={hoursLabel}
                    onChange={(e) => setHoursLabel(e.target.value)}
                    placeholder="9:00 AM – 9:00 PM"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Opens At (0–23 hr)</label>
                  <input
                    type="number"
                    min={0}
                    max={23}
                    value={openHour}
                    onChange={(e) => setOpenHour(Number(e.target.value))}
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Closes At (1–24 hr)</label>
                  <input
                    type="number"
                    min={1}
                    max={24}
                    value={closeHour}
                    onChange={(e) => setCloseHour(Number(e.target.value))}
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
              </>
            )}

            {type === 'service' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Skill / Service</label>
                  <select
                    value={serviceSkill}
                    onChange={(e) => setServiceSkill(e.target.value as ServiceSkill)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="electrician">Electrician</option>
                    <option value="plumber">Plumber</option>
                    <option value="mechanic">Mechanic</option>
                    <option value="ac-repair">AC Repair</option>
                    <option value="carpenter">Carpenter</option>
                    <option value="home-cleaning">Home Cleaning</option>
                    <option value="computer-service">Computer Service</option>
                    <option value="vehicle-repair">Vehicle Repair</option>
                    <option value="car-taxi">Car & Taxi / Driver</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Years of Experience</label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(Number(e.target.value))}
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Working Hours</label>
                  <input
                    type="text"
                    maxLength={60}
                    value={hoursLabel}
                    onChange={(e) => setHoursLabel(e.target.value)}
                    placeholder="8:00 AM – 8:00 PM"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </>
            )}

            {type === 'marketplace' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Item Category</label>
                  <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="bikes">Used Bikes</option>
                    <option value="mobiles">Mobiles</option>
                    <option value="laptops">Laptops</option>
                    <option value="furniture">Furniture</option>
                    <option value="appliances">Home Appliances</option>
                    <option value="agri">Agricultural Equipment</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g., 15000"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Condition</label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="New">New</option>
                    <option value="Like New">Like New</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Photo URL (Optional HTTPS)</label>
                  <input
                    type="url"
                    maxLength={400}
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </>
            )}

            {type === 'rental' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Property Type</label>
                  <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="house">Rental House</option>
                    <option value="room">Single Room</option>
                    <option value="pg">PG Accommodation</option>
                    <option value="shop">Shop Rental</option>
                    <option value="commercial">Commercial Space</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Monthly Rent (₹) *</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g., 6500"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Advance / Deposit (₹)</label>
                  <input
                    type="number"
                    min={0}
                    value={deposit}
                    onChange={(e) => setDeposit(e.target.value)}
                    placeholder="e.g., 25000"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
              </>
            )}

            {type === 'lost-found' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Report Type</label>
                  <select
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="lost">Lost Item</option>
                    <option value="found">Found Item</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Photo URL (Optional HTTPS)</label>
                  <input
                    type="url"
                    maxLength={400}
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </>
            )}

            {type === 'update' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Update Category</label>
                  <select
                    value={updateCategory}
                    onChange={(e) => setUpdateCategory(e.target.value as TownUpdateCategory)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="bus">Bus Timings & Routes</option>
                    <option value="news">Local News</option>
                    <option value="festival">Temple Festival</option>
                    <option value="education">School & College Event</option>
                    <option value="scheme">Government Scheme</option>
                    <option value="alert">EB / Civic Alert</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Timing / Date Info</label>
                  <input
                    type="text"
                    maxLength={120}
                    value={timingInfo}
                    onChange={(e) => setTimingInfo(e.target.value)}
                    placeholder="e.g., 6:00 AM – 8:00 PM / Saturday"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Village / Area *</label>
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

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {type === 'business' ? 'Full Shop Address *' : type === 'service' ? 'Service Coverage Area *' : 'Landmark / Street *'}
              </label>
              <input
                type="text"
                required
                maxLength={180}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Near Bus Stand, Trichy Road"
                className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm"
              />
            </div>

            {type !== 'update' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number (10 digits) *</label>
                  <input
                    type="tel"
                    required
                    maxLength={15}
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="98424XXXXX"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp Number (Optional)</label>
                  <input
                    type="tel"
                    maxLength={15}
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="Same as phone if blank"
                    className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-300 text-sm tabular-nums"
                  />
                </div>
              </>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Details / Description *</label>
            <textarea
              required
              rows={3}
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Share key details residents should know..."
              className="w-full p-3.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#EA580C]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 min-h-[42px] rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {t.actions.cancel}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 min-h-[42px] rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 text-white text-sm font-semibold cursor-pointer"
            >
              {submitting ? 'Submitting...' : t.actions.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
