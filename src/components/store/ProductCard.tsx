import { categories, faNumber, productImage, type Product } from "@/data/catalog";
import { discountPercent } from "@/lib/commerce";

import { Icon } from "./Icon";
import { Money } from "./Money";
import { useStore } from "./StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, saved, toggleSaved } = useStore();
  const discount = discountPercent(product);
  const productHref = `#product/${product.id}`;

  return (
    <article className="product-card">
      <a className="product-visual" href={productHref} aria-label={product.title}>
        <img src={productImage(product.id)} alt="" loading="lazy" width="512" height="512" />
      </a>
      {discount > 0 && <span className="badge">{faNumber.format(discount)}٪</span>}
      <button
        type="button"
        className="square favorite"
        aria-label={`علاقه‌مندی: ${product.title}`}
        aria-pressed={saved.has(product.id)}
        onClick={() => toggleSaved(product.id)}
      >
        <Icon name="heart" />
      </button>
      <div className="product-meta">
        <span className="category-label">{categories[product.category].name}</span>
        <h3 className="product-title">
          <a href={productHref}>{product.title}</a>
        </h3>
        <span className="spec-line">{product.line}</span>
        <div className="price-row">
          <div>
            {product.old && <del className="old-price">{faNumber.format(product.old)}</del>}
            <Money amount={product.price} />
          </div>
          {product.variants ? (
            <a className="square add" href={productHref} aria-label={`انتخاب سایز ${product.title}`}>
              <Icon name="plus" />
            </a>
          ) : (
            <button
              type="button"
              className="square add"
              aria-label={`افزودن ${product.title} به سبد`}
              onClick={() => addToCart(product.id)}
            >
              <Icon name="plus" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="product-grid">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
