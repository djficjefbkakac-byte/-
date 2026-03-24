export type Language = 'ru' | 'en';

export interface Product {
  id: string;
  sku: string;
  name: { [key in Language]: string };
  description: { [key in Language]: string };
  price: number;
  image: string;
  category: { [key in Language]: string };
}

export interface Translation {
  nav: {
    shop: string;
    about: string;
    contact: string;
    cart: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  ai: {
    placeholder: string;
    title: string;
    welcome: string;
  };
  categories: {
    all: string;
    dresses: string;
    outerwear: string;
    knitwear: string;
    blouses: string;
    skirts: string;
    trousers: string;
    accessories: string;
  };
  about: {
    title: string;
    description: string;
    mission: string;
    missionText: string;
    values: string;
    valuesText: string;
  };
  contact: {
    title: string;
    address: string;
    phone: string;
    email: string;
    hours: string;
    hoursText: string;
  };
}
