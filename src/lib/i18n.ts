import type { Language } from '../types';

export interface Translations {
  brandName: string;
  brandTagline: string;
  nav: {
    home: string;
    jobs: string;
    businesses: string;
    services: string;
    marketplace: string;
    rentals: string;
    townUpdates: string;
    emergency: string;
    lostFound: string;
    dashboard: string;
    admin: string;
    login: string;
    loginPost: string;
    postAd: string;
    logout: string;
  };
  hero: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    searchButton: string;
    popularSearches: string;
  };
  categories: {
    localJobs: string;
    localJobsDesc: string;
    nearbyShops: string;
    nearbyShopsDesc: string;
    localServices: string;
    localServicesDesc: string;
    buySell: string;
    buySellDesc: string;
    rentals: string;
    rentalsDesc: string;
    townUpdates: string;
    townUpdatesDesc: string;
    lostFound: string;
    lostFoundDesc: string;
    emergency: string;
    emergencyDesc: string;
  };
  home: {
    quickAccessTitle: string;
    quickAccessSub: string;
    urgentJobsTitle: string;
    verifiedShopsTitle: string;
    recentUpdatesTitle: string;
    viewAll: string;
    sosBannerTitle: string;
    sosBannerSub: string;
    sosOpenHub: string;
  };
  actions: {
    callNow: string;
    whatsapp: string;
    whatsappHr: string;
    applyNow: string;
    directions: string;
    save: string;
    saved: string;
    postJob: string;
    addBusiness: string;
    addService: string;
    postListing: string;
    postUpdate: string;
    submit: string;
    cancel: string;
    close: string;
    loginWithGoogle: string;
    verified: string;
    featured: string;
    openNow: string;
    closedNow: string;
    pendingReview: string;
    approved: string;
    rejected: string;
  };
  jobs: {
    title: string;
    subtitle: string;
    all: string;
    company: string;
    partTime: string;
    freshers: string;
    dailyWage: string;
    empty: string;
  };
  businesses: {
    title: string;
    subtitle: string;
    all: string;
    grocery: string;
    textile: string;
    restaurant: string;
    mobile: string;
    electrical: string;
    medical: string;
    hardware: string;
    salon: string;
    school: string;
    taxi: string;
  };
  services: {
    title: string;
    subtitle: string;
    all: string;
    electrician: string;
    plumber: string;
    mechanic: string;
    acRepair: string;
    carpenter: string;
    homeCleaning: string;
    computerService: string;
    vehicleRepair: string;
    carTaxi: string;
    yrsExp: string;
  };
  emergency: {
    title: string;
    subtitle: string;
    all: string;
    hospital: string;
    ambulance: string;
    police: string;
    fire: string;
    eb: string;
    municipality: string;
    pharmacy: string;
  };
  updates: {
    title: string;
    subtitle: string;
    all: string;
    bus: string;
    news: string;
    festival: string;
    education: string;
    scheme: string;
    alert: string;
  };
  marketplace: {
    title: string;
    subtitle: string;
  };
  rentals: {
    title: string;
    subtitle: string;
  };
  lostFound: {
    title: string;
    subtitle: string;
  };
  dashboard: {
    title: string;
    subtitle: string;
    signInPrompt: string;
    myPosts: string;
    savedItems: string;
    profile: string;
  };
  login: {
    title: string;
    subtitle: string;
    heroHeading: string;
    heroDesc: string;
    benefitPost: string;
    benefitSave: string;
    benefitManage: string;
    continueWithGoogle: string;
    signingIn: string;
    accountHint: string;
    backToHome: string;
  };
  admin: {
    title: string;
    subtitle: string;
    restricted: string;
    pendingQueue: string;
    allListings: string;
    approve: string;
    reject: string;
    delete: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brandName: 'Thuraiyur Connect',
    brandTagline: 'நம்ம ஊர் இணைப்பு',
    nav: {
      home: 'Home',
      jobs: 'Jobs',
      businesses: 'Businesses',
      services: 'Services',
      marketplace: 'Buy & Sell',
      rentals: 'Rentals',
      townUpdates: 'Town Updates',
      emergency: 'Emergency',
      lostFound: 'Lost & Found',
      dashboard: 'My Account',
      admin: 'Admin',
      login: 'Login',
      loginPost: 'Login / Post Ad',
      postAd: 'Post Ad',
      logout: 'Logout',
    },
    hero: {
      title: 'Welcome to Thuraiyur Connect — Your Daily Town Hub',
      subtitle: 'நம்ம ஊர் இணைப்பு · Find local jobs, verified shops, skilled technicians, TNSTC bus timings, rentals, and 24/7 emergency contacts across Thuraiyur & nearby villages.',
      searchPlaceholder: 'Search Electrician, Trichy Bus, Sales Job, Medical Shop...',
      allCategories: 'All Categories',
      searchButton: 'Search',
      popularSearches: 'Quick search:',
    },
    categories: {
      localJobs: 'Local Jobs',
      localJobsDesc: 'Shop staff, drivers, freshers & daily wage',
      nearbyShops: 'Nearby Shops',
      nearbyShopsDesc: 'Groceries, textiles, medicals & hotels',
      localServices: 'Local Services',
      localServicesDesc: 'Electricians, plumbers, AC & mechanics',
      buySell: 'Buy & Sell',
      buySellDesc: 'Used bikes, mobiles, furniture & agri tools',
      rentals: 'Rentals',
      rentalsDesc: 'Houses, single rooms, PGs & shops',
      townUpdates: 'Town Updates',
      townUpdatesDesc: 'Bus timings, festivals, EB alerts & schemes',
      lostFound: 'Lost & Found',
      lostFoundDesc: 'Missing mobiles, IDs, bags & found items',
      emergency: 'Emergency Contacts',
      emergencyDesc: '108 ambulance, GH, police, fire & EB',
    },
    home: {
      quickAccessTitle: 'Everything in Thuraiyur, one tap away',
      quickAccessSub: 'Direct Call and WhatsApp access to verified local residents, businesses, and public services.',
      urgentJobsTitle: 'Featured & Urgent Local Jobs',
      verifiedShopsTitle: 'Verified Top-Rated Local Shops',
      recentUpdatesTitle: 'Latest Town Announcements & Bus Info',
      viewAll: 'View all',
      sosBannerTitle: 'Emergency SOS — Immediate Help in Thuraiyur',
      sosBannerSub: 'One-tap dial for 108 Ambulance, Police Station, Fire & Rescue, and TANGEDCO EB Helpline.',
      sosOpenHub: 'Full Emergency Directory',
    },
    actions: {
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
      whatsappHr: 'WhatsApp HR',
      applyNow: 'Apply Now',
      directions: 'Directions',
      save: 'Save',
      saved: 'Saved',
      postJob: 'Post a Job',
      addBusiness: 'Add Your Business',
      addService: 'Register as Technician',
      postListing: 'Post Free Ad',
      postUpdate: 'Share Town Update',
      submit: 'Submit for Review',
      cancel: 'Cancel',
      close: 'Close',
      loginWithGoogle: 'Continue with Google',
      verified: 'Verified',
      featured: 'Featured',
      openNow: 'Open Now',
      closedNow: 'Closed',
      pendingReview: 'Pending Review',
      approved: 'Approved',
      rejected: 'Rejected',
    },
    jobs: {
      title: 'Local Jobs & Careers in Thuraiyur',
      subtitle: 'Direct vacancies from Thuraiyur shops, companies, schools, and nearby villages — no middlemen.',
      all: 'All Jobs',
      company: 'Company Vacancies',
      partTime: 'Part-Time',
      freshers: 'Freshers',
      dailyWage: 'Daily Wage',
      empty: 'No jobs match your filter right now.',
    },
    businesses: {
      title: 'Thuraiyur Local Business Directory',
      subtitle: 'Find trusted shops with live open status, phone numbers, WhatsApp, and Google Maps directions.',
      all: 'All Shops',
      grocery: 'Grocery Shops',
      textile: 'Textile Shops',
      restaurant: 'Restaurants',
      mobile: 'Mobile Shops',
      electrical: 'Electrical Shops',
      medical: 'Medical Shops',
      hardware: 'Hardware Shops',
      salon: 'Salons',
      school: 'Schools & Colleges',
      taxi: 'Car & Taxi',
    },
    services: {
      title: 'Local Services & Skilled Workers',
      subtitle: 'Call verified electricians, plumbers, AC technicians, mechanics, car taxis, and carpenters directly.',
      all: 'All Services',
      electrician: 'Electrician',
      plumber: 'Plumber',
      mechanic: 'Mechanic',
      acRepair: 'AC Repair',
      carpenter: 'Carpenter',
      homeCleaning: 'Home Cleaning',
      computerService: 'Computer Service',
      vehicleRepair: 'Vehicle Repair',
      carTaxi: 'Car & Taxi / Drivers',
      yrsExp: 'yrs exp',
    },
    emergency: {
      title: 'Thuraiyur Emergency Contacts & Helplines',
      subtitle: 'Verified one-tap numbers for medical emergencies, police, fire, EB power faults, and 24/7 pharmacies.',
      all: 'All Emergency',
      hospital: 'Hospitals',
      ambulance: 'Ambulance',
      police: 'Police',
      fire: 'Fire & Rescue',
      eb: 'TANGEDCO EB',
      municipality: 'Municipality',
      pharmacy: '24/7 Pharmacy',
    },
    updates: {
      title: 'Thuraiyur Town Updates & Bus Timings',
      subtitle: 'TNSTC bus schedules, temple festivals, EB alerts, school/college notices, and Tamil Nadu government schemes.',
      all: 'All Updates',
      bus: 'Bus Timings & Routes',
      news: 'Local News',
      festival: 'Temple Festivals',
      education: 'Schools & Colleges',
      scheme: 'Govt Schemes',
      alert: 'Power & Civic Alerts',
    },
    marketplace: {
      title: 'Buy & Sell in Thuraiyur',
      subtitle: 'Pre-owned bikes, mobiles, laptops, furniture, home appliances, and agricultural equipment from local sellers.',
    },
    rentals: {
      title: 'Thuraiyur Rental Finder',
      subtitle: 'Houses, single rooms, PG accommodations, shops, and commercial spaces across Thuraiyur and surrounding roads.',
    },
    lostFound: {
      title: 'Community Lost & Found Board',
      subtitle: 'Report missing phones, documents, or bags in Thuraiyur and contact finders directly.',
    },
    dashboard: {
      title: 'Resident Account & My Posts',
      subtitle: 'Manage your submitted jobs, shops, classifieds, and saved Thuraiyur contacts.',
      signInPrompt: 'Sign in with Google to post jobs, list your shop, publish ads, and save contacts across devices.',
      myPosts: 'My Submissions',
      savedItems: 'Saved Bookmarks',
      profile: 'Profile Details',
    },
    login: {
      title: 'Welcome back',
      subtitle: 'Sign in with your Google account to access your Thuraiyur Connect dashboard, post local listings, and save contacts.',
      heroHeading: 'Your daily connection to Thuraiyur town',
      heroDesc: 'Post local job openings, list your shop or taxi service, share town updates, and save important contacts in one place.',
      benefitPost: 'Post jobs, shops, rentals, and Buy & Sell ads',
      benefitSave: 'Bookmark shops, bus info, and emergency contacts',
      benefitManage: 'Track approval status from your resident dashboard',
      continueWithGoogle: 'Continue with Google',
      signingIn: 'Opening Google Account chooser...',
      accountHint: 'Choose any Google account to sign in securely. No extra password needed.',
      backToHome: 'Back to Home',
    },
    admin: {
      title: 'Admin Moderation Console',
      subtitle: 'Review resident submissions, verify trusted businesses, and feature urgent town announcements.',
      restricted: 'Admin access is restricted to verified Thuraiyur Connect moderators.',
      pendingQueue: 'Pending Approval',
      allListings: 'All Live & Archived',
      approve: 'Approve',
      reject: 'Reject',
      delete: 'Delete',
    },
  },
  ta: {
    brandName: 'துறையூர் கனெக்ட்',
    brandTagline: 'நம்ம ஊர் இணைப்பு',
    nav: {
      home: 'முகப்பு',
      jobs: 'வேலைகள்',
      businesses: 'கடைகள்',
      services: 'சேவைகள்',
      marketplace: 'வாங்க & விற்க',
      rentals: 'வாடகை',
      townUpdates: 'ஊர் செய்திகள்',
      emergency: 'அவசர உதவி',
      lostFound: 'காணாமல் போனவை',
      dashboard: 'என் கணக்கு',
      admin: 'நிர்வாகம்',
      login: 'உள்நுழை',
      loginPost: 'உள்நுழை / பதிவிடு',
      postAd: 'விளம்பரம் பதிவிடு',
      logout: 'வெளியேறு',
    },
    hero: {
      title: 'துறையூர் கனெக்ட் — நம்ம ஊர் தினசரி இணைப்பு',
      subtitle: 'துறையூர் மற்றும் சுற்றுப்புற கிராம மக்களுக்கான வேலைவாய்ப்பு, கடைகள், தொழில்நுட்ப வல்லுநர்கள், பேருந்து நேரங்கள், வாடகை மற்றும் அவசர உதவி எண்கள்.',
      searchPlaceholder: 'எலக்ட்ரீஷியன், திருச்சி பஸ், வேலை, மெடிக்கல் தேடுங்கள்...',
      allCategories: 'அனைத்து பிரிவுகள்',
      searchButton: 'தேடு',
      popularSearches: 'விரைவு தேடல்:',
    },
    categories: {
      localJobs: 'உள்ளூர் வேலைகள்',
      localJobsDesc: 'கடை ஊழியர், ஓட்டுநர், புதியவர் & தினக்கூலி',
      nearbyShops: 'அருகிலுள்ள கடைகள்',
      nearbyShopsDesc: 'மளிகை, ஜவுளி, மெடிக்கல் & உணவகங்கள்',
      localServices: 'உள்ளூர் சேவைகள்',
      localServicesDesc: 'எலக்ட்ரீஷியன், பிளம்பர், ஏசி & மெக்கானிக்',
      buySell: 'வாங்க & விற்க',
      buySellDesc: 'பழைய பைக், மொபைல், பர்னிச்சர் & விவசாய கருவி',
      rentals: 'வாடகை வீடு / கடை',
      rentalsDesc: 'வீடுகள், அறைகள், பிஜி & வணிக கடைகள்',
      townUpdates: 'ஊர் தகவல்கள்',
      townUpdatesDesc: 'பஸ் நேரம், கோவில் திருவிழா, மின் தடை தகவல்',
      lostFound: 'காணாமல் போனவை',
      lostFoundDesc: 'தொலைந்த மொபைல், ஆவணங்கள் & கிடைத்த பொருட்கள்',
      emergency: 'அவசர எண்கள்',
      emergencyDesc: '108 ஆம்புலன்ஸ், அரசு மருத்துவமனை, போலீஸ், EB',
    },
    home: {
      quickAccessTitle: 'துறையூரின் அனைத்து தேவைகளும் ஒரே இடத்தில்',
      quickAccessSub: 'நேரடி தொலைபேசி மற்றும் வாட்ஸ்அப் மூலம் உள்ளூர் கடைகள் மற்றும் சேவைகளை தொடர்பு கொள்ளுங்கள்.',
      urgentJobsTitle: 'முக்கிய மற்றும் அவசர வேலைவாய்ப்புகள்',
      verifiedShopsTitle: 'சரிபார்க்கப்பட்ட சிறந்த கடைகள்',
      recentUpdatesTitle: 'சமீபத்திய ஊர் அறிவிப்புகள் & பேருந்து தகவல்',
      viewAll: 'அனைத்தும் காண்க',
      sosBannerTitle: 'அவசர உதவி எண்கள் — துறையூர்',
      sosBannerSub: '108 ஆம்புலன்ஸ், காவல் நிலையம், தீயணைப்பு மற்றும் மின்வாரியத்திற்கு உடனடி அழைப்பு.',
      sosOpenHub: 'அனைத்து அவசர எண்கள்',
    },
    actions: {
      callNow: 'அழைக்க',
      whatsapp: 'வாட்ஸ்அப்',
      whatsappHr: 'வாட்ஸ்அப் HR',
      applyNow: 'விண்ணப்பி',
      directions: 'வழிகாட்டி',
      save: 'சேமி',
      saved: 'சேமிக்கப்பட்டது',
      postJob: 'வேலை பதிவிடு',
      addBusiness: 'உங்கள் கடையை சேர்க்க',
      addService: 'சேவையாளராக பதிவு',
      postListing: 'இலவச விளம்பரம்',
      postUpdate: 'ஊர் தகவல் பகிர்',
      submit: 'சமர்ப்பி',
      cancel: 'ரத்து செய்',
      close: 'மூடு',
      loginWithGoogle: 'Google மூலம் உள்நுழை',
      verified: 'சரிபார்க்கப்பட்டது',
      featured: 'சிறப்பு',
      openNow: 'திறந்துள்ளது',
      closedNow: 'மூடப்பட்டுள்ளது',
      pendingReview: 'பரிசீலனையில்',
      approved: 'அங்கீகரிக்கப்பட்டது',
      rejected: 'நிராகரிக்கப்பட்டது',
    },
    jobs: {
      title: 'துறையூர் உள்ளூர் வேலைவாய்ப்புகள்',
      subtitle: 'துறையூர் கடைகள், நிறுவனங்கள் மற்றும் சுற்றுப்புற கிராமங்களின் நேரடி வேலைவாய்ப்புகள்.',
      all: 'அனைத்தும்',
      company: 'நிறுவன வேலை',
      partTime: 'பகுதி நேரம்',
      freshers: 'புதியவர்கள்',
      dailyWage: 'தினக்கூலி',
      empty: 'இந்த பிரிவில் தற்போது வேலைகள் இல்லை.',
    },
    businesses: {
      title: 'துறையூர் கடைகள் & வணிக வழிகாட்டி',
      subtitle: 'நம்பகமான கடைகளின் திறந்திருக்கும் நேரம், தொலைபேசி, வாட்ஸ்அப் மற்றும் கூகுள் மேப் வழிகாட்டி.',
      all: 'அனைத்து கடைகள்',
      grocery: 'மளிகை கடைகள்',
      textile: 'ஜவுளி கடைகள்',
      restaurant: 'உணவகங்கள்',
      mobile: 'மொபைல் கடைகள்',
      electrical: 'எலக்ட்ரிக்கல்',
      medical: 'மருந்தகங்கள்',
      hardware: 'ஹார்டுவேர்',
      salon: 'சலூன்கள்',
      school: 'பள்ளிகள் & கல்லூரிகள்',
      taxi: 'கார் & டாக்ஸி',
    },
    services: {
      title: 'உள்ளூர் சேவைகள் & தொழில்நுட்ப வல்லுநர்கள்',
      subtitle: 'எலக்ட்ரீஷியன், பிளம்பர், ஏசி ரிப்பேர், கார் டாக்ஸி, மெக்கானிக் மற்றும் தச்சர்களை நேரடியாக அழையுங்கள்.',
      all: 'அனைத்து சேவைகள்',
      electrician: 'எலக்ட்ரீஷியன்',
      plumber: 'பிளம்பர்',
      mechanic: 'மெக்கானிக்',
      acRepair: 'ஏசி ரிப்பேர்',
      carpenter: 'தச்சர்',
      homeCleaning: 'வீடு சுத்தம்',
      computerService: 'கணினி சேவை',
      vehicleRepair: 'வாகன பழுது',
      carTaxi: 'கார் & டாக்ஸி / ஓட்டுநர்',
      yrsExp: 'ஆண்டு அனுபவம்',
    },
    emergency: {
      title: 'துறையூர் அவசர உதவி எண்கள்',
      subtitle: 'அரசு & தனியார் மருத்துவமனைகள், ஆம்புலன்ஸ், காவல், தீயணைப்பு, EB மற்றும் 24/7 மருந்தகங்கள்.',
      all: 'அனைத்தும்',
      hospital: 'மருத்துவமனை',
      ambulance: 'ஆம்புலன்ஸ்',
      police: 'காவல் நிலையம்',
      fire: 'தீயணைப்பு',
      eb: 'மின்வாரியம் (EB)',
      municipality: 'நகராட்சி',
      pharmacy: '24/7 மருந்தகம்',
    },
    updates: {
      title: 'துறையூர் ஊர் தகவல்கள் & பேருந்து நேரங்கள்',
      subtitle: 'பேருந்து வழித்தடங்கள், கோவில் திருவிழாக்கள், பள்ளி நிகழ்வுகள் மற்றும் அரசு நலத்திட்டங்கள்.',
      all: 'அனைத்தும்',
      bus: 'பேருந்து நேரங்கள்',
      news: 'உள்ளூர் செய்திகள்',
      festival: 'கோவில் திருவிழா',
      education: 'பள்ளி & கல்லூரி',
      scheme: 'அரசு திட்டங்கள்',
      alert: 'மின்சாரம் & அறிவிப்பு',
    },
    marketplace: {
      title: 'துறையூர் வாங்க & விற்க',
      subtitle: 'பழைய இருசக்கர வாகனங்கள், மொபைல்கள், பர்னிச்சர் மற்றும் விவசாய கருவிகளை நேரடியாக வாங்க & விற்க.',
    },
    rentals: {
      title: 'துறையூர் வாடகை வீடு & கடைகள்',
      subtitle: 'குடும்ப வீடுகள், தனி அறைகள், பிஜி மற்றும் கடை வாடகை விவரங்கள்.',
    },
    lostFound: {
      title: 'காணாமல் போனவை & கிடைத்தவை',
      subtitle: 'துறையூரில் தொலைந்த மொபைல், ஆவணங்கள் மற்றும் பொருட்களை அறிவித்து உடனே தகவல் பெறுங்கள்.',
    },
    dashboard: {
      title: 'என் கணக்கு & என் பதிவுகள்',
      subtitle: 'நீங்கள் பதிவிட்ட வேலைகள், கடைகள், விளம்பரங்கள் மற்றும் சேமித்த எண்களை நிர்வகிக்கவும்.',
      signInPrompt: 'வேலைகள், கடைகள் மற்றும் விளம்பரங்களை பதிவிட Google கணக்கின் மூலம் உள்நுழையுங்கள்.',
      myPosts: 'என் பதிவுகள்',
      savedItems: 'சேமித்தவை',
      profile: 'சுயவிவரம்',
    },
    login: {
      title: 'உங்கள் கணக்கில் உள்நுழைக',
      subtitle: 'உங்கள் துறையூர் கனெக்ட் டாஷ்போர்டை அணுகவும், வேலை மற்றும் கடை பதிவுகளை வெளியிடவும் Google கணக்கின் மூலம் உள்நுழையுங்கள்.',
      heroHeading: 'துறையூர் மக்களின் தினசரி இணைப்பு',
      heroDesc: 'உள்ளூர் வேலைவாய்ப்புகள், கடைகள், வாடகை மற்றும் ஊர் செய்திகளைப் பகிர்ந்து உங்கள் கணக்கிலிருந்து எளிதாக நிர்வகிக்கலாம்.',
      benefitPost: 'வேலை, கடை, வாடகை மற்றும் விளம்பரங்களைப் பதிவிடலாம்',
      benefitSave: 'முக்கிய கடைகள் மற்றும் அவசர எண்களை சேமித்து வைக்கலாம்',
      benefitManage: 'உங்கள் பதிவுகளின் நிலையை டாஷ்போர்டில் பார்க்கலாம்',
      continueWithGoogle: 'Google மூலம் தொடரவும்',
      signingIn: 'Google கணக்கு தேர்வு திறக்கிறது...',
      accountHint: 'பாதுகாப்பாக உள்நுழைய உங்கள் Google கணக்கைத் தேர்ந்தெடுக்கவும்.',
      backToHome: 'முகப்புக்குத் திரும்பு',
    },
    admin: {
      title: 'நிர்வாக சரிபார்ப்பு மையம்',
      subtitle: 'புதிய பதிவுகளை அங்கீகரிக்கவும், சரிபார்க்கப்பட்ட கடைகளை நிர்வகிக்கவும்.',
      restricted: 'நிர்வாக அணுகல் அங்கீகரிக்கப்பட்ட நிர்வாகிகளுக்கு மட்டுமே.',
      pendingQueue: 'அங்கீகாரம் காத்திருப்பு',
      allListings: 'அனைத்து பதிவுகள்',
      approve: 'அங்கீகரி',
      reject: 'நிராகரி',
      delete: 'நீக்கு',
    },
  },
};
