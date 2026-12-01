import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { productById, type PartnerId } from "@/data/catalog";
import { cartKey, nextCartQuantity, type Cart } from "@/lib/commerce";

export type Contact = {
  name: string;
  phone: string;
  city: string;
  postal: string;
  address: string;
};

export type OrderLine = {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  size?: string;
};

export type Order = {
  id: string;
  date: string;
  status: string;
  total: number;
  lines: OrderLine[];
  contact: Contact;
};

export type Review = {
  id: string;
  productId: string;
  name: string;
  stars: number;
  body: string;
  date: string;
  likes: number;
};

export type DrawerPanel = "cart" | "saved" | PartnerId;
export type SortBy = "featured" | "low" | "high";

const emptyContact: Contact = { name: "", phone: "", city: "", postal: "", address: "" };

type StoreContextValue = {
  ready: boolean;
  cart: Cart;
  saved: Set<string>;
  productLikes: Set<string>;
  reviews: Review[];
  orders: Order[];
  profile: Contact;
  signedIn: boolean;
  sortBy: SortBy;
  panel: DrawerPanel | null;
  previousPanel: DrawerPanel | null;
  toast: string;
  setSortBy: (sort: SortBy) => void;
  addToCart: (productId: string, size?: string) => void;
  changeCart: (key: string, delta: number) => void;
  toggleSaved: (productId: string) => void;
  toggleProductLike: (productId: string) => void;
  addReview: (productId: string, name: string, stars: number, body: string) => void;
  removeReview: (reviewId: string) => void;
  likeReview: (reviewId: string) => void;
  saveProfile: (profile: Contact) => void;
  placeOrder: (contact: Contact) => Order | null;
  signIn: () => void;
  signOut: () => void;
  openPanel: (panel: DrawerPanel) => void;
  openPreviousPanel: () => void;
  closePanel: () => void;
  showToast: (message: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The demo remains usable when storage is unavailable.
  }
}

function validCart(entries: [string, number][]) {
  return Object.fromEntries(
    entries.filter(([key, quantity]) => {
      const [id, size] = key.split(":");
      const product = productById(id);
      return (
        product &&
        (!product.variants || (size !== undefined && product.variants.includes(size))) &&
        Number.isInteger(quantity) &&
        quantity > 0 &&
        quantity <= 99
      );
    }),
  );
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<Cart>({});
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [productLikes, setProductLikes] = useState<Set<string>>(new Set());
  const [reviews, setReviews] = useState<Review[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [profile, setProfile] = useState<Contact>(emptyContact);
  const [signedIn, setSignedIn] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("featured");
  const [panel, setPanel] = useState<DrawerPanel | null>(null);
  const [previousPanel, setPreviousPanel] = useState<DrawerPanel | null>(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setCart(validCart(readStorage<[string, number][]>("kalino-cart", [])));
    setSaved(new Set(readStorage<string[]>("kalino-saved", []).filter((id) => productById(id))));
    setProductLikes(new Set(readStorage<string[]>("kalino-demo-product-likes", [])));
    setReviews(readStorage<Review[]>("kalino-demo-reviews", []));
    setOrders(readStorage<Order[]>("kalino-demo-orders", []));
    setProfile(readStorage<Contact>("kalino-demo-profile", emptyContact));
    setSignedIn(readStorage<boolean>("kalino-demo-session", false));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) writeStorage("kalino-cart", Object.entries(cart));
  }, [cart, ready]);
  useEffect(() => {
    if (ready) writeStorage("kalino-saved", [...saved]);
  }, [saved, ready]);
  useEffect(() => {
    if (ready) writeStorage("kalino-demo-product-likes", [...productLikes]);
  }, [productLikes, ready]);
  useEffect(() => {
    if (ready) writeStorage("kalino-demo-reviews", reviews);
  }, [reviews, ready]);
  useEffect(() => {
    if (ready) writeStorage("kalino-demo-orders", orders);
  }, [orders, ready]);
  useEffect(() => {
    if (ready) writeStorage("kalino-demo-profile", profile);
  }, [profile, ready]);
  useEffect(() => {
    if (ready) writeStorage("kalino-demo-session", signedIn);
  }, [signedIn, ready]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const changeCart = useCallback((key: string, delta: number) => {
    setCart((current) => {
      const next = { ...current };
      const quantity = nextCartQuantity(current[key] ?? 0, delta);
      if (quantity > 0) next[key] = quantity;
      else delete next[key];
      return next;
    });
  }, []);

  const addToCart = useCallback(
    (productId: string, size?: string) => {
      const key = cartKey(productId, size);
      if ((cart[key] ?? 0) >= 99) {
        showToast("حداکثر تعداد این محصول در سبد است.");
        return;
      }
      changeCart(key, 1);
      showToast("به سبد خرید اضافه شد.");
    },
    [cart, changeCart, showToast],
  );

  const toggleSaved = useCallback(
    (productId: string) => {
      const removing = saved.has(productId);
      setSaved((current) => {
        const next = new Set(current);
        if (next.has(productId)) next.delete(productId);
        else next.add(productId);
        return next;
      });
      showToast(removing ? "از علاقه‌مندی‌ها حذف شد." : "به علاقه‌مندی‌ها اضافه شد.");
    },
    [saved, showToast],
  );

  const toggleProductLike = useCallback((productId: string) => {
    setProductLikes((current) => {
      const next = new Set(current);
      if (next.has(productId)) next.delete(productId);
      else next.add(productId);
      return next;
    });
  }, []);

  const addReview = useCallback((productId: string, name: string, stars: number, body: string) => {
    setReviews((current) => [
      {
        id: crypto.randomUUID(),
        productId,
        name,
        stars,
        body,
        date: new Date().toISOString(),
        likes: 0,
      },
      ...current,
    ]);
  }, []);

  const removeReview = useCallback((reviewId: string) => {
    setReviews((current) => current.filter((review) => review.id !== reviewId));
  }, []);

  const likeReview = useCallback((reviewId: string) => {
    setReviews((current) =>
      current.map((review) => (review.id === reviewId ? { ...review, likes: review.likes + 1 } : review)),
    );
  }, []);

  const saveProfile = useCallback(
    (nextProfile: Contact) => {
      setProfile(nextProfile);
      showToast("اطلاعات شما ذخیره شد.");
    },
    [showToast],
  );

  const placeOrder = useCallback(
    (contact: Contact) => {
      const lines = Object.entries(cart).flatMap<OrderLine>(([key, quantity]) => {
        const [id, size] = key.split(":");
        const product = productById(id);
        if (!product) return [];
        return [
          {
            productId: product.id,
            title: product.title,
            price: product.price,
            quantity,
            ...(size ? { size } : {}),
          },
        ];
      });
      if (!lines.length) return null;
      const order: Order = {
        id: `KL-${Date.now().toString().slice(-8)}`,
        date: new Date().toISOString(),
        status: "در حال پردازش",
        total: lines.reduce((sum, line) => sum + line.price * line.quantity, 0),
        lines,
        contact,
      };
      setOrders((current) => [order, ...current]);
      setCart({});
      return order;
    },
    [cart],
  );

  const openPanel = useCallback((nextPanel: DrawerPanel) => {
    setPanel((current) => {
      setPreviousPanel(current && current !== nextPanel ? current : null);
      return nextPanel;
    });
  }, []);

  const openPreviousPanel = useCallback(() => {
    setPanel(previousPanel);
    setPreviousPanel(null);
  }, [previousPanel]);

  const closePanel = useCallback(() => {
    setPanel(null);
    setPreviousPanel(null);
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      ready,
      cart,
      saved,
      productLikes,
      reviews,
      orders,
      profile,
      signedIn,
      sortBy,
      panel,
      previousPanel,
      toast,
      setSortBy,
      addToCart,
      changeCart,
      toggleSaved,
      toggleProductLike,
      addReview,
      removeReview,
      likeReview,
      saveProfile,
      placeOrder,
      signIn: () => setSignedIn(true),
      signOut: () => setSignedIn(false),
      openPanel,
      openPreviousPanel,
      closePanel,
      showToast,
    }),
    [
      ready,
      cart,
      saved,
      productLikes,
      reviews,
      orders,
      profile,
      signedIn,
      sortBy,
      panel,
      previousPanel,
      toast,
      addToCart,
      changeCart,
      toggleSaved,
      toggleProductLike,
      addReview,
      removeReview,
      likeReview,
      saveProfile,
      placeOrder,
      openPanel,
      openPreviousPanel,
      closePanel,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
