import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'crown'
  | 'gem'
  | 'scissors'
  | 'shirt'
  | 'heart'
  | 'shoppingBag'
  | 'ruler';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-champagne',
    title: 'ماکسی شامپاینی',
    icon: 'crown',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کالکشن شبانه آدلینا با شنل کارشده',
        caption: 'پلیسه ظریف، سرشانه منجوق‌دوزی و ایستایی کشیده برای مجالس رسمی و نامزدی.',
        accentLabel: 'کالکشن ویژه',
        targetProductId: 'ulduz-champagne-maxi',
        gradientClass: 'from-[#242220] via-[#3a2f1d] to-[#1a1816]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب سایز دقیق ۳۸ تا ۴۶',
        caption: 'بررسی وضعیت موجودی هر سایز و رنگ به‌صورت شفاف در صفحه جزئیات لباس.',
        accentLabel: 'راهنمای انتخاب',
        targetProductId: 'ulduz-champagne-maxi',
        gradientClass: 'from-[#1f1d1b] via-[#43331b] to-[#242220]',
      },
    ],
  },
  {
    id: 'story-velvet',
    title: 'مخمل مشکی',
    icon: 'sparkles',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'شکوه مخمل ابریشمی با یقه طلایی',
        caption: 'ماکسی مدل سوگند با برش کلاسیک کمر و حاشیه کارشده روی یقه برای مراسم شب.',
        accentLabel: 'لباس شب',
        targetProductId: 'ulduz-velvet-black-maxi',
        gradientClass: 'from-[#1c1a18] via-[#2e2a26] to-[#141312]',
      },
    ],
  },
  {
    id: 'story-emerald',
    title: 'ساتن زمردی',
    icon: 'gem',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پیراهن میدی نوا با یقه آبشاری',
        caption: 'پارچه ساتن لطیف با برش اریب برای درخشش طبیعی در مهمانی‌های عصرانه.',
        accentLabel: 'مدل ترند',
        targetProductId: 'ulduz-emerald-silk-midi',
        gradientClass: 'from-[#1b2420] via-[#1b3c31] to-[#1a1d1b]',
      },
    ],
  },
  {
    id: 'story-suits',
    title: 'کت و شلوار',
    icon: 'scissors',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'استایل رسمی مدرن با ست دلارا',
        caption: 'کت یقه ساتن تک‌دکمه همراه با شلوار دم‌پا گشاد در رنگ زرشکی شرابی و مشکی.',
        accentLabel: 'ست مجلسی',
        targetProductId: 'ulduz-burgundy-suit',
        gradientClass: 'from-[#29191b] via-[#4a1c22] to-[#211b1b]',
      },
    ],
  },
  {
    id: 'story-engagement',
    title: 'لباس عقد و شیری',
    icon: 'heart',
    slides: [
      {
        id: 'st-5-1',
        headline: 'پیراهن شیری مرواریدی مدل مه‌ناز',
        caption: 'چپ‌وراست پلیسه با آستین مچ‌دار مناسب بله‌برون، عقد محضری و دورهمی‌های روشن.',
        accentLabel: 'مراسم خاص',
        targetProductId: 'ulduz-ivory-wrap-party',
        gradientClass: 'from-[#2c2720] via-[#4a3e2c] to-[#24201b]',
      },
    ],
  },
  {
    id: 'story-crepe',
    title: 'ماکسی سرمه‌ای',
    icon: 'shirt',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ظرافت کرپ سرمه‌ای با آستین حریر',
        caption: 'مدل تارا با کمربند طلایی مات و تن‌خور کشیده مناسب تمام فصول.',
        accentLabel: 'استایل شب',
        targetProductId: 'ulduz-navy-crepe-maxi',
        gradientClass: 'from-[#171d28] via-[#222d40] to-[#19191b]',
      },
    ],
  },
  {
    id: 'story-accessory',
    title: 'شال و کیف',
    icon: 'shoppingBag',
    slides: [
      {
        id: 'st-7-1',
        headline: 'ست شال حریر شامپاینی و کیف کلچ',
        caption: 'هماهنگی کامل رنگ طلایی و مشکی برای تکمیل استایل لباس‌های مجلسی.',
        accentLabel: 'اکسسوری شب',
        targetProductId: 'ulduz-silk-shawl-clutch',
        gradientClass: 'from-[#242220] via-[#423520] to-[#1c1a18]',
      },
    ],
  },
  {
    id: 'story-sizing',
    title: 'کت و دامن',
    icon: 'ruler',
    slides: [
      {
        id: 'st-8-1',
        headline: 'ست کت و دامن مدادی مدل رزا',
        caption: 'دوخت دقیق با لایی‌کشی و دکمه‌های طلایی مات برای مهمانی‌های رسمی.',
        accentLabel: 'دوخت مزونی',
        targetProductId: 'ulduz-emerald-blazer-skirt',
        gradientClass: 'from-[#1d2824] via-[#274137] to-[#1c1d1c]',
      },
    ],
  },
];
