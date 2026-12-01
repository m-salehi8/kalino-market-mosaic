import { useState, type FormEvent } from "react";

import { categories, faNumber, formatDate, productById, productImage, products, type Product } from "@/data/catalog";

import { Icon } from "./Icon";
import { Money } from "./Money";
import { PartnerStrip } from "./PartnerStrip";
import { ProductGrid } from "./ProductCard";
import { ServiceHighlights } from "./ServiceHighlights";
import { useStore } from "./StoreContext";

function Reviews({ product }: { product: Product }) {
  const {
    reviews,
    signedIn,
    signIn,
    productLikes,
    toggleProductLike,
    addReview,
    removeReview,
    likeReview,
  } = useStore();
  const productReviews = reviews
    .filter((review) => review.productId === product.id)
    .sort((a, b) => b.date.localeCompare(a.date));
  const liked = productLikes.has(product.id);

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    addReview(
      product.id,
      String(data.get("name") ?? ""),
      Number(data.get("stars") ?? 5),
      String(data.get("body") ?? ""),
    );
    form.reset();
  }

  return (
    <section id="reviews" className="section panel" aria-label="دیدگاه‌ها">
      {signedIn ? (
        <button
          type="button"
          className="chip"
          aria-pressed={liked}
          onClick={() => toggleProductLike(product.id)}
        >
          پسندیدن کالا · {faNumber.format(liked ? 1 : 0)}
        </button>
      ) : (
        <small>{faNumber.format(0)} پسند برای این کالا</small>
      )}
      <h2>دیدگاه‌ها <small>{faNumber.format(productReviews.length)}</small></h2>
      {productReviews.length === 0 && <p>اولین تجربهٔ خود از این محصول را بنویسید.</p>}
      {productReviews.map((review) => (
        <article className="review" key={review.id}>
          <strong>{review.name}</strong>
          <small>{faNumber.format(review.stars)} از ۵ · {formatDate(review.date)}</small>
          <p>{review.body}</p>
          {signedIn ? (
            <>
              <button type="button" className="chip" onClick={() => likeReview(review.id)}>
                پسندیدن · {faNumber.format(review.likes)}
              </button>{" "}
              <button
                type="button"
                className="chip"
                onClick={() => {
                  if (window.confirm("دیدگاه شما حذف شود؟")) removeReview(review.id);
                }}
              >
                حذف دیدگاه من
              </button>
            </>
          ) : (
            <small>{faNumber.format(review.likes)} پسند</small>
          )}
        </article>
      ))}
      {signedIn ? (
        <form className="fields" onSubmit={submitReview}>
          <label>نام نمایشی<input required name="name" maxLength={80} /></label>
          <label>
            امتیاز
            <select name="stars" defaultValue="5">
              {[5, 4, 3, 2, 1].map((number) => (
                <option value={number} key={number}>{faNumber.format(number)} از ۵</option>
              ))}
            </select>
          </label>
          <label>دیدگاه شما<textarea required maxLength={1500} name="body" /></label>
          <button className="primary" type="submit">انتشار دیدگاه</button>
        </form>
      ) : (
        <button type="button" className="primary" onClick={signIn}>ورود به حساب نمایشی</button>
      )}
    </section>
  );
}

export function ProductDetail({ id }: { id: string }) {
  const product = productById(id);
  const { addToCart, saved, toggleSaved } = useStore();
  const [size, setSize] = useState(product?.variants?.[0] ?? "");

  if (!product) {
    return (
      <div className="empty">
        <h1>محصول پیدا نشد</h1>
        <a className="primary" href="#shop">همهٔ محصولات</a>
      </div>
    );
  }

  const related = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  return (
    <>
      <div className="breadcrumb">
        <a href="#home">خانه</a> / <a href={`#shop/${product.category}`}>{categories[product.category].name}</a> / {product.title}
      </div>
      <article className="detail">
        <div className="detail-visual">
          <img src={productImage(product.id)} alt={product.title} fetchPriority="high" />
        </div>
        <div className="detail-copy">
          <span className="category-label">{categories[product.category].name} · <bdi>{product.brand}</bdi></span>
          <h1 className="page-title">{product.title}</h1>
          <p>{product.desc}</p>
          <ServiceHighlights compact />
          <section className="specs">
            <h2>مشخصات فنی</h2>
            <dl>
              {product.spec.map(([key, value]) => (
                <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </section>
          {product.variants && (
            <fieldset className="size-picker">
              <legend>انتخاب سایز</legend>
              {product.variants.map((variant) => (
                <label key={variant}>
                  <input
                    type="radio"
                    name="size"
                    value={variant}
                    checked={size === variant}
                    onChange={() => setSize(variant)}
                  />
                  <span>{variant}</span>
                </label>
              ))}
            </fieldset>
          )}
          <div className="detail-purchase">
            <div className="detail-price">
              <span className="detail-price-label">قیمت برای شما</span>
              {product.old && <del className="old-price">{faNumber.format(product.old)} تومان</del>}
              <Money amount={product.price} />
            </div>
            <div className="detail-actions">
              <button type="button" className="primary" onClick={() => addToCart(product.id, size || undefined)}>
                <Icon name="bag" /> افزودن به سبد خرید
              </button>
              <button
                type="button"
                className="ghost"
                aria-pressed={saved.has(product.id)}
                onClick={() => toggleSaved(product.id)}
              >
                <Icon name="heart" /> علاقه‌مندی
              </button>
            </div>
          </div>
          <div className="detail-partners"><PartnerStrip /></div>
        </div>
      </article>
      <Reviews product={product} />
      <section className="section">
        <div className="section-head">
          <h2>محصولات دیگر</h2>
          <a className="text-link" href="#shop">همهٔ محصولات</a>
        </div>
        <ProductGrid items={related} />
      </section>
    </>
  );
}
