import { useMemo } from "react";

import { categories, faNumber, products, type CategoryId } from "@/data/catalog";
import { productMatches } from "@/lib/commerce";

import { Icon } from "./Icon";
import { ProductGrid } from "./ProductCard";
import { useStore, type SortBy } from "./StoreContext";

export function Shop({ category, query }: { category: string; query: string }) {
  const { sortBy, setSortBy } = useStore();
  const items = useMemo(() => {
    const filtered = products.filter((product) => {
      if (category in categories && product.category !== category) return false;
      if (category === "deals" && !product.old) return false;
      return productMatches(product, query);
    });
    if (sortBy === "low") return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === "high") return [...filtered].sort((a, b) => b.price - a.price);
    return filtered;
  }, [category, query, sortBy]);

  const heading = category in categories
    ? categories[category as CategoryId].name
    : category === "deals"
      ? "پیشنهادهای ویژه"
      : "همهٔ محصولات";
  const chips: [string, string][] = [
    ["", "همه"],
    ...Object.entries(categories).map(([id, item]) => [id, item.name] as [string, string]),
    ["deals", "پیشنهادهای ویژه"],
  ];

  return (
    <div className="shop-view">
      <div className="breadcrumb"><a href="#home">خانه</a> / فروشگاه</div>
      <h1 className="page-title">{query ? "نتایج جست‌وجو" : heading}</h1>
      <p>{query ? `«${query}» · ` : ""}{faNumber.format(items.length)} محصول</p>
      <div className="filter-bar">
        <nav className="chips" aria-label="فیلتر محصولات">
          {chips.map(([id, label]) => (
            <a
              key={id || "all"}
              className={`chip ${category === id ? "active" : ""}`}
              aria-current={category === id ? "page" : undefined}
              href={`#shop${id ? `/${id}` : ""}${query ? `?q=${encodeURIComponent(query)}` : ""}`}
            >
              {label}
            </a>
          ))}
        </nav>
        <label className="sort">
          مرتب‌سازی
          <span className="select-wrap">
            <select id="sort" value={sortBy} onChange={(event) => setSortBy(event.target.value as SortBy)}>
              <option value="featured">پیشنهادی</option>
              <option value="low">ارزان‌ترین</option>
              <option value="high">گران‌ترین</option>
            </select>
            <Icon name="down" />
          </span>
        </label>
      </div>
      {items.length ? (
        <ProductGrid items={items} />
      ) : (
        <div className="empty">
          <h2>محصولی پیدا نشد</h2>
          <p>دسته‌بندی یا عبارت دیگری را امتحان کنید.</p>
          <a className="primary" href="#shop">همهٔ محصولات</a>
        </div>
      )}
    </div>
  );
}
