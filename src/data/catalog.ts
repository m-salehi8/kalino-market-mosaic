export const ASSET_BASE = "https://kalino-market.spicycup9.chatgpt.site/assets";

export type CategoryId = "mobile" | "power" | "tools" | "wear";

export type Product = {
  id: string;
  category: CategoryId;
  title: string;
  brand: string;
  line: string;
  price: number;
  old?: number;
  desc: string;
  spec: [string, string][];
  variants?: string[];
};

export const products: Product[] = [
  {
    id: "bank",
    category: "power",
    title: "پاوربانک نُوا ۲۰۰۰۰",
    brand: "Nova",
    line: "۲۰٬۰۰۰ میلی‌آمپرساعت · USB-C",
    price: 1890000,
    old: 2290000,
    desc: "برای شارژ موبایل و لوازم کوچک در سفر و استفادهٔ روزمره. نمایشگر روی بدنه میزان شارژ را نشان می‌دهد.",
    spec: [
      ["ظرفیت", "۲۰٬۰۰۰ میلی‌آمپرساعت"],
      ["توان خروجی", "۲۲٫۵ وات"],
      ["درگاه", "USB-C و USB-A"],
      ["رنگ", "گرافیتی"],
    ],
  },
  {
    id: "buds",
    category: "mobile",
    title: "ایرباد بی‌سیم اکو ایر",
    brand: "Echo",
    line: "بلوتوث ۵٫۳ · کیس شارژ",
    price: 1490000,
    old: 1790000,
    desc: "ایرباد سبک برای مکالمه و موسیقی با کیس شارژ جمع‌وجور و کنترل لمسی.",
    spec: [
      ["اتصال", "بلوتوث ۵٫۳"],
      ["شارژدهی با کیس", "تا ۲۴ ساعت"],
      ["نوع کنترل", "لمسی"],
      ["رنگ", "سفید"],
    ],
  },
  {
    id: "drill",
    category: "tools",
    title: "دریل شارژی فورج ۲۰ ولت",
    brand: "Forge",
    line: "۲۰ ولت · باتری لیتیومی",
    price: 3990000,
    old: 4490000,
    desc: "دریل شارژی برای سوراخ‌کاری سبک و بستن پیچ در کارهای خانگی و کارگاهی.",
    spec: [
      ["ولتاژ", "۲۰ ولت"],
      ["نوع باتری", "لیتیوم‌یون"],
      ["تنظیم سرعت", "دو سرعته"],
      ["رنگ", "آبی و مشکی"],
    ],
  },
  {
    id: "shirt",
    category: "wear",
    title: "تی‌شرت نخی بیسیک",
    brand: "Everyday",
    line: "پنبه‌ای · برش آزاد",
    price: 590000,
    old: 690000,
    desc: "تی‌شرت یقه‌گرد با پارچهٔ پنبه‌ای و برش آزاد برای استفادهٔ روزمره.",
    spec: [
      ["جنس", "پنبه"],
      ["برش", "آزاد"],
      ["یقه", "گرد"],
      ["رنگ", "کرم"],
    ],
    variants: ["S", "M", "L", "XL"],
  },
  {
    id: "case",
    category: "mobile",
    title: "قاب محافظ بلو گارد",
    brand: "Blue Guard",
    line: "لبهٔ برجسته · آیفون ۱۵ پرو",
    price: 420000,
    desc: "قاب نیمه‌سخت با لبه‌های برجسته برای محافظت از نمایشگر و دوربین.",
    spec: [
      ["سازگاری", "آیفون ۱۵ پرو"],
      ["جنس", "TPU و پلی‌کربنات"],
      ["لبهٔ دوربین", "برجسته"],
      ["رنگ", "آبی کبالت"],
    ],
  },
  {
    id: "charger",
    category: "power",
    title: "شارژر دیواری نُوا ۳۳ وات",
    brand: "Nova",
    line: "۳۳ وات · USB-C",
    price: 885000,
    desc: "شارژر دیواری جمع‌وجور با خروجی USB-C برای موبایل و گجت‌های سازگار.",
    spec: [
      ["توان", "۳۳ وات"],
      ["درگاه خروجی", "USB-C"],
      ["نوع دوشاخه", "دوپین"],
      ["رنگ", "سفید"],
    ],
  },
];

export const categories: Record<
  CategoryId,
  { name: string; short: string; note: string; image: string; tint: string }
> = {
  mobile: { name: "اکسسوری موبایل", short: "اکسسوری", note: "قاب و هدفون", image: "case", tint: "category-mobile" },
  power: { name: "پاوربانک و شارژر", short: "پاوربانک", note: "شارژ در خانه و سفر", image: "bank", tint: "category-power" },
  tools: { name: "ابزار برقی", short: "ابزار برقی", note: "دریل و پیچ‌گوشتی", image: "drill", tint: "category-tools" },
  wear: { name: "پوشاک", short: "پوشاک", note: "لباس روزمره", image: "shirt", tint: "category-wear" },
};

export const partners = {
  digi: {
    title: "بازار دیجی‌کالا",
    label: "خرید از دیجی‌کالا",
    note: "بازار آنلاین",
    icon: "store",
    message: "در نسخهٔ عملیاتی، این بخش به صفحهٔ فروشگاه یا محصول در دیجی‌کالا می‌رود. لینک فروشنده هنوز تنظیم نشده است.",
  },
  snapp: {
    title: "اسنپ‌پی",
    label: "پرداخت اقساطی با اسنپ‌پی",
    note: "پرداخت اقساطی",
    icon: "card",
    message: "این بخش نمای روش پرداخت اقساطی در سبد خرید است. اتصال به درگاه اسنپ‌پی فعال نیست.",
  },
} as const;

export type PartnerId = keyof typeof partners;

export const faNumber = new Intl.NumberFormat("fa-IR");
export const productById = (id: string | undefined) => products.find((product) => product.id === id);
export const productImage = (id: string) => `${ASSET_BASE}/${id}.webp`;
export const categoryName = (id: CategoryId) => categories[id].name;
export const formatDate = (date: string) => new Date(date).toLocaleDateString("fa-IR");
