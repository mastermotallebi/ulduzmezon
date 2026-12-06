export type CategoryId =
  | 'all'
  | 'maxi-gowns'
  | 'cocktail-dresses'
  | 'evening-sets'
  | 'party-chic'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک مجلسی و کالکشن‌های منتخب مزون اولدوز',
  },
  {
    id: 'maxi-gowns',
    title: 'لباس مجلسی ماکسی',
    shortTitle: 'ماکسی',
    description: 'ماکسی‌های بلند مخمل، ساتن و کارشده مناسب تالار و مراسم خاص',
  },
  {
    id: 'cocktail-dresses',
    title: 'پیراهن و میدی مجلسی',
    shortTitle: 'پیراهن مجلسی',
    description: 'پیراهن‌های میدی و کوکتل با برش‌های ترند برای دورهمی و نامزدی',
  },
  {
    id: 'evening-sets',
    title: 'کت و شلوار مجلسی',
    shortTitle: 'کت و شلوار',
    description: 'ست‌های کت و شلوار و کت و دامن خوش‌فرم برای استایل رسمی',
  },
  {
    id: 'party-chic',
    title: 'استایل مهمانی و ترند',
    shortTitle: 'مهمانی',
    description: 'پیراهن‌های چپ‌وراست، کرپ و مدل‌های روز برای مهمانی‌های عصرانه',
  },
  {
    id: 'accessories',
    title: 'شال و اکسسوری مجلسی',
    shortTitle: 'اکسسوری',
    description: 'شال‌های حریر مجلسی، شنل‌های کارشده و تکمیل‌کننده‌های استایل شب',
  },
];
