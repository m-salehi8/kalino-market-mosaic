import { useEffect, useState, type FormEvent } from "react";

import { categories, faNumber } from "@/data/catalog";
import { cartQuantity } from "@/lib/commerce";

import { Icon } from "./Icon";
import { useStore } from "./StoreContext";

export function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <a className="wordmark" href="#home" aria-label="کالینو، صفحهٔ اصلی">
      <span className="brand-mark">
        <Icon name="bag" />
      </span>
      <span>
        کالینو<span className="brand-dot">.</span>
        {!footer && <small>KALINO</small>}
      </span>
    </a>
  );
}

export function Header({ page, category, query }: { page: string; category: string; query: string }) {
  const { cart, openPanel } = useStore();
  const [search, setSearch] = useState(query);
  const [scrolled, setScrolled] = useState(false);
  const count = cartQuantity(cart);

  useEffect(() => setSearch(query), [query]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    const value = search.trim();
    window.location.hash = `#shop${value ? `?q=${encodeURIComponent(value)}` : ""}`;
  }

  return (
    <>
      <a className="skip" href="#content">رفتن به محتوای اصلی</a>
      <div className="topline">
        <Icon name="spark" />
        <span>کالینو، فروشگاه اکسسوری موبایل، ابزار و پوشاک</span>
        <span className="topline-sep" aria-hidden="true" />
        <span>ارسال سریع به سراسر کشور</span>
      </div>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="shell header-main">
          <Wordmark />
          <form id="search-form" role="search" onSubmit={submitSearch}>
            <Icon name="search" />
            <input
              id="search"
              type="search"
              aria-label="جست‌وجوی محصول"
              placeholder="جست‌وجوی کالا، برند یا مشخصات"
              autoComplete="off"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <button type="submit">جست‌وجو</button>
          </form>
          <div className="header-actions">
            <a className="ghost" href="#profile">حساب من</a>
            <button
              type="button"
              className="icon-button"
              aria-label="علاقه‌مندی‌ها"
              title="علاقه‌مندی‌ها"
              onClick={() => openPanel("saved")}
            >
              <Icon name="heart" />
            </button>
            <button type="button" className="cart-button" aria-label="سبد خرید" onClick={() => openPanel("cart")}>
              <Icon name="bag" />
              <span className="cart-label">سبد خرید</span>
              {count > 0 && <span className="count">{faNumber.format(count)}</span>}
            </button>
          </div>
        </div>
        <nav className="shell navigation" aria-label="دسته‌بندی محصولات">
          <a className="all-link" href="#shop" aria-current={page === "shop" && !category ? "page" : undefined}>
            <Icon name="grid" /> همه محصولات
          </a>
          {Object.entries(categories).map(([id, item]) => (
            <a key={id} href={`#shop/${id}`} aria-current={page === "shop" && category === id ? "page" : undefined}>
              {item.name}
            </a>
          ))}
          <a
            className="offer-link"
            href="#shop/deals"
            aria-current={page === "shop" && category === "deals" ? "page" : undefined}
          >
            <Icon name="bolt" /> پیشنهادهای ویژه
          </a>
        </nav>
      </header>
      {page === "home" && (
        <nav className="mobile-cats" aria-label="دسته‌بندی‌های سریع">
          <a href="#shop" aria-current={page === "shop" && !category ? "page" : undefined}>
            <Icon name="grid" /> همه
          </a>
          {Object.entries(categories).map(([id, item]) => (
            <a key={id} href={`#shop/${id}`}>
              {item.short}
            </a>
          ))}
          <a href="#shop/deals">
            <Icon name="bolt" /> ویژه
          </a>
        </nav>
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="shell footer-content">
        <Wordmark footer />
        <p>نسخهٔ نمایشی فروشگاه کالینو</p>
        <a href="#shop">مشاهدهٔ محصولات</a>
      </div>
    </footer>
  );
}

export function MobileDock({ page }: { page: string }) {
  const { cart, openPanel } = useStore();
  const count = cartQuantity(cart);
  const active = page === "shop" ? "shop" : page === "product" ? "" : page === "profile" ? "profile" : "home";

  return (
    <nav className="mobile-dock" aria-label="ناوبری اصلی">
      <a href="#home" aria-current={active === "home" ? "page" : undefined}>
        <span className="dock-icon"><Icon name="home" /></span><span>خانه</span>
      </a>
      <a href="#shop" aria-current={active === "shop" ? "page" : undefined}>
        <span className="dock-icon"><Icon name="grid" /></span><span>فروشگاه</span>
      </a>
      <a href="#profile" aria-current={active === "profile" ? "page" : undefined}>
        <span className="dock-icon"><Icon name="user" /></span><span>حساب من</span>
      </a>
      <button type="button" onClick={() => openPanel("cart")}>
        <span className="dock-icon">
          <Icon name="bag" />
          {count > 0 && <span className="dock-count">{faNumber.format(count)}</span>}
        </span>
        <span>سبد خرید</span>
      </button>
    </nav>
  );
}
