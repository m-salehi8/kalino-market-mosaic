import { categoryName, products, type Product } from "@/data/catalog";

export type Cart = Record<string, number>;

export function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[\u200c٬]/g, "")
    .trim();
}

export function productMatches(product: Product, query: string) {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const haystack = normalizeSearch(
    [product.title, product.brand, categoryName(product.category), product.line, product.desc, ...product.spec.flat()].join(" "),
  );
  return terms.every((term) => haystack.includes(term));
}

export function discountPercent(product: Product) {
  return product.old ? Math.round((1 - product.price / product.old) * 100) : 0;
}

export function cartKey(productId: string, size?: string) {
  return size ? `${productId}:${size}` : productId;
}

export function nextCartQuantity(current: number, delta: number) {
  return Math.max(0, Math.min(99, current + delta));
}

export function cartTotal(cart: Cart) {
  return Object.entries(cart).reduce((total, [key, quantity]) => {
    const product = products.find((item) => item.id === key.split(":")[0]);
    return product ? total + product.price * quantity : total;
  }, 0);
}

export function cartQuantity(cart: Cart) {
  return Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
}
