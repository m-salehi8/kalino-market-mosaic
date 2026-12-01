import { partners, type PartnerId } from "@/data/catalog";

import { Icon, type IconName } from "./Icon";
import { useStore } from "./StoreContext";

export function PartnerTile({ id }: { id: PartnerId }) {
  const { openPanel } = useStore();
  const partner = partners[id];
  return (
    <button type="button" className={`partner-tile ${id}`} onClick={() => openPanel(id)}>
      <span className="partner-icon">
        <Icon name={partner.icon as IconName} />
      </span>
      <span className="partner-text">
        <strong>{partner.title}</strong>
        <small>{partner.note}</small>
      </span>
    </button>
  );
}

export function PartnerStrip() {
  return (
    <section className="partner-strip" aria-label="بازار و پرداخت">
      <div className="partner-grid">
        <PartnerTile id="digi" />
        <PartnerTile id="snapp" />
      </div>
      <span className="demo-label">نمایشی</span>
    </section>
  );
}
