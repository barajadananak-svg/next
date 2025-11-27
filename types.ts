
export interface MenuItem {
  label: string;
  href: string;
  subItems?: MenuItem[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string; // Yeni: Kart görünümü için resim
  link: string;  // Yeni: Devamı butonu için link
}

export interface Testimonial {
  id: number;
  name: string;
  comment: string;
  rating: number;
  date?: string;
  avatar?: string;
  source?: 'facebook' | 'google' | 'website';
}

export interface FaqItem {
  question: string;
  answer: string;
  isOpen?: boolean; // UI state for accordion
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  content?: string; // Blog detay içeriği
}

export interface ServiceDetailContent {
  slug: string;
  title: string; // H1 Title
  metaTitle: string; // Browser Tab Title
  metaDescription: string; // SEO Description
  subtitle: string;
  image: string;
  content: string; // HTML string
  features: string[];
  faqs?: FaqItem[]; // Hizmete özel sorular
}

export interface AreaDetailContent {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  subtitle: string;
  image: string;
  content: string; // HTML Content with internal links
  districtInfo: {
    population: string;
    distance: string; // Merkeze uzaklık
    transportType: string; // Genellikle kullanılan araç tipi
  };
}
