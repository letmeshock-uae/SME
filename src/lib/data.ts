// Demo data for the SME Government App
// Café chain with 3 branches in Riyadh, Saudi Arabia

export interface Branch {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  categoryAr: string;
  address: string;
  addressAr: string;
  coordinates: [number, number]; // [lat, lng]
  entranceCoordinates: [number, number];
  signboardPhoto: string;
  entrancePhoto: string;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  license: License;
  complianceHistory: ComplianceRecord[];
  dataCompleteness: number;
  operatingHours: string;
  phone: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  commentAr: string;
  date: string;
}

export interface License {
  id: string;
  type: string;
  typeAr: string;
  status: 'active' | 'pending' | 'expired';
  issueDate: string;
  expiryDate: string;
  extensions: LicenseExtension[];
}

export interface LicenseExtension {
  id: string;
  name: string;
  nameAr: string;
  status: 'active' | 'pending' | 'expired';
  expiryDate: string;
}

export interface ComplianceRecord {
  id: string;
  date: string;
  type: string;
  typeAr: string;
  status: 'passed' | 'warning' | 'violation';
  notes: string;
  notesAr: string;
}

export interface Organization {
  id: string;
  name: string;
  nameAr: string;
  legalEntity: string;
  legalEntityAr: string;
  crNumber: string;
  vatNumber: string;
  linkedPersons: LinkedPerson[];
  branches: Branch[];
}

export interface LinkedPerson {
  id: string;
  name: string;
  nameAr: string;
  role: string;
  roleAr: string;
  idNumber: string;
}

export interface Competitor {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  coordinates: [number, number];
  rating: number;
  priceLevel: number;
  distance: number;
}

export interface AIInsight {
  id: string;
  type: 'warning' | 'info' | 'success' | 'action';
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  branchId?: string;
  actionLabel?: string;
  actionLabelAr?: string;
}

// Demo Organization Data
export const organization: Organization = {
  id: 'org-001',
  name: 'Arabica Coffee House',
  nameAr: 'بيت القهوة العربية',
  legalEntity: 'Arabica Coffee House Trading Est.',
  legalEntityAr: 'مؤسسة بيت القهوة العربية للتجارة',
  crNumber: '1010123456',
  vatNumber: '300012345600003',
  linkedPersons: [
    {
      id: 'person-001',
      name: 'Mohammed Al-Rashid',
      nameAr: 'محمد الراشد',
      role: 'Owner',
      roleAr: 'مالك',
      idNumber: '1098765432',
    },
    {
      id: 'person-002',
      name: 'Sara Al-Mutairi',
      nameAr: 'سارة المطيري',
      role: 'General Manager',
      roleAr: 'مدير عام',
      idNumber: '1087654321',
    },
  ],
  branches: [
    {
      id: 'branch-001',
      name: 'Arabica - Olaya',
      nameAr: 'العربية - العليا',
      category: 'Café',
      categoryAr: 'مقهى',
      address: 'King Fahd Road, Olaya District, Riyadh 12211',
      addressAr: 'طريق الملك فهد، حي العليا، الرياض 12211',
      coordinates: [24.7136, 46.6753],
      entranceCoordinates: [24.7137, 46.6754],
      signboardPhoto: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=400',
      entrancePhoto: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400',
      rating: 4.7,
      reviewCount: 324,
      reviews: [
        {
          id: 'rev-001',
          userName: 'Ahmed K.',
          rating: 5,
          comment: 'Excellent coffee and atmosphere. Staff is very friendly.',
          commentAr: 'قهوة ممتازة وأجواء رائعة. الموظفون ودودون جداً.',
          date: '2024-12-15',
        },
        {
          id: 'rev-002',
          userName: 'Fatima M.',
          rating: 4,
          comment: 'Great place to work. WiFi could be faster.',
          commentAr: 'مكان رائع للعمل. الإنترنت يمكن أن يكون أسرع.',
          date: '2024-12-10',
        },
      ],
      license: {
        id: 'lic-001',
        type: 'Commercial Activity License',
        typeAr: 'رخصة نشاط تجاري',
        status: 'active',
        issueDate: '2024-01-15',
        expiryDate: '2025-01-15',
        extensions: [
          {
            id: 'ext-001',
            name: 'Shisha Permit',
            nameAr: 'تصريح الشيشة',
            status: 'active',
            expiryDate: '2025-01-15',
          },
        ],
      },
      complianceHistory: [
        {
          id: 'comp-001',
          date: '2024-11-20',
          type: 'Health Inspection',
          typeAr: 'تفتيش صحي',
          status: 'passed',
          notes: 'All standards met. Excellent hygiene practices.',
          notesAr: 'تم استيفاء جميع المعايير. ممارسات نظافة ممتازة.',
        },
        {
          id: 'comp-002',
          date: '2024-09-15',
          type: 'Fire Safety Audit',
          typeAr: 'تدقيق السلامة من الحريق',
          status: 'passed',
          notes: 'Fire extinguishers and exit signs compliant.',
          notesAr: 'طفايات الحريق ولافتات الخروج متوافقة.',
        },
      ],
      dataCompleteness: 95,
      operatingHours: '7:00 AM - 11:00 PM',
      phone: '+966 11 234 5678',
    },
    {
      id: 'branch-002',
      name: 'Arabica - Diplomatic Quarter',
      nameAr: 'العربية - الحي الدبلوماسي',
      category: 'Café',
      categoryAr: 'مقهى',
      address: 'Diplomatic Quarter, Riyadh 12512',
      addressAr: 'الحي الدبلوماسي، الرياض 12512',
      coordinates: [24.6912, 46.6321],
      entranceCoordinates: [24.6913, 46.6322],
      signboardPhoto: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400',
      entrancePhoto: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=400',
      rating: 4.5,
      reviewCount: 189,
      reviews: [
        {
          id: 'rev-003',
          userName: 'Khalid A.',
          rating: 5,
          comment: 'Best specialty coffee in DQ area.',
          commentAr: 'أفضل قهوة مختصة في منطقة الحي الدبلوماسي.',
          date: '2024-12-18',
        },
      ],
      license: {
        id: 'lic-002',
        type: 'Commercial Activity License',
        typeAr: 'رخصة نشاط تجاري',
        status: 'active',
        issueDate: '2024-03-01',
        expiryDate: '2025-03-01',
        extensions: [],
      },
      complianceHistory: [
        {
          id: 'comp-003',
          date: '2024-10-10',
          type: 'Health Inspection',
          typeAr: 'تفتيش صحي',
          status: 'warning',
          notes: 'Minor issue with storage temperature. Corrected on site.',
          notesAr: 'مشكلة بسيطة في درجة حرارة التخزين. تم تصحيحها في الموقع.',
        },
      ],
      dataCompleteness: 88,
      operatingHours: '8:00 AM - 10:00 PM',
      phone: '+966 11 345 6789',
    },
    {
      id: 'branch-003',
      name: 'Arabica - Al-Malqa',
      nameAr: 'العربية - الملقا',
      category: 'Café',
      categoryAr: 'مقهى',
      address: 'Al-Malqa District, Riyadh 13524',
      addressAr: 'حي الملقا، الرياض 13524',
      coordinates: [24.8231, 46.6123],
      entranceCoordinates: [24.8232, 46.6124],
      signboardPhoto: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=400',
      entrancePhoto: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
      rating: 4.2,
      reviewCount: 156,
      reviews: [
        {
          id: 'rev-004',
          userName: 'Noura S.',
          rating: 4,
          comment: 'Nice ambiance but service could be faster.',
          commentAr: 'أجواء جميلة ولكن الخدمة يمكن أن تكون أسرع.',
          date: '2024-12-20',
        },
      ],
      license: {
        id: 'lic-003',
        type: 'Commercial Activity License',
        typeAr: 'رخصة نشاط تجاري',
        status: 'pending',
        issueDate: '2024-06-01',
        expiryDate: '2024-12-31',
        extensions: [
          {
            id: 'ext-002',
            name: 'Outdoor Seating Permit',
            nameAr: 'تصريح جلسات خارجية',
            status: 'pending',
            expiryDate: '2024-12-31',
          },
        ],
      },
      complianceHistory: [
        {
          id: 'comp-004',
          date: '2024-08-05',
          type: 'Health Inspection',
          typeAr: 'تفتيش صحي',
          status: 'passed',
          notes: 'All standards met.',
          notesAr: 'تم استيفاء جميع المعايير.',
        },
        {
          id: 'comp-005',
          date: '2024-07-15',
          type: 'Signage Inspection',
          typeAr: 'تفتيش اللافتات',
          status: 'violation',
          notes: 'Signboard photo needs to be updated in the system.',
          notesAr: 'يجب تحديث صورة اللافتة في النظام.',
        },
      ],
      dataCompleteness: 72,
      operatingHours: '7:30 AM - 11:30 PM',
      phone: '+966 11 456 7890',
    },
  ],
};

// Competitors data
export const competitors: Competitor[] = [
  {
    id: 'comp-001',
    name: 'Starbucks - Olaya',
    nameAr: 'ستاربكس - العليا',
    category: 'Café',
    coordinates: [24.7145, 46.6765],
    rating: 4.3,
    priceLevel: 3,
    distance: 0.3,
  },
  {
    id: 'comp-002',
    name: 'Dunkin\' - Kingdom Centre',
    nameAr: 'دانكن - برج المملكة',
    category: 'Café',
    coordinates: [24.7115, 46.6740],
    rating: 4.1,
    priceLevel: 2,
    distance: 0.5,
  },
  {
    id: 'comp-003',
    name: 'Caffe Bene',
    nameAr: 'كافيه بينيه',
    category: 'Café',
    coordinates: [24.7160, 46.6780],
    rating: 4.4,
    priceLevel: 3,
    distance: 0.7,
  },
  {
    id: 'comp-004',
    name: 'Tim Hortons',
    nameAr: 'تيم هورتنز',
    category: 'Café',
    coordinates: [24.7100, 46.6720],
    rating: 4.0,
    priceLevel: 2,
    distance: 0.8,
  },
];

// AI Insights
export const aiInsights: AIInsight[] = [
  {
    id: 'insight-001',
    type: 'warning',
    title: 'License Renewal Required',
    titleAr: 'تجديد الرخصة مطلوب',
    message: 'Al-Malqa branch license expires in 2 days. Renew now to avoid service disruption.',
    messageAr: 'رخصة فرع الملقا تنتهي خلال يومين. جدد الآن لتجنب انقطاع الخدمة.',
    branchId: 'branch-003',
    actionLabel: 'Renew License',
    actionLabelAr: 'تجديد الرخصة',
  },
  {
    id: 'insight-002',
    type: 'action',
    title: 'Signboard Photo Outdated',
    titleAr: 'صورة اللافتة قديمة',
    message: 'The signboard photo for Al-Malqa branch needs to be updated to match the current signage.',
    messageAr: 'يجب تحديث صورة اللافتة لفرع الملقا لتطابق اللافتة الحالية.',
    branchId: 'branch-003',
    actionLabel: 'Update Photo',
    actionLabelAr: 'تحديث الصورة',
  },
  {
    id: 'insight-003',
    type: 'info',
    title: 'Rating Trend Analysis',
    titleAr: 'تحليل اتجاه التقييم',
    message: 'Your Olaya branch rating increased by 0.3 points this month due to improved service quality.',
    messageAr: 'ارتفع تقييم فرع العليا بمقدار 0.3 نقطة هذا الشهر بفضل تحسين جودة الخدمة.',
    branchId: 'branch-001',
  },
  {
    id: 'insight-004',
    type: 'success',
    title: 'Compliance Status Excellent',
    titleAr: 'حالة الامتثال ممتازة',
    message: 'All branches have passed their recent inspections. Keep up the great work!',
    messageAr: 'جميع الفروع اجتازت التفتيشات الأخيرة. استمروا في العمل الرائع!',
  },
];

// Bundle Services
export interface BundleService {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  icon: string;
  price: string;
  priceAr: string;
  recommended: boolean;
}

export const bundleServices: BundleService[] = [
  {
    id: 'bundle-001',
    name: 'Digital Menu',
    nameAr: 'القائمة الرقمية',
    description: 'QR-based digital menu for your café with real-time updates.',
    descriptionAr: 'قائمة رقمية عبر QR لمقهاك مع تحديثات فورية.',
    icon: 'menu',
    price: '99 SAR/month',
    priceAr: '99 ريال/شهر',
    recommended: true,
  },
  {
    id: 'bundle-002',
    name: 'Tips Integration',
    nameAr: 'نظام البقشيش',
    description: 'Enable digital tipping for your staff through the app.',
    descriptionAr: 'تفعيل البقشيش الرقمي لموظفيك عبر التطبيق.',
    icon: 'coins',
    price: 'Free',
    priceAr: 'مجاني',
    recommended: false,
  },
  {
    id: 'bundle-003',
    name: 'Staff Training',
    nameAr: 'تدريب الموظفين',
    description: 'Certified food safety and customer service training.',
    descriptionAr: 'تدريب معتمد على سلامة الغذاء وخدمة العملاء.',
    icon: 'graduation-cap',
    price: '499 SAR',
    priceAr: '499 ريال',
    recommended: true,
  },
  {
    id: 'bundle-004',
    name: 'Analytics Pro',
    nameAr: 'التحليلات المتقدمة',
    description: 'Advanced analytics and competitor insights dashboard.',
    descriptionAr: 'لوحة تحليلات متقدمة ورؤى عن المنافسين.',
    icon: 'chart-bar',
    price: '199 SAR/month',
    priceAr: '199 ريال/شهر',
    recommended: false,
  },
];

// Heatmap data for business location recommendations
export interface HeatmapPoint {
  coordinates: [number, number];
  intensity: number; // 0-1
  demand: 'high' | 'medium' | 'low';
  competition: 'high' | 'medium' | 'low';
  recommendation: string;
  recommendationAr: string;
}

export const heatmapData: HeatmapPoint[] = [
  {
    coordinates: [24.7500, 46.6500],
    intensity: 0.9,
    demand: 'high',
    competition: 'low',
    recommendation: 'Excellent location for a new café. High foot traffic with limited competition.',
    recommendationAr: 'موقع ممتاز لمقهى جديد. حركة مرور عالية مع منافسة محدودة.',
  },
  {
    coordinates: [24.7300, 46.6600],
    intensity: 0.7,
    demand: 'high',
    competition: 'medium',
    recommendation: 'Good potential. Consider differentiating with specialty offerings.',
    recommendationAr: 'إمكانات جيدة. فكر في التميز بعروض مختصة.',
  },
  {
    coordinates: [24.7800, 46.6400],
    intensity: 0.5,
    demand: 'medium',
    competition: 'high',
    recommendation: 'Moderate opportunity. Market is saturated but premium segment is underserved.',
    recommendationAr: 'فرصة متوسطة. السوق مشبع لكن الفئة الفاخرة غير مخدومة.',
  },
];

// Translations
export const translations = {
  en: {
    appName: 'Balady',
    tagline: 'SME Business Portal',
    confirmData: 'Confirm your data',
    dashboard: 'Dashboard',
    dataManagement: 'Data Management',
    licenses: 'Licenses',
    analytics: 'Analytics',
    competitors: 'Competitors',
    locations: 'Locations',
    compliance: 'Compliance',
    services: 'Services',
    profile: 'Profile',
    search: 'Search...',
    askAI: 'Ask AI Assistant...',
    rating: 'Rating',
    dataCompleteness: 'Data Completeness',
    activeCompliance: 'Active Compliance',
    branches: 'Branches',
    viewAll: 'View All',
    aiInsights: 'AI Insights',
    yourLocations: 'Your Locations',
    nearby: 'Nearby',
    updatePhoto: 'Update Photo',
    renewLicense: 'Renew License',
    viewDetails: 'View Details',
    active: 'Active',
    pending: 'Pending',
    expired: 'Expired',
    passed: 'Passed',
    warning: 'Warning',
    violation: 'Violation',
    monthlyRating: 'Monthly Rating',
    reviews: 'Reviews',
    completeness: 'Completeness',
    qualityScore: 'Quality Score',
    recommended: 'Recommended',
    subscribe: 'Subscribe',
    learnMore: 'Learn More',
    legalEntity: 'Legal Entity',
    crNumber: 'CR Number',
    vatNumber: 'VAT Number',
    linkedPersons: 'Linked Persons',
    owner: 'Owner',
    generalManager: 'General Manager',
    operatingHours: 'Operating Hours',
    phone: 'Phone',
    address: 'Address',
    category: 'Category',
    complianceHistory: 'Compliance History',
    licenseInfo: 'License Information',
    extensions: 'Extensions',
    expiresOn: 'Expires on',
    issuedOn: 'Issued on',
    noResults: 'No results found',
    loading: 'Loading...',
    error: 'Something went wrong',
    retry: 'Retry',
    close: 'Close',
    save: 'Save',
    cancel: 'Cancel',
    confirm: 'Confirm',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    remove: 'Remove',
    selectBranch: 'Select a branch',
    allBranches: 'All Branches',
    thisMonth: 'This Month',
    lastMonth: 'Last Month',
    last3Months: 'Last 3 Months',
    thisYear: 'This Year',
    ratingTrend: 'Rating Trend',
    reviewVolume: 'Review Volume',
    competitorAnalysis: 'Competitor Analysis',
    locationRecommendation: 'Location Recommendation',
    highDemand: 'High Demand',
    mediumDemand: 'Medium Demand',
    lowDemand: 'Low Demand',
    footTraffic: 'Foot Traffic',
    competition: 'Competition',
    inspectionHistory: 'Inspection History',
    upcomingInspections: 'Upcoming Inspections',
    violations: 'Violations',
    riskAssessment: 'Risk Assessment',
    lowRisk: 'Low Risk',
    mediumRisk: 'Medium Risk',
    highRisk: 'High Risk',
    bundleServices: 'Partner Services',
    digitalMenu: 'Digital Menu',
    tipsIntegration: 'Tips Integration',
    staffTraining: 'Staff Training',
    analyticsPro: 'Analytics Pro',
    organizationProfile: 'Organization Profile',
    branchDetails: 'Branch Details',
    entrance: 'Entrance',
    signboard: 'Signboard',
    adjustLocation: 'Adjust Location',
    uploadPhoto: 'Upload Photo',
    distance: 'Distance',
    priceLevel: 'Price Level',
    km: 'km',
  },
  ar: {
    appName: 'بلدي',
    tagline: 'بوابة أعمال المنشآت الصغيرة والمتوسطة',
    confirmData: 'أكد بياناتك',
    dashboard: 'لوحة التحكم',
    dataManagement: 'إدارة البيانات',
    licenses: 'التراخيص',
    analytics: 'التحليلات',
    competitors: 'المنافسون',
    locations: 'المواقع',
    compliance: 'الامتثال',
    services: 'الخدمات',
    profile: 'الملف الشخصي',
    search: 'بحث...',
    askAI: 'اسأل المساعد الذكي...',
    rating: 'التقييم',
    dataCompleteness: 'اكتمال البيانات',
    activeCompliance: 'الامتثال النشط',
    branches: 'الفروع',
    viewAll: 'عرض الكل',
    aiInsights: 'رؤى الذكاء الاصطناعي',
    yourLocations: 'مواقعك',
    nearby: 'قريب',
    updatePhoto: 'تحديث الصورة',
    renewLicense: 'تجديد الرخصة',
    viewDetails: 'عرض التفاصيل',
    active: 'نشط',
    pending: 'قيد الانتظار',
    expired: 'منتهي',
    passed: 'ناجح',
    warning: 'تحذير',
    violation: 'مخالفة',
    monthlyRating: 'التقييم الشهري',
    reviews: 'المراجعات',
    completeness: 'الاكتمال',
    qualityScore: 'نقاط الجودة',
    recommended: 'موصى به',
    subscribe: 'اشترك',
    learnMore: 'اعرف المزيد',
    legalEntity: 'الكيان القانوني',
    crNumber: 'رقم السجل التجاري',
    vatNumber: 'الرقم الضريبي',
    linkedPersons: 'الأشخاص المرتبطون',
    owner: 'مالك',
    generalManager: 'مدير عام',
    operatingHours: 'ساعات العمل',
    phone: 'الهاتف',
    address: 'العنوان',
    category: 'الفئة',
    complianceHistory: 'سجل الامتثال',
    licenseInfo: 'معلومات الترخيص',
    extensions: 'التمديدات',
    expiresOn: 'ينتهي في',
    issuedOn: 'صدر في',
    noResults: 'لا توجد نتائج',
    loading: 'جاري التحميل...',
    error: 'حدث خطأ ما',
    retry: 'إعادة المحاولة',
    close: 'إغلاق',
    save: 'حفظ',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    delete: 'حذف',
    edit: 'تعديل',
    add: 'إضافة',
    remove: 'إزالة',
    selectBranch: 'اختر فرعاً',
    allBranches: 'جميع الفروع',
    thisMonth: 'هذا الشهر',
    lastMonth: 'الشهر الماضي',
    last3Months: 'آخر 3 أشهر',
    thisYear: 'هذا العام',
    ratingTrend: 'اتجاه التقييم',
    reviewVolume: 'حجم المراجعات',
    competitorAnalysis: 'تحليل المنافسين',
    locationRecommendation: 'توصية الموقع',
    highDemand: 'طلب عالي',
    mediumDemand: 'طلب متوسط',
    lowDemand: 'طلب منخفض',
    footTraffic: 'حركة المرور',
    competition: 'المنافسة',
    inspectionHistory: 'سجل التفتيش',
    upcomingInspections: 'التفتيشات القادمة',
    violations: 'المخالفات',
    riskAssessment: 'تقييم المخاطر',
    lowRisk: 'مخاطر منخفضة',
    mediumRisk: 'مخاطر متوسطة',
    highRisk: 'مخاطر عالية',
    bundleServices: 'خدمات الشركاء',
    digitalMenu: 'القائمة الرقمية',
    tipsIntegration: 'نظام البقشيش',
    staffTraining: 'تدريب الموظفين',
    analyticsPro: 'التحليلات المتقدمة',
    organizationProfile: 'الملف التنظيمي',
    branchDetails: 'تفاصيل الفرع',
    entrance: 'المدخل',
    signboard: 'اللافتة',
    adjustLocation: 'تعديل الموقع',
    uploadPhoto: 'رفع صورة',
    distance: 'المسافة',
    priceLevel: 'مستوى السعر',
    km: 'كم',
  },
};

export type Language = 'en' | 'ar';
export type TranslationKey = keyof typeof translations.en;

export function t(key: TranslationKey, lang: Language): string {
  return translations[lang][key] || key;
}
