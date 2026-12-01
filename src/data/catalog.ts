export type ProductCategory =
  | 'Cleanse'
  | 'Prep & Treat'
  | 'Moisturise'
  | 'Sun Care'
  | 'Masks & Exfoliation'
  | 'Eye Care';

export type CollectionGroupId =
  | 'cleanse-and-treat'
  | 'moisturise-and-protect'
  | 'masks-and-eye-care';

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  category: ProductCategory;
  collectionGroup: CollectionGroupId;
  image: string;
  howToUse: string;
  formulaConcept: string;
  keywords: string;
  canvaLink: string;
}

export interface CollectionSection {
  id: CollectionGroupId;
  kicker: string;
  title: string;
  intro: string;
}

export interface JournalArticle {
  id: number;
  title: string;
  summary: string;
  body: string[];
  image: string;
  imageAlt: string;
  readTime: string;
}

export interface PolicyItem {
  id: number;
  title: string;
  summary: string;
  details: string;
}

export interface SocialItem {
  name: string;
  handle: string;
  status: string;
}

export const HERO_IMAGE = '/assets/aistudio/Glow_Skin_-_Frosted_Glass_ebab35b8.png';

export const CATEGORIES: Array<'All Skincare' | ProductCategory> = [
  'All Skincare',
  'Cleanse',
  'Prep & Treat',
  'Moisturise',
  'Sun Care',
  'Masks & Exfoliation',
  'Eye Care',
];

export const COLLECTION_SECTIONS: CollectionSection[] = [
  {
    id: 'cleanse-and-treat',
    kicker: 'Shop',
    title: 'Cleanse & Treat',
    intro: 'Essential steps for a balanced, healthy-looking glow.',
  },
  {
    id: 'moisturise-and-protect',
    kicker: 'Shop',
    title: 'Moisturise & Protect',
    intro: 'Daily care to hydrate, nourish, and shield your glow.',
  },
  {
    id: 'masks-and-eye-care',
    kicker: 'Shop',
    title: 'Masks, Exfoliation & Eye Care',
    intro: 'Targeted rituals for smoother, brighter-looking skin.',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: '11',
    slug: 'cleansing-oil',
    name: 'Cleansing Oil',
    price: 25,
    description: 'Oil cleanser for your first cleanse.',
    category: 'Cleanse',
    collectionGroup: 'cleanse-and-treat',
    image: '/assets/aistudio/11-cleansing-oil_d15696c7.png',
    howToUse: 'Massage gently onto dry skin, then rinse with warm water. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'first cleanse oil makeup remover gentle',
    canvaLink: 'https://canva.link/eyvtplhgv6q3e96',
  },
  {
    id: '12',
    slug: 'cleansing-gel',
    name: 'Cleansing Gel',
    price: 20,
    description: 'Rinse-off gel for everyday cleansing.',
    category: 'Cleanse',
    collectionGroup: 'cleanse-and-treat',
    image: '/assets/aistudio/12-cleansing-gel_7f217e28.png',
    howToUse: 'Lather onto damp skin and rinse clean. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'gel wash daily morning evening cleanser',
    canvaLink: 'https://canva.link/9fjmze65obsgsim',
  },
  {
    id: '01',
    slug: 'toner',
    name: 'Toner',
    price: 18,
    description: 'A light step after cleansing.',
    category: 'Prep & Treat',
    collectionGroup: 'cleanse-and-treat',
    image: '/assets/aistudio/01-toner_99fb901d.png',
    howToUse: 'Press gently into clean skin with palms or a cotton pad. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'prep balance hydrate mist',
    canvaLink: 'https://canva.link/g3qd4q7b2s8pdxq',
  },
  {
    id: '02',
    slug: 'serum',
    name: 'Serum',
    price: 32,
    description: 'A lightweight step between cleansing and moisturising.',
    category: 'Prep & Treat',
    collectionGroup: 'cleanse-and-treat',
    image: '/assets/aistudio/02-serum_a5d901e4.png',
    howToUse: 'Apply before moisturiser. Final usage directions are pending.',
    formulaConcept: 'Formula concept: glycerin and hyaluronic acid (humectant examples), plus squalane (emollient example). Full INCI pending approval.',
    keywords: 'glycerin hyaluronic acid squalane humectant emollient lightweight layer',
    canvaLink: 'https://canva.link/bbjb1e38z7nbxul',
  },
  {
    id: '08',
    slug: 'booster',
    name: 'Booster',
    price: 30,
    description: 'A targeted routine add-on.',
    category: 'Prep & Treat',
    collectionGroup: 'cleanse-and-treat',
    image: '/assets/aistudio/08-booster_fe5e0af6.png',
    howToUse: 'Layer a few drops into your routine as needed. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'concentrate targeted dropper add-on',
    canvaLink: 'https://canva.link/mtzicfhrsw6fcdl',
  },
  {
    id: '03',
    slug: 'moisturiser',
    name: 'Moisturiser',
    price: 28,
    description: 'Daily finishing cream.',
    category: 'Moisturise',
    collectionGroup: 'moisturise-and-protect',
    image: '/assets/aistudio/03-moisturiser_677f835a.png',
    howToUse: 'Smooth evenly over face and neck morning and evening. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'daily hydration barrier cream',
    canvaLink: 'https://canva.link/xvij5ez390wvbhy',
  },
  {
    id: '05',
    slug: 'anti-ageing-cream',
    name: 'Anti-Ageing Cream',
    price: 38,
    description: 'A richer cream for skin as it changes.',
    category: 'Moisturise',
    collectionGroup: 'moisturise-and-protect',
    image: '/assets/aistudio/05-anti-ageing-cream_2589f986.png',
    howToUse: 'Apply smoothly to clean skin as your moisturising step. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'rich firming mature skin comfort',
    canvaLink: 'https://canva.link/r1dcmzavgsoo38i',
  },
  {
    id: '10',
    slug: 'night-cream',
    name: 'Night Cream',
    price: 34,
    description: 'A richer evening step.',
    category: 'Moisturise',
    collectionGroup: 'moisturise-and-protect',
    image: '/assets/aistudio/10-night-cream_9d1af7b8.png',
    howToUse: 'Apply as the final step in your evening skincare routine. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'evening overnight nourishment jar',
    canvaLink: 'https://canva.link/hupxdn5oy3pm418',
  },
  {
    id: '04',
    slug: 'sunscreen',
    name: 'Sunscreen',
    price: 26,
    description: 'Finish your morning skincare routine.',
    category: 'Sun Care',
    collectionGroup: 'moisturise-and-protect',
    image: '/assets/aistudio/04-sunscreen_bf8e29cb.png',
    howToUse: 'Apply generously every morning as the last step of skincare. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'spf sun protection morning daily',
    canvaLink: 'https://canva.link/6tudo9fvd5cbqok',
  },
  {
    id: '06',
    slug: 'face-mask',
    name: 'Face Mask',
    price: 24,
    description: 'A leave-on moment of care.',
    category: 'Masks & Exfoliation',
    collectionGroup: 'masks-and-eye-care',
    image: '/assets/aistudio/06-face-mask_aecd0d37.png',
    howToUse: 'Apply an even layer to clean skin and leave on as directed. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'mask treatment ritual calm',
    canvaLink: 'https://canva.link/rjegimtnw6bz98c',
  },
  {
    id: '07',
    slug: 'face-scrub',
    name: 'Face Scrub',
    price: 22,
    description: 'A rinse-off exfoliating step.',
    category: 'Masks & Exfoliation',
    collectionGroup: 'masks-and-eye-care',
    image: '/assets/aistudio/07-face-scrub_54e4fee9.png',
    howToUse: 'Massage gently onto damp skin and rinse with lukewarm water. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'exfoliate polish smooth texture',
    canvaLink: 'https://canva.link/3hkqosuazx1hqot',
  },
  {
    id: '14',
    slug: 'facial-peel',
    name: 'Facial Peel',
    price: 29,
    description: 'An occasional exfoliating treatment.',
    category: 'Masks & Exfoliation',
    collectionGroup: 'masks-and-eye-care',
    image: '/assets/aistudio/14-facial-peel_a3af71fe.png',
    howToUse: 'Use occasionally as part of your evening routine. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'peel resurfacing glow brightness',
    canvaLink: 'https://canva.link/g5bvav6hihtp2uk',
  },
  {
    id: '09',
    slug: 'under-eye-cream',
    name: 'Under-Eye Cream',
    price: 24,
    description: 'Care for the skin around your eyes.',
    category: 'Eye Care',
    collectionGroup: 'masks-and-eye-care',
    image: '/assets/aistudio/09-under-eye-cream_69b5f4d9.png',
    howToUse: 'Tap gently along the orbital bone morning and evening. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'eye contour hydration delicate',
    canvaLink: 'https://canva.link/ot2hw0cdlest6js',
  },
  {
    id: '13',
    slug: 'eye-patches',
    name: 'Eye Patches',
    price: 16,
    description: 'A quick under-eye ritual.',
    category: 'Eye Care',
    collectionGroup: 'masks-and-eye-care',
    image: '/assets/aistudio/13-eye-patches_59f5276b.png',
    howToUse: 'Place beneath the eyes on clean skin for a refreshing pause. Final usage directions are pending.',
    formulaConcept: 'Full ingredient list and usage directions are pending approval.',
    keywords: 'patches hydrogel quick refresh',
    canvaLink: 'https://canva.link/at1ypf569zon33c',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 0,
    title: 'A three-step morning routine',
    summary: 'Simple essentials for a fresh, radiant start.',
    body: [
      'Cleanse, moisturise, and finish with sunscreen. Keep the products you use most within reach.',
      'Starting with three consistent steps helps your skin barrier stay calm without feeling overwhelming. Introduce only one new product at a time so you can easily notice how your skin responds.',
    ],
    image: '/assets/aistudio/02-serum_a5d901e4.png',
    imageAlt: 'Glow Skin Serum frosted glass dropper bottle and carton on travertine stone',
    readTime: '2 min read',
  },
  {
    id: 1,
    title: 'How to read an ingredient list',
    summary: 'Understand labels and choose with confidence.',
    body: [
      'Look for the full ingredient list, also called INCI. It helps you check for ingredients you prefer or avoid.',
      'Humectants like glycerin and hyaluronic acid help draw water into the upper layers of skin, while emollients like squalane soften and support comfort. Full approved INCI lists will be published with each final formula.',
    ],
    image: '/assets/aistudio/06-face-mask_aecd0d37.png',
    imageAlt: 'Glow Skin Face Mask tube and packaging in warm studio light',
    readTime: '3 min read',
  },
  {
    id: 2,
    title: 'Making time for skincare on busy days',
    summary: 'Practical ways to care for your skin, every day.',
    body: [
      'Choose the steps you can make time for. A short routine still gives you a moment to care for yourself.',
      'Even a quick evening cleanse followed by Moisturiser keeps daily care sustainable when schedules get full.',
    ],
    image: '/assets/aistudio/01-toner_99fb901d.png',
    imageAlt: 'Glow Skin Toner bottle beside its minimalist box',
    readTime: '2 min read',
  },
];

export const POLICIES: PolicyItem[] = [
  {
    id: 0,
    title: 'Delivery',
    summary: 'Options, costs, regions and timelines to be confirmed.',
    details:
      'Delivery options, shipping thresholds, supported regions, and dispatch timelines are draft content and will be confirmed prior to launch.',
  },
  {
    id: 1,
    title: 'Returns',
    summary: 'Eligibility, window and process to be confirmed.',
    details:
      'Return eligibility, the request window, and step-by-step instructions are draft content and will be confirmed prior to launch.',
  },
  {
    id: 2,
    title: 'Privacy',
    summary: 'Data use, storage and contact to be confirmed.',
    details:
      'Information covering data use, storage practices, and privacy contact channels is draft content and will be confirmed prior to launch.',
  },
  {
    id: 3,
    title: 'Terms',
    summary: 'Seller details, payment and order terms to be confirmed.',
    details:
      'Seller registration details, payment processing, and order terms are draft content. This preview storefront does not accept orders or payments.',
  },
];

export const SOCIAL_CHANNELS: SocialItem[] = [
  {
    name: 'Instagram',
    handle: '@glowskin',
    status: 'Profile link coming soon',
  },
  {
    name: 'TikTok',
    handle: '@glowskin',
    status: 'Profile link coming soon',
  },
  {
    name: 'Pinterest',
    handle: 'Glow Skin',
    status: 'Profile link coming soon',
  },
];
