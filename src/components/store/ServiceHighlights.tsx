import { Icon, type IconName } from "./Icon";

const services: { icon: IconName; title: string; note: string }[] = [
  { icon: "truck", title: "ارسال سریع", note: "تحویل در سریع‌ترین زمان" },
  { icon: "shield", title: "ضمانت اصالت", note: "خرید مطمئن و آسان" },
  { icon: "support", title: "پشتیبانی", note: "همراه شما در هر مرحله" },
];

export function ServiceHighlights({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`service-highlights${compact ? " compact" : ""}`} aria-label="خدمات فروشگاه">
      {services.map((service) => (
        <div className="service-item" key={service.title}>
          <span className="service-icon"><Icon name={service.icon} /></span>
          <span className="service-copy">
            <strong>{service.title}</strong>
            <small>{service.note}</small>
          </span>
        </div>
      ))}
    </section>
  );
}
