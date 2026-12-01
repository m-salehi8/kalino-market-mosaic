import { useEffect, useRef } from "react";

import { faNumber, partners, productById, productImage } from "@/data/catalog";

import { Icon, type IconName } from "./Icon";
import { Money } from "./Money";
import { PartnerTile } from "./PartnerStrip";
import { useStore } from "./StoreContext";

function DrawerHeader({ title }: { title: string }) {
  const { closePanel } = useStore();
  return (
    <div className="drawer-head">
      <h2 id="drawer-heading">{title}</h2>
      <button type="button" className="square" aria-label="بستن" onClick={closePanel} autoFocus>
        <Icon name="close" />
      </button>
    </div>
  );
}

function DrawerBody() {
  const { panel, previousPanel, openPreviousPanel, cart, saved, changeCart, toggleSaved } = useStore();
  if (!panel) return null;

  if (panel === "digi" || panel === "snapp") {
    const partner = partners[panel];
    return (
      <>
        <DrawerHeader title={partner.title} />
        <div className={`partner-explainer ${panel}`}>
          <span className="partner-icon"><Icon name={partner.icon as IconName} /></span>
          <div><strong>{partner.label}</strong><p>{partner.message}</p></div>
        </div>
        {previousPanel && (
          <button type="button" className="ghost" onClick={openPreviousPanel}>بازگشت به سبد خرید</button>
        )}
      </>
    );
  }

  const isCart = panel === "cart";
  const entries = isCart ? Object.entries(cart) : [...saved].map((id) => [id, 1] as [string, number]);
  let total = 0;

  return (
    <>
      <DrawerHeader title={isCart ? "سبد خرید" : "علاقه‌مندی‌ها"} />
      {entries.length === 0 && (
        <div className="empty">
          <h3>{isCart ? "سبد خرید خالی است" : "محصولی ذخیره نشده است"}</h3>
          <p>محصولات فروشگاه را مرور کنید.</p>
          <a className="primary" href="#shop">مشاهدهٔ محصولات</a>
        </div>
      )}
      {entries.map(([key, count]) => {
        const [id, size] = key.split(":");
        const product = productById(id);
        if (!product) return null;
        total += product.price * count;
        return (
          <div className="drawer-row" key={key}>
            <a href={`#product/${product.id}`} aria-label={product.title}>
              <img src={productImage(product.id)} alt="" />
            </a>
            <div>
              <a href={`#product/${product.id}`}><strong>{product.title}</strong></a>
              {size && <> <bdi>({size})</bdi></>}
              <Money amount={product.price * count} />
              {isCart && (
                <div className="stepper">
                  <button
                    type="button"
                    className="square"
                    aria-label={`افزایش تعداد ${product.title}`}
                    disabled={count === 99}
                    onClick={() => changeCart(key, 1)}
                  ><Icon name="plus" /></button>
                  <span>{faNumber.format(count)}</span>
                  <button
                    type="button"
                    className="square"
                    aria-label={`کاهش تعداد ${product.title}`}
                    onClick={() => changeCart(key, -1)}
                  ><Icon name="minus" /></button>
                </div>
              )}
            </div>
            {isCart ? (
              <button
                type="button"
                className="square"
                aria-label={`حذف ${product.title}`}
                onClick={() => changeCart(key, -99)}
              ><Icon name="close" /></button>
            ) : (
              <button
                type="button"
                className="square"
                aria-label={`حذف ${product.title} از علاقه‌مندی‌ها`}
                onClick={() => toggleSaved(product.id)}
              ><Icon name="close" /></button>
            )}
          </div>
        );
      })}
      {isCart && entries.length > 0 && (
        <>
          <div className="drawer-summary"><strong>جمع سبد</strong><Money amount={total} /></div>
          <div className="drawer-payment"><PartnerTile id="snapp" /><span className="demo-label">نمایشی</span></div>
          <a className="primary" href="#checkout">ادامهٔ خرید</a>
        </>
      )}
    </>
  );
}

export function StoreDrawer() {
  const { panel, closePanel } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (panel && !dialog.open) dialog.showModal();
    if (!panel && dialog.open) dialog.close();
  }, [panel]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="drawer-heading"
      onCancel={(event) => {
        event.preventDefault();
        closePanel();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closePanel();
        if ((event.target as HTMLElement).closest("a")) closePanel();
      }}
    >
      <div id="drawer-content"><DrawerBody /></div>
    </dialog>
  );
}
