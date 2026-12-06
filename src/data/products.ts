import type { CategoryId } from './categories';

import champagneGownImg from '../assets/images/dress_champagne_sequin_gown_1796545685875.jpg';
import blackVelvetMaxiImg from '../assets/images/dress_black_velvet_maxi_1796545685987.jpg';
import emeraldSilkMidiImg from '../assets/images/dress_emerald_silk_midi_1796545685164.jpg';
import burgundySuitImg from '../assets/images/dress_burgundy_blazer_suit_1796545686227.jpg';
import ivorySatinCocktailImg from '../assets/images/dress_ivory_satin_cocktail_1796545686899.jpg';
import pleatedCrepeSvg from '../assets/images/dress_pleated_crepe.svg';
import tailoredCapeSvg from '../assets/images/dress_tailored_cape.svg';
import silkShawlSvg from '../assets/images/accessory_silk_shawl.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'ulduz-champagne-maxi',
    title: 'ماکسی مجلسی شامپاینی مدل آدلینا با شنل کارشده',
    englishModel: 'Adelina Champagne Maxi',
    brandName: 'Ulduz Mezon',
    categoryId: 'maxi-gowns',
    categoryLabel: 'لباس مجلسی ماکسی',
    image: champagneGownImg,
    gallery: [champagneGownImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'ماکسی بلند پلیسه با کمر کارشده و سرآستین شنل تور منجوق‌دوزی مناسب مراسم شب و نامزدی.',
    fullDescription:
      'مدل نمایشی آدلینا با پارچه حریر پلیسه ریز و شنل ظریف منجوق‌دوزی روی شانه طراحی شده است تا در مهمانی‌های رسمی و مراسم تالار ایستایی متناسب و درخشش ملایم ایجاد کند. اطلاعات این کالا نمونه نمایشی فروشگاه مزون اولدوز است.',
    variants: [
      {
        id: 'adelina-champagne-38',
        label: 'شامپاینی طلایی · سایز ۳۸ تا ۴۰',
        colorName: 'شامپاینی طلایی',
        colorHex: '#c8a45d',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۸ تا ۴۰ (M)',
        price: 7850000,
        originalPrice: 8900000,
        stock: 6,
        image: champagneGownImg,
      },
      {
        id: 'adelina-champagne-42',
        label: 'شامپاینی طلایی · سایز ۴۲ تا ۴۴',
        colorName: 'شامپاینی طلایی',
        colorHex: '#c8a45d',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۲ تا ۴۴ (L)',
        price: 7850000,
        originalPrice: 8900000,
        stock: 4,
        image: champagneGownImg,
      },
      {
        id: 'adelina-rosegold-46',
        label: 'رزگلد بژ · سایز ۴۶ (XL)',
        colorName: 'رزگلد بژ',
        colorHex: '#b98b73',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۶ (XL)',
        price: 8150000,
        stock: 0,
        image: champagneGownImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'حریر پلیسه درجه‌یک با آستری ساتن لطیف' },
      { label: 'تزئینات', value: 'شنل تور کارشده با منجوق و پولک مات' },
      { label: 'قد لباس', value: 'ماکسی بلند (حدود ۱۵۰ سانتی‌متر)' },
      { label: 'مناسب برای', value: 'مراسم عقد، نامزدی و مهمانی‌های شبانه' },
      { label: 'نحوه نگهداری', value: 'خشک‌شویی تخصصی با بخار ملایم' },
    ],
    faqs: [
      {
        question: 'آیا شنل کارشده این مدل به لباس متصل است؟',
        answer: 'در طراحی نمونه این مدل، شنل روی سرشانه دوخت ظریف دارد تا فرم یقه و پشت لباس ثابت بماند.',
      },
      {
        question: 'چگونه سایز مناسب را انتخاب کنیم؟',
        answer: 'در جدول سایز استاندارد نمونه، سایز ۳۸ تا ۴۰ مناسب دور سینه ۸۸ تا ۹۴ سانتی‌متر و سایز ۴۲ تا ۴۴ مناسب ۹۶ تا ۱۰۲ سانتی‌متر است.',
      },
    ],
  },
  {
    id: 'ulduz-velvet-black-maxi',
    title: 'ماکسی مخمل مشکی یقه کارشده مدل سوگند',
    englishModel: 'Sogand Velvet Evening Gown',
    brandName: 'Ulduz Mezon',
    categoryId: 'maxi-gowns',
    categoryLabel: 'لباس مجلسی ماکسی',
    image: blackVelvetMaxiImg,
    gallery: [blackVelvetMaxiImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'لباس مجلسی بلند از مخمل ابریشمی با یقه نگین‌دوزی طلایی و دامن کلوش خوش‌ایست.',
    fullDescription:
      'ماکسی مخمل مدل سوگند با برش کمر دقیق و ریزش نرم دامن، استایلی کلاسیک و کشیده برای شب‌نشینی‌ها و مجالس رسمی فراهم می‌کند. مشخصات و قیمت این محصول به‌صورت نمایشی درج شده است.',
    variants: [
      {
        id: 'sogand-black-38',
        label: 'مشکی مخمل · سایز ۳۸ تا ۴۰',
        colorName: 'مشکی مخمل',
        colorHex: '#18181b',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۸ تا ۴۰ (M)',
        price: 6950000,
        originalPrice: 7800000,
        stock: 8,
        image: blackVelvetMaxiImg,
      },
      {
        id: 'sogand-espresso-42',
        label: 'قهوه‌ای اسپرسو · سایز ۴۲ تا ۴۴',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#3f2e26',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۲ تا ۴۴ (L)',
        price: 6950000,
        stock: 5,
        image: blackVelvetMaxiImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'مخمل سوپر ابریشم با کشسانی ملایم' },
      { label: 'نوع یقه', value: 'یقه هالتری بسته با حاشیه سنگی طلایی' },
      { label: 'قد لباس', value: 'ماکسی بلند (۱۴۸ سانتی‌متر)' },
      { label: 'بسته‌شدن', value: 'زیپ مخفی در پشت لباس' },
    ],
    faqs: [
      {
        question: 'آیا پارچه مخمل روی تن کشسانی دارد؟',
        answer: 'بله، بافت مخمل نمونه دارای کشسانی کنترل‌شده است که حرکت و نشستن در مراسم را راحت می‌کند.',
      },
    ],
  },
  {
    id: 'ulduz-emerald-silk-midi',
    title: 'پیراهن مجلسی ساتن زمردی یقه آبشاری مدل نوا',
    englishModel: 'Nava Emerald Satin Midi',
    brandName: 'Ulduz Mezon',
    categoryId: 'cocktail-dresses',
    categoryLabel: 'پیراهن و میدی مجلسی',
    image: emeraldSilkMidiImg,
    gallery: [emeraldSilkMidiImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پیراهن میدی ساتن ابریشمی با یقه آبشاری ظریف و برش اریب دامن برای مهمانی‌های خاص.',
    fullDescription:
      'پیراهن میدی مدل نوا با پارچه ساتن براق و تن‌خور اریب (Bias Cut)، حرکت طبیعی پارچه را در مهمانی‌های عصرانه، تولد و دورهمی‌های رسمی برجسته می‌کند.',
    variants: [
      {
        id: 'nava-emerald-36',
        label: 'سبز زمردی · سایز ۳۶ تا ۳۸',
        colorName: 'سبز زمردی',
        colorHex: '#166534',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۶ تا ۳۸ (S)',
        price: 4650000,
        originalPrice: 5250000,
        stock: 10,
        image: emeraldSilkMidiImg,
      },
      {
        id: 'nava-emerald-40',
        label: 'سبز زمردی · سایز ۴۰ تا ۴۲',
        colorName: 'سبز زمردی',
        colorHex: '#166534',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۰ تا ۴۲ (M/L)',
        price: 4650000,
        originalPrice: 5250000,
        stock: 7,
        image: emeraldSilkMidiImg,
      },
      {
        id: 'nava-sapphire-40',
        label: 'سرمه‌ای یاقوتی · سایز ۴۰ تا ۴۲',
        colorName: 'سرمه‌ای یاقوتی',
        colorHex: '#1e3a8a',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۰ تا ۴۲ (M/L)',
        price: 4750000,
        stock: 4,
        image: emeraldSilkMidiImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن ال‌ایکس با بافت نرم و آستری تمام‌قد' },
      { label: 'مدل یقه', value: 'یقه آبشاری نرم (Cowl Neck)' },
      { label: 'قد دامن', value: 'میدی (حدود ۱۱۸ سانتی‌متر)' },
      { label: 'مناسب برای', value: 'تولد، سالگرد، مهمانی‌های نیمه‌رسمی و رسمی' },
    ],
    faqs: [
      {
        question: 'آیا پیراهن ساتن بدن‌نما است؟',
        answer: 'خیر، این مدل همراه با آستری هم‌رنگ و سبک طراحی شده تا ایستایی یکدست داشته باشد.',
      },
    ],
  },
  {
    id: 'ulduz-burgundy-suit',
    title: 'ست کت و شلوار مجلسی زرشکی یقه ساتن مدل دلارا',
    englishModel: 'Delara Tailored Evening Suit',
    brandName: 'Ulduz Mezon',
    categoryId: 'evening-sets',
    categoryLabel: 'کت و شلوار مجلسی',
    image: burgundySuitImg,
    gallery: [burgundySuitImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست سه‌تکه کت تک‌دکمه با برگردان ساتن، تاپ هم‌رنگ و شلوار راسته واید لگ.',
    fullDescription:
      'کت و شلوار مجلسی مدل دلارا انتخابی مدرن و قدرتمند برای بانوانی است که در مراسم رسمی، مهمانی‌های شبانه یا مراسم نامزدی به دنبال استایل مینیمال و متفاوت هستند.',
    variants: [
      {
        id: 'delara-burgundy-38',
        label: 'زرشکی شرابی · سایز ۳۸ تا ۴۰',
        colorName: 'زرشکی شرابی',
        colorHex: '#7f1d1d',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۳۸ تا ۴۰ (M)',
        price: 6200000,
        originalPrice: 6900000,
        stock: 9,
        image: burgundySuitImg,
      },
      {
        id: 'delara-black-42',
        label: 'مشکی کلاسیک · سایز ۴۲ تا ۴۴',
        colorName: 'مشکی کلاسیک',
        colorHex: '#1f2937',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۴۲ تا ۴۴ (L)',
        price: 6200000,
        stock: 5,
        image: burgundySuitImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'کت بلیزر یقه ساتن + شلوار دم‌پا گشاد + تاپ ساتن' },
      { label: 'جنس پارچه', value: 'کرپ مازراتی درجه‌یک و یقه ساتن مات' },
      { label: 'قد کت / شلوار', value: 'کت ۷۲ سانتی‌متر · شلوار ۱۱۰ سانتی‌متر' },
      { label: 'دوخت', value: 'لایی‌کشی صنعتی و اپل‌گذاری ظریف سرشانه' },
    ],
    faqs: [
      {
        question: 'آیا امکان استفاده جداگانه از کت و شلوار وجود دارد؟',
        answer: 'بله، هر سه تکه به‌صورت مجزا نیز به‌راحتی با آیتم‌های دیگر کمد لباس ست می‌شوند.',
      },
    ],
  },
  {
    id: 'ulduz-ivory-wrap-party',
    title: 'پیراهن مجلسی چپ‌وراست ساتن شیری مدل مه‌ناز',
    englishModel: 'Mahnaz Ivory Pleated Dress',
    brandName: 'Ulduz Mezon',
    categoryId: 'party-chic',
    categoryLabel: 'استایل مهمانی و ترند',
    image: ivorySatinCocktailImg,
    gallery: [ivorySatinCocktailImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'پیراهن آستین بلند سرمچ‌دار با دامن پلیسه و کمربند گره‌ای مناسب عقد محضری و دورهمی.',
    fullDescription:
      'پیراهن شیری مرواریدی مدل مه‌ناز با طراحی چپ‌وراست قابل تنظیم روی کمر و مچ‌های دکمه‌دار ظریف، برای مراسم بله‌برون، عقد و مهمانی‌های روشن انتخابی شیک و پرطرفدار است.',
    variants: [
      {
        id: 'mahnaz-ivory-36',
        label: 'شیری مرواریدی · سایز ۳۶ تا ۳۸',
        colorName: 'شیری مرواریدی',
        colorHex: '#ede6d8',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۶ تا ۳۸ (S)',
        price: 4950000,
        originalPrice: 5600000,
        stock: 11,
        image: ivorySatinCocktailImg,
      },
      {
        id: 'mahnaz-champagne-40',
        label: 'نباتی روشن · سایز ۴۰ تا ۴۲',
        colorName: 'نباتی روشن',
        colorHex: '#dfd3bc',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۰ تا ۴۲ (M/L)',
        price: 4950000,
        stock: 6,
        image: ivorySatinCocktailImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'ساتن کرپ ابریشمی با پلیسه دائمی دامن' },
      { label: 'مدل آستین', value: 'آستین بلند پفی با مچ چنددکمه‌ای' },
      { label: 'قد لباس', value: 'زیر زانو / میدی (۱۱۰ سانتی‌متر)' },
      { label: 'بستن کمر', value: 'کمربند پارچه‌ای هم‌جنس قابل تنظیم' },
    ],
    faqs: [
      {
        question: 'آیا این مدل برای مراسم عقد و بله‌برون مناسب است؟',
        answer: 'بله، رنگ شیری مرواریدی و آستین بلند پوشیده آن دقیقاً برای مراسم بله‌برون و عقد طراحی شده است.',
      },
    ],
  },
  {
    id: 'ulduz-navy-crepe-maxi',
    title: 'ماکسی کرپ سرمه‌ای شب آستین حریر مدل تارا',
    englishModel: 'Tara Midnight Crepe Maxi',
    brandName: 'Ulduz Mezon',
    categoryId: 'maxi-gowns',
    categoryLabel: 'لباس مجلسی ماکسی',
    image: pleatedCrepeSvg,
    gallery: [pleatedCrepeSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'ماکسی بلند سرمه‌ای شب با یقه هفت، کمربند طلایی ظریف و آستین‌های حریر ریزش‌دار.',
    fullDescription:
      'مدل تارا ترکیبی از سادگی مدرن و جزئیات طلایی است که تن‌خور کشیده‌ای ایجاد می‌کند و برای تمام فصول سال در مهمانی‌ها کاربرد دارد.',
    variants: [
      {
        id: 'tara-navy-38',
        label: 'سرمه‌ای شب · سایز ۳۸ تا ۴۰',
        colorName: 'سرمه‌ای شب',
        colorHex: '#172030',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۳۸ تا ۴۰ (M)',
        price: 5400000,
        originalPrice: 6100000,
        stock: 7,
        image: pleatedCrepeSvg,
      },
      {
        id: 'tara-navy-44',
        label: 'سرمه‌ای شب · سایز ۴۴ تا ۴۶',
        colorName: 'سرمه‌ای شب',
        colorHex: '#172030',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'سایز ۴۴ تا ۴۶ (XL)',
        price: 5600000,
        stock: 4,
        image: pleatedCrepeSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ کش اعلا + آستین حریر ژورژت' },
      { label: 'کمربند', value: 'کمربند طلایی مات متصل به کمر' },
      { label: 'قد لباس', value: 'ماکسی (۱۴۸ سانتی‌متر)' },
    ],
    faqs: [
      {
        question: 'آیا پارچه چروک‌پذیر است؟',
        answer: 'خیر، کرپ کش استفاده‌شده در این نمونه مقاومت بسیار خوبی در برابر چروک شدن هنگام نشستن دارد.',
      },
    ],
  },
  {
    id: 'ulduz-emerald-blazer-skirt',
    title: 'ست کت و دامن مدادی مجلسی مدل رزا',
    englishModel: 'Rosa Tailored Skirt Set',
    brandName: 'Ulduz Mezon',
    categoryId: 'evening-sets',
    categoryLabel: 'کت و شلوار مجلسی',
    image: tailoredCapeSvg,
    gallery: [tailoredCapeSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'ست دوتکه کت دکمه‌دار و دامن میدی مدادی با کمربند طلایی برای مهمانی‌های رسمی.',
    fullDescription:
      'ست کت و دامن مدل رزا برای استایل رسمی و شیک بانوان با تمرکز بر کمر باریک و دامن میدی چاک‌دار از پشت طراحی شده است.',
    variants: [
      {
        id: 'rosa-emerald-std',
        label: 'سبز یشمی تیره · سایز استاندارد ۳۸ تا ۴۰',
        colorName: 'سبز یشمی تیره',
        colorHex: '#1e473b',
        optionGroupLabel: 'سایز ست',
        optionValue: 'سایز ۳۸ تا ۴۰ (M)',
        price: 5850000,
        originalPrice: 6450000,
        stock: 9,
        image: tailoredCapeSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ دیور ضخیم با آستری کامل' },
      { label: 'دکمه‌ها', value: 'دکمه‌های طلایی مات اختصاصی' },
      { label: 'قد دامن', value: '۷۸ سانتی‌متر (میدی)' },
    ],
    faqs: [
      {
        question: 'آیا دامن این ست چاک دارد؟',
        answer: 'بله، یک چاک کوتاه پشتی برای راحتی در گام برداشتن در طراحی در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'ulduz-silk-shawl-clutch',
    title: 'ست شال حریر ابریشم طلایی و کیف دستی مجلسی',
    englishModel: 'Adl Gold Silk Shawl & Clutch',
    brandName: 'Ulduz Mezon',
    categoryId: 'accessories',
    categoryLabel: 'شال و اکسسوری مجلسی',
    image: silkShawlSvg,
    gallery: [silkShawlSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'شال مجلسی حریر ابریشم با درخشش شامپاینی همراه با کیف دستی مشکی و قفل طلایی.',
    fullDescription:
      'تکمیل‌کننده نهایی لباس‌های مجلسی ماکسی و کت و شلوارهای تیره؛ شال حریر لطیف بدون سر خوردن روی مو به همراه کیف دستی شب با زنجیر مخفی.',
    variants: [
      {
        id: 'adl-shawl-gold',
        label: 'شامپاینی طلایی / کیف مشکی',
        colorName: 'طلایی و مشکی',
        colorHex: '#c89f4a',
        optionGroupLabel: 'ست اکسسوری',
        optionValue: 'شال ۷۰×۲۰۰ + کیف کلچ',
        price: 1950000,
        originalPrice: 2300000,
        stock: 15,
        image: silkShawlSvg,
      },
    ],
    specs: [
      { label: 'ابعاد شال', value: '۷۰ در ۲۰۰ سانتی‌متر' },
      { label: 'جنس شال', value: 'حریر ابریشم مات ضدلغزش' },
      { label: 'متعلقات کیف', value: 'زنجیر طلایی جداشدنی با قفل مگنتی' },
    ],
    faqs: [
      {
        question: 'آیا کیف جا برای گوشی و لوازم ضروری دارد؟',
        answer: 'بله، ابعاد داخلی کیف برای گوشی هوشمند، کلید و رژلب کاملاً مناسب است.',
      },
    ],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
