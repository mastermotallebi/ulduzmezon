export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  goldLight: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  subBrandName: string;
  latinName: string;
  logoLatinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

const BASE = import.meta.env.BASE_URL || '/';

export const BRAND: BrandConfig = {
  id: 'ulduz_mezon',
  persianName: 'مزون اولدوز',
  subBrandName: 'گالری اَدِل شاه',
  latinName: 'Ulduz Mezon',
  logoLatinName: 'üldüz mezon',
  domainTitle: 'پوشاک زنانه و لباس‌های مجلسی',
  slogan: 'درخشش اصیل، به ظرافت استایل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی مزون اولدوز | گالری اَدِل شاه — عرضه پوشاک زنانه، لباس‌های مجلسی، ماکسی، پیراهن‌های شبانه و استایل‌های شیک و ترند مناسب مهمانی‌ها و مناسبت‌های خاص.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و موجودی نمایشی هستند.',
  logoUrl: `${BASE}assets/aistudio/565215856_18407721817187122_7775167041323925671_n_425fc924.jpg`,
  palette: {
    primary: '#9a7120',
    primaryHover: '#7d5a16',
    primarySoft: 'rgba(154, 113, 32, 0.11)',
    goldLight: '#dfc076',
    secondary: '#2e6f5e',
    background: '#faf8f5',
    surface: '#ffffff',
    surfaceAlt: '#f3efe9',
    text: '#1f1d1b',
    muted: '#6e675f',
    border: '#e7e0d6',
    dark: '#242220',
    darkElevated: '#312e2b',
  },
  searchKeywords: [
    'لباس مجلسی ماکسی',
    'پیراهن ساتن',
    'کت و شلوار مجلسی',
    'ماکسی مخمل',
    'شال حریر',
    'استایل مهمانی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-gold-light', palette.goldLight);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
