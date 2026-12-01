import { categories, faNumber, productById, productImage, products } from "@/data/catalog";

import { Icon } from "./Icon";
import { Money } from "./Money";
import { PartnerStrip } from "./PartnerStrip";
import { ProductGrid } from "./ProductCard";
import { ServiceHighlights } from "./ServiceHighlights";

export function Home() {
  const featured = productById("bank") ?? products[0];
  if (!featured) return null;

  return (
    <div className="home-view">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="hero-kicker"><Icon name="bolt" /> پاوربانک و شارژر</span>
          <h1 id="hero-title">شارژ همراه،<br /><span>هرجا که می‌روید</span></h1>
          <p>برای سفر، محل کار و استفادهٔ روزمره</p>
          <div className="hero-feature">
            <div><strong>{featured.title}</strong><Money amount={featured.price} /></div>
            <a className="primary" href={`#product/${featured.id}`}>مشخصات محصول</a>
          </div>
        </div>
        <div className="hero-media">
          <img
            src={`${productImage("hero")}`}
            alt="پاوربانک گرافیتی و هدفون بی‌سیم روی استند آبی"
            fetchPriority="high"
          />
        </div>
      </section>

      <ServiceHighlights />

      <section className="section categories-section">
        <div className="section-head">
          <h2>دسته‌بندی محصولات</h2>
          <a className="text-link" href="#shop">همهٔ محصولات</a>
        </div>
        <div className="categories">
          {Object.entries(categories).map(([id, category]) => {
            const count = products.filter((product) => product.category === id).length;
            return (
              <a
                className={`category ${category.tint}`}
                href={`#shop/${id}`}
                key={id}
                aria-label={`${category.name}، ${faNumber.format(count)} کالا`}
              >
                <span className="category-copy">
                  <strong>
                    <span className="category-full">{category.name}</span>
                    <span className="category-short" aria-hidden="true">{category.short}</span>
                  </strong>
                  <small>{faNumber.format(count)} کالا</small>
                </span>
                <span className="category-media"><img src={productImage(category.image)} alt="" /></span>
              </a>
            );
          })}
        </div>
      </section>
      <PartnerStrip />
      <section className="section featured-section">
        <div className="section-head">
          <h2>محصولات کالینو</h2>
          <a className="text-link" href="#shop">فیلتر و مرتب‌سازی</a>
        </div>
        <ProductGrid items={products} />
      </section>
    </div>
  );
}
