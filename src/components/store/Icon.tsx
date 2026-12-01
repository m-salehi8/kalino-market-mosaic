import {
  ChevronDown,
  CreditCard,
  Headphones,
  Heart,
  Home,
  LayoutGrid,
  MapPin,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Truck,
  User,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons = {
  bag: ShoppingBag,
  card: CreditCard,
  close: X,
  down: ChevronDown,
  grid: LayoutGrid,
  heart: Heart,
  home: Home,
  minus: Minus,
  plus: Plus,
  search: Search,
  spark: Sparkles,
  star: Star,
  store: Store,
  user: User,
  pin: MapPin,
  bolt: Zap,
  truck: Truck,
  shield: ShieldCheck,
  support: Headphones,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return (
    <span data-icon={name} className={className}>
      <Component strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}
