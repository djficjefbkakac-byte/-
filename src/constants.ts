import { Product, Translation } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    sku: 'LM-C-001',
    name: { ru: 'Шерстяное пальто оверсайз', en: 'Oversized Wool Coat' },
    description: { 
      ru: 'Элегантное пальто из мягкой шерсти в благородном сером оттенке. Идеально подходит для прохладной погоды.', 
      en: 'Elegant soft wool coat in a sophisticated gray shade. Perfect for cool weather.' 
    },
    price: 24900,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
    category: { ru: 'Верхняя одежда', en: 'Outerwear' }
  },
  {
    id: '2',
    sku: 'LM-D-002',
    name: { ru: 'Шелковое платье-миди', en: 'Silk Midi Dress' },
    description: { 
      ru: 'Струящееся шелковое платье для особых случаев. Подчеркивает женственность и изящество.', 
      en: 'Flowing silk dress for special occasions. Highlights femininity and grace.' 
    },
    price: 18500,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
    category: { ru: 'Платья', en: 'Dresses' }
  },
  {
    id: '3',
    sku: 'LM-K-003',
    name: { ru: 'Кашемировый джемпер', en: 'Cashmere Jumper' },
    description: { 
      ru: 'Невероятно мягкий кашемир для уютных вечеров. Классический крой и премиальное качество.', 
      en: 'Incredibly soft cashmere for cozy evenings. Classic cut and premium quality.' 
    },
    price: 12900,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    category: { ru: 'Трикотаж', en: 'Knitwear' }
  },
  {
    id: '4',
    sku: 'LM-T-004',
    name: { ru: 'Брюки палаццо', en: 'Palazzo Trousers' },
    description: { 
      ru: 'Классические широкие брюки с высокой посадкой. Создают элегантный силуэт.', 
      en: 'Classic wide-leg trousers with a high waist. Create an elegant silhouette.' 
    },
    price: 9800,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80',
    category: { ru: 'Брюки', en: 'Trousers' }
  },
  {
    id: '5',
    sku: 'LM-B-005',
    name: { ru: 'Шелковая блуза', en: 'Silk Blouse' },
    description: { 
      ru: 'Нежная блуза из натурального шелка. Идеальный выбор для офиса или вечернего выхода.', 
      en: 'Delicate natural silk blouse. Perfect choice for office or evening out.' 
    },
    price: 11200,
    image: 'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=80',
    category: { ru: 'Блузки', en: 'Blouses' }
  },
  {
    id: '6',
    sku: 'LM-S-006',
    name: { ru: 'Юбка-плиссе', en: 'Pleated Skirt' },
    description: { 
      ru: 'Воздушная юбка-плиссе в жемчужно-сером цвете. Легкость в каждом движении.', 
      en: 'Airy pleated skirt in pearl gray. Lightness in every movement.' 
    },
    price: 8600,
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80',
    category: { ru: 'Юбки', en: 'Skirts' }
  },
  {
    id: '7',
    sku: 'LM-A-007',
    name: { ru: 'Кожаная сумка', en: 'Leather Bag' },
    description: { 
      ru: 'Минималистичная сумка из мягкой кожи. Вместительная и стильная.', 
      en: 'Minimalist soft leather bag. Spacious and stylish.' 
    },
    price: 19800,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
    category: { ru: 'Аксессуары', en: 'Accessories' }
  },
  {
    id: '8',
    sku: 'LM-A-008',
    name: { ru: 'Шерстяной шарф', en: 'Wool Scarf' },
    description: { 
      ru: 'Теплый объемный шарф из мериносовой шерсти.', 
      en: 'Warm oversized merino wool scarf.' 
    },
    price: 4500,
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80',
    category: { ru: 'Аксессуары', en: 'Accessories' }
  }
];

export const TRANSLATIONS: { [key in 'ru' | 'en']: Translation } = {
  ru: {
    nav: {
      shop: 'Магазин',
      about: 'О нас',
      contact: 'Контакты',
      cart: 'Корзина'
    },
    hero: {
      title: 'Эстетика мягкости',
      subtitle: 'Коллекция в оттенках серого для вашего безупречного образа.',
      cta: 'Смотреть коллекцию'
    },
    ai: {
      placeholder: 'Спросите меня о коллекции...',
      title: 'AI Стилист',
      welcome: 'Здравствуйте! Я ваш персональный AI стилист. Чем я могу вам помочь сегодня?'
    },
    categories: {
      all: 'Все',
      dresses: 'Платья',
      outerwear: 'Верхняя одежда',
      knitwear: 'Трикотаж',
      blouses: 'Блузки',
      skirts: 'Юбки',
      trousers: 'Брюки',
      accessories: 'Аксессуары'
    },
    about: {
      title: 'О бренде Lumière',
      description: 'Lumière — это не просто одежда. Это философия осознанного потребления и эстетики в каждой детали.',
      mission: 'Наша миссия',
      missionText: 'Мы стремимся создавать вещи, которые будут служить вам годами, сохраняя свою актуальность и качество. Мы верим, что одежда должна подчеркивать вашу внутреннюю силу и спокойствие.',
      values: 'Наши ценности',
      valuesText: 'Качество материалов, этичное производство и минималистичный дизайн — три столпа, на которых строится наш бренд.'
    },
    contact: {
      title: 'Контакты',
      address: 'Москва, ул. Петровка, 2',
      phone: '+7 (495) 123-45-67',
      email: 'hello@lumiere.ru',
      hours: 'Часы работы',
      hoursText: 'Пн-Вс: 10:00 — 22:00'
    }
  },
  en: {
    nav: {
      shop: 'Shop',
      about: 'About',
      contact: 'Contact',
      cart: 'Cart'
    },
    hero: {
      title: 'Aesthetics of Softness',
      subtitle: 'A collection in shades of gray for your flawless look.',
      cta: 'View Collection'
    },
    ai: {
      placeholder: 'Ask me about the collection...',
      title: 'AI Stylist',
      welcome: 'Hello! I am your personal AI stylist. How can I help you today?'
    },
    categories: {
      all: 'All',
      dresses: 'Dresses',
      outerwear: 'Outerwear',
      knitwear: 'Knitwear',
      blouses: 'Blouses',
      skirts: 'Skirts',
      trousers: 'Trousers',
      accessories: 'Accessories'
    },
    about: {
      title: 'About Lumière',
      description: 'Lumière is more than just clothing. It is a philosophy of conscious consumption and aesthetics in every detail.',
      mission: 'Our Mission',
      missionText: 'We strive to create pieces that will serve you for years, maintaining their relevance and quality. We believe that clothing should highlight your inner strength and tranquility.',
      values: 'Our Values',
      valuesText: 'Quality of materials, ethical production, and minimalist design are the three pillars on which our brand is built.'
    },
    contact: {
      title: 'Contact Us',
      address: 'Petrovka St, 2, Moscow',
      phone: '+7 (495) 123-45-67',
      email: 'hello@lumiere.ru',
      hours: 'Opening Hours',
      hoursText: 'Mon-Sun: 10:00 AM — 10:00 PM'
    }
  }
};
