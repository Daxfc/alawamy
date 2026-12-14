import type {
  BarberSalon,
  CategoryMeta,
  CommunityPost,
  HowItWorksStep,
  ServiceItem,
  ServiceRequestItem,
} from '../types/marketplace';

export const APK_DOWNLOAD_URL =
  'https://github.com/mhmdalwamy957-bit/Elawamy/releases/download/v1.0.0/elawamy-android.apk';

export const CATEGORIES: CategoryMeta[] = [
  { id: 'تصميم', label: 'تصميم', iconClass: 'fa-solid fa-palette' },
  { id: 'برمجة', label: 'برمجة', iconClass: 'fa-solid fa-code' },
  { id: 'كتابة وترجمة', label: 'كتابة وترجمة', iconClass: 'fa-solid fa-pen-nib' },
  { id: 'تسويق', label: 'تسويق', iconClass: 'fa-solid fa-bullhorn' },
  { id: 'فيديو وصوت', label: 'فيديو وصوت', iconClass: 'fa-solid fa-film' },
  { id: 'أعمال', label: 'أعمال', iconClass: 'fa-solid fa-briefcase' },
  { id: 'تعليم وتدريب', label: 'تعليم وتدريب', iconClass: 'fa-solid fa-graduation-cap' },
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'PnD9fxSM1G5GWrrbjyTh',
    title: 'احمد محمد',
    description: 'طريقه عمل البيتزا',
    category: 'تعليم وتدريب',
    deliveryDays: 6,
    rating: 4.0,
    reviewsCount: 3,
    priceEgp: 1000,
    sellerName: 'بائع ElaWamy',
    sellerId: '0Hreaq9WK2WCtGPYGKnt3qaxbnh2',
    createdAt: '2026-12-01',
  },
  {
    id: 'M6n1dPB6msAJmqvLYepb',
    title: 'Mohammed Elawamy',
    description: 'من رؤى رؤى رذ',
    category: 'تعليم وتدريب',
    deliveryDays: 3,
    rating: 3.0,
    reviewsCount: 1,
    priceEgp: 400,
    sellerName: 'بائع ElaWamy',
    sellerId: 'pf7EecdX5PcK729Et5kSxUxaEX13',
    createdAt: '2026-12-05',
  },
  {
    id: 'aWmNoQ6mXafpSLuwv2kB',
    title: 'محمد العوامي',
    description: 'أنا عنعمل موقع جديد',
    category: 'برمجة',
    deliveryDays: 3,
    rating: 0,
    reviewsCount: 0,
    priceEgp: 50,
    sellerName: 'بائع ElaWamy',
    sellerId: 'pf7EecdX5PcK729Et5kSxUxaEX13',
    createdAt: '2026-12-10',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: 'ابحث',
    description: 'ابحث عن الخدمة التي تحتاجها واستخدم التصنيفات للوصول إليها بسرعة.',
  },
  {
    step: 2,
    title: 'اطلب',
    description: 'افتح الخدمة وراجع السعر ومدة التسليم ثم ابدأ طلبك.',
  },
  {
    step: 3,
    title: 'استلم',
    description: 'تابع الطلب والتواصل مع مقدم الخدمة حتى استلام العمل.',
  },
  {
    step: 4,
    title: 'قيّم',
    description: 'بعد اكتمال الطلب يمكنك تقييم تجربتك.',
  },
];

export const BARBER_SALONS: BarberSalon[] = [
  {
    id: 'salon-1',
    name: 'محمد العوامي',
    city: 'دمنهور',
    hours: '١٠:٠٠ ص - ١١:٠٠ م',
    phone: '01000000001',
    services: ['قص شعر', 'تهذيب ذقن', 'باقة كاملة'],
    barbers: ['محمد العوامي', 'كريم أحمد'],
    slots: ['04:00 م', '05:30 م', '07:00 م', '08:30 م'],
  },
  {
    id: 'salon-2',
    name: 'محمد العوامي',
    city: 'القاهرة',
    hours: '١١:٠٠ ص - ١٢:٠٠ م',
    phone: '01000000002',
    services: ['قص شعر كلاسيك', 'عناية بالبشرة', 'استشوار'],
    barbers: ['محمد العوامي', 'يوسف سامي'],
    slots: ['03:00 م', '06:00 م', '09:00 م'],
  },
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    title: 'Asw',
    content: 'Faset',
    author: 'عضو ElaWamy',
    date: '٢٠٢٦/١٢/١٤',
  },
];

export const INITIAL_REQUESTS: ServiceRequestItem[] = [
  {
    id: 'req-1',
    title: 'تصميم شعار وهوية بصرية',
    category: 'تصميم',
    maxBudgetEgp: 500,
    maxDays: 5,
    details: 'مطلوب تصميم شعار احترافي لمشروع جديد.',
    createdAt: '٢٠٢٦/١٢/١٤',
  },
];
