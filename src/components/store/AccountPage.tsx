import { useState, type FormEvent } from "react";

import { faNumber, formatDate } from "@/data/catalog";
import { cartTotal } from "@/lib/commerce";

import { Icon } from "./Icon";
import { Money } from "./Money";
import { ProductGrid } from "./ProductCard";
import { useStore, type Contact, type Order } from "./StoreContext";
import { productById } from "@/data/catalog";

const titles: Record<string, string> = {
  profile: "حساب من",
  checkout: "اطلاعات تحویل",
  confirm: "بازبینی سفارش",
  receipt: "رسید سفارش",
};

function contactFromForm(form: HTMLFormElement): Contact {
  const data = new FormData(form);
  return {
    name: String(data.get("name") ?? ""),
    phone: String(data.get("phone") ?? ""),
    city: String(data.get("city") ?? ""),
    postal: String(data.get("postal") ?? ""),
    address: String(data.get("address") ?? ""),
  };
}

function ContactFields({ contact }: { contact: Contact }) {
  return (
    <>
      <fieldset className="field-block">
        <legend><Icon name="user" />مشخصات گیرنده</legend>
        <div className="field-pair">
          <label>نام گیرنده<input name="name" autoComplete="name" maxLength={80} required defaultValue={contact.name} /></label>
          <label>
            شماره همراه
            <input
              name="phone"
              autoComplete="tel"
              maxLength={11}
              required
              defaultValue={contact.phone}
              pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}"
              inputMode="numeric"
              dir="ltr"
            />
          </label>
        </div>
      </fieldset>
      <fieldset className="field-block">
        <legend><Icon name="pin" />نشانی تحویل</legend>
        <div className="field-pair">
          <label>شهر<input name="city" autoComplete="address-level2" maxLength={80} required defaultValue={contact.city} /></label>
          <label>
            کد پستی
            <input
              name="postal"
              autoComplete="postal-code"
              maxLength={10}
              required
              defaultValue={contact.postal}
              pattern="[0-9۰-۹٠-٩]{10}"
              inputMode="numeric"
              dir="ltr"
            />
          </label>
          <label>
            نشانی کامل
            <textarea name="address" autoComplete="street-address" required maxLength={400} rows={2} defaultValue={contact.address} />
          </label>
        </div>
      </fieldset>
    </>
  );
}

function PurchaseSteps({ page }: { page: string }) {
  const stages = ["checkout", "confirm", "receipt"];
  return (
    <ol className="purchase-steps" aria-label="مراحل خرید">
      {["اطلاعات تحویل", "بازبینی", "رسید"].map((label, index) => (
        <li key={label} aria-current={stages[index] === page ? "step" : undefined}>
          <b>{faNumber.format(index + 1)}</b>{label}
        </li>
      ))}
    </ol>
  );
}

function OrderLines({ order }: { order: Pick<Order, "lines"> }) {
  return (
    <div className="order-lines">
      {order.lines.map((line) => (
        <div key={`${line.productId}:${line.size ?? ""}`}>
          <span>{line.title}{line.size ? ` · ${line.size}` : ""} × {faNumber.format(line.quantity)}</span>
          <Money amount={line.price * line.quantity} />
        </div>
      ))}
    </div>
  );
}

function Receipt({ order }: { order: Order }) {
  return (
    <>
      <h2>سفارش نمایشی ثبت شد</h2>
      <p>کد پیگیری <bdi>{order.id}</bdi></p>
      <p>{formatDate(order.date)} · {order.status}</p>
      <OrderLines order={order} />
      <p>جمع سفارش <Money amount={order.total} /></p>
      <p>تحویل به {order.contact.name} · {order.contact.city}، {order.contact.address}</p>
      <a className="ghost" href="#profile/orders">سفارش‌های من</a>
    </>
  );
}

function Profile({ section }: { section: string }) {
  const { profile, saveProfile, orders, saved, signOut } = useStore();
  const current = ["orders", "info", "saved"].includes(section) ? section : "orders";
  const tabs = [
    ["orders", "سفارش‌ها", "bag"],
    ["info", "اطلاعات و نشانی", "pin"],
    ["saved", "علاقه‌مندی‌ها", "heart"],
  ] as const;

  function submitProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveProfile(contactFromForm(event.currentTarget));
  }

  return (
    <div className="account-layout">
      <aside className="account-side">
        <div className="account-identity"><Icon name="user" /><strong>{profile.name || "حساب کاربری"}</strong></div>
        <nav className="account-tabs" aria-label="بخش‌های حساب">
          {tabs.map(([id, label, icon]) => (
            <a key={id} href={`#profile/${id}`} aria-current={current === id ? "page" : undefined}>
              <Icon name={icon} />{label}
            </a>
          ))}
        </nav>
        <a
          className="account-exit"
          href="#home"
          onClick={() => signOut()}
        >خروج از حساب</a>
      </aside>
      <section className="account-main">
        {current === "info" ? (
          <>
            <h2>اطلاعات و نشانی پیش‌فرض</h2>
            <form className="fields" onSubmit={submitProfile}>
              <ContactFields contact={profile} />
              <button className="primary" type="submit">ذخیرهٔ اطلاعات</button>
            </form>
          </>
        ) : current === "saved" ? (
          <>
            <h2>علاقه‌مندی‌ها</h2>
            {saved.size ? (
              <ProductGrid items={[...saved].map((id) => productById(id)).filter((product) => product !== undefined)} />
            ) : <p>هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.</p>}
          </>
        ) : (
          <>
            <h2>سفارش‌ها</h2>
            {orders.length ? orders.map((order) => (
              <a className="order-link" href={`#receipt/${order.id}`} key={order.id}>
                <strong>{formatDate(order.date)} · {order.status}</strong>
                <Money amount={order.total} />
                <span>مشاهدهٔ رسید</span>
              </a>
            )) : (
              <div className="account-empty">
                <Icon name="bag" /><p>هنوز سفارشی ثبت نکرده‌اید.</p><a className="ghost" href="#shop">رفتن به فروشگاه</a>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export function AccountPage({ page, section }: { page: string; section: string }) {
  const { cart, profile, signedIn, signIn, orders, placeOrder } = useStore();
  const [draft, setDraft] = useState<{ contact: Contact; signature: string } | null>(null);
  const signature = JSON.stringify(Object.entries(cart));

  function submitCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDraft({ contact: contactFromForm(event.currentTarget), signature });
    window.location.hash = "#confirm";
  }

  function submitOrder() {
    if (!draft || draft.signature !== signature) {
      window.location.hash = "#checkout";
      return;
    }
    const order = placeOrder(draft.contact);
    if (order) window.location.hash = `#receipt/${order.id}`;
  }

  return (
    <>
      <a className="text-link" href="#home">خانه</a>
      <h1 className="page-title">{titles[page] ?? "حساب من"}</h1>
      <div className="panel" id="account-view" aria-live="polite">
        {!signedIn ? (
          <>
            <p>برای مشاهدهٔ حساب، ثبت دیدگاه یا تکمیل سفارش وارد شوید.</p>
            <button type="button" className="primary" onClick={signIn}>ورود به حساب نمایشی</button>
          </>
        ) : page === "profile" ? (
          <Profile section={section} />
        ) : page === "receipt" ? (
          <>
            <PurchaseSteps page={page} />
            {orders.find((order) => order.id === section) ? (
              <Receipt order={orders.find((order) => order.id === section) as Order} />
            ) : <p>سفارش پیدا نشد.</p>}
          </>
        ) : Object.keys(cart).length === 0 ? (
          <><p>سبد خرید خالی است.</p><a className="primary" href="#shop">رفتن به فروشگاه</a></>
        ) : page === "confirm" && draft && draft.signature === signature ? (
          <>
            <PurchaseSteps page={page} />
            <h2>کالاها و مبلغ</h2>
            <OrderLines
              order={{
                lines: Object.entries(cart).flatMap(([key, quantity]) => {
                  const [id, size] = key.split(":");
                  const product = productById(id);
                  return product ? [{ productId: product.id, title: product.title, price: product.price, quantity, ...(size ? { size } : {}) }] : [];
                }),
              }}
            />
            <div className="drawer-summary"><strong>جمع کل</strong><Money amount={cartTotal(cart)} /></div>
            <h2>گیرنده</h2>
            <p>{[draft.contact.name, draft.contact.phone, draft.contact.city, draft.contact.address, draft.contact.postal].join(" · ")}</p>
            <a className="text-link" href="#checkout">ویرایش آدرس</a>
            <p className="drawer-message">سفارش آزمایشی است. وجهی دریافت و کالایی ارسال نمی‌شود.</p>
            <button type="button" className="primary" onClick={submitOrder}>ثبت سفارش نمایشی</button>
          </>
        ) : (
          <>
            <PurchaseSteps page="checkout" />
            <h2>گیرنده و نشانی</h2>
            <form className="fields" onSubmit={submitCheckout}>
              <ContactFields contact={draft?.contact ?? profile} />
              <button className="primary" type="submit">ادامه و بازبینی سفارش</button>
            </form>
          </>
        )}
      </div>
    </>
  );
}
