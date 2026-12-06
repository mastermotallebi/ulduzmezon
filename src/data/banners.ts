import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_evening_gown_editorial_1796545685240.jpg';
import champagneGownImg from '../assets/images/dress_champagne_sequin_gown_1796545685875.jpg';
import blackVelvetMaxiImg from '../assets/images/dress_black_velvet_maxi_1796545685987.jpg';
import emeraldSilkMidiImg from '../assets/images/dress_emerald_silk_midi_1796545685164.jpg';
import burgundySuitImg from '../assets/images/dress_burgundy_blazer_suit_1796545686227.jpg';
import ivorySatinCocktailImg from '../assets/images/dress_ivory_satin_cocktail_1796545686899.jpg';
import silkShawlSvg from '../assets/images/accessory_silk_shawl.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-couture-gala',
    eyebrow: 'کالکشن جدید مزون اولدوز · گالری اَدِل شاه',
    title: 'شکوه لباس‌های مجلسی و ماکسی شب',
    subtitle: 'طراحی‌های خاص با پارچه‌های ساتن، مخمل و حریر پلیسه برای درخشش در مهمانی‌ها و مراسم ویژه',
    ctaLabel: 'مشاهده ماکسی آدلینا',
    targetProductId: 'ulduz-champagne-maxi',
    image: heroEditorialImg,
    gradientBg: 'from-[#1a1816] via-[#242220] to-[#3c2f1b]',
  },
  {
    id: 'slide-emerald-satin',
    eyebrow: 'استایل‌های ترند مهمانی',
    title: 'پیراهن‌های میدی و کوکتل ساتن',
    subtitle: 'برش‌های اریب، یقه آبشاری و رنگ‌های پرطرفدار زمردی و شیری با تن‌خور ظریف و مدرن',
    ctaLabel: 'بررسی پیراهن نوا',
    targetProductId: 'ulduz-emerald-silk-midi',
    image: emeraldSilkMidiImg,
    gradientBg: 'from-[#171e1c] via-[#1c2b26] to-[#242220]',
  },
  {
    id: 'slide-tailored-suits',
    eyebrow: 'ست‌های رسمی و شیک زنانه',
    title: 'کت و شلوارهای مجلسی یقه ساتن',
    subtitle: 'ترکیب دوخت مزونی، شلوار واید لگ و پارچه کرپ اعلا برای استایلی متمایز و باوقار',
    ctaLabel: 'مشاهده کت و شلوارها',
    targetCategory: 'evening-sets',
    image: burgundySuitImg,
    gradientBg: 'from-[#23191a] via-[#361d21] to-[#242220]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-maxi',
    tag: 'مراسم و تالار',
    title: 'ماکسی‌های مجلسی',
    subtitle: 'مخمل، حریر پلیسه و کارشده',
    categoryId: 'maxi-gowns',
    image: blackVelvetMaxiImg,
    surfaceGradient: 'from-[#242220] via-[#312d28] to-[#4a3921]',
  },
  {
    id: 'quad-cocktail',
    tag: 'شیک و ترند',
    title: 'پیراهن و میدی مجلسی',
    subtitle: 'یقه آبشاری و برش‌های ظریف',
    categoryId: 'cocktail-dresses',
    image: emeraldSilkMidiImg,
    surfaceGradient: 'from-[#1b2421] via-[#22362f] to-[#242220]',
  },
  {
    id: 'quad-suits',
    tag: 'استایل رسمی',
    title: 'کت و شلوار مجلسی',
    subtitle: 'دوخت مزونی و یقه ساتن',
    categoryId: 'evening-sets',
    image: burgundySuitImg,
    surfaceGradient: 'from-[#281b1d] via-[#3c2125] to-[#242220]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل استایل',
    title: 'شال حریر و اکسسوری',
    subtitle: 'هماهنگ با لباس‌های شب',
    categoryId: 'accessories',
    image: silkShawlSvg,
    surfaceGradient: 'from-[#26231f] via-[#383126] to-[#523f21]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'c-velvet', name: 'Silk Velvet', subtitle: 'مخمل ابریشمی مجلسی' },
  { id: 'c-satin', name: 'Luxe Satin', subtitle: 'ساتن ال‌ایکس و براق' },
  { id: 'c-crepe', name: 'Haute Crepe', subtitle: 'کرپ مازراتی خوش‌ایست' },
  { id: 'c-chiffon', name: 'Pleated Chiffon', subtitle: 'حریر پلیسه ریز' },
  { id: 'c-beaded', name: 'Pearl & Beadwork', subtitle: 'منجوق‌دوزی ظریف' },
  { id: 'c-tailored', name: 'Atelier Cut', subtitle: 'الگوسازی و دوخت مزونی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 's-maxi', name: 'Evening Maxi', subtitle: 'ماکسی‌های بلند شبانه' },
  { id: 's-midi', name: 'Cocktail Midi', subtitle: 'پیراهن‌های میدی ترند' },
  { id: 's-suit', name: 'Evening Blazer', subtitle: 'کت و شلوارهای رسمی' },
  { id: 's-bridal', name: 'Engagement Edit', subtitle: 'مناسب عقد و بله‌برون' },
  { id: 's-party', name: 'Soirée Chic', subtitle: 'استایل دورهمی و تولد' },
  { id: 's-adl', name: 'Adl Shah Gallery', subtitle: 'منتخب گالری اَدِل شاه' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-maxi',
    title: 'ماکسی‌های مجلسی و لباس شب',
    subtitle: 'از مخمل مشکی تا حریر پلیسه شامپاینی',
    categoryId: 'maxi-gowns',
    image: champagneGownImg,
  },
  {
    id: 'spot-party',
    title: 'پیراهن‌های عقد و مهمانی',
    subtitle: 'مدل‌های چپ‌وراست شیری و ساتن زمردی',
    categoryId: 'party-chic',
    image: ivorySatinCocktailImg,
  },
];
