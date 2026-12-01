import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { AccountPage } from "@/components/store/AccountPage";
import { Footer, Header, MobileDock } from "@/components/store/Header";
import { Home } from "@/components/store/Home";
import { ProductDetail } from "@/components/store/ProductDetail";
import { Shop } from "@/components/store/Shop";
import { StoreProvider, useStore } from "@/components/store/StoreContext";
import { StoreDrawer } from "@/components/store/StoreDrawer";
import { ASSET_BASE, productById } from "@/data/catalog";

type RouteState = { page: string; category: string; query: string };
const accountRoutes = ["profile", "checkout", "confirm", "receipt"];

function readRoute(): RouteState {
  const [path = "", params = ""] = window.location.hash.slice(1).split("?");
  const parts = path.split("/");
  return {
    page: parts[0] || "home",
    category: parts[1] ?? "",
    query: new URLSearchParams(params).get("q") ?? "",
  };
}

function Storefront() {
  const [route, setRoute] = useState<RouteState>({ page: "home", category: "", query: "" });
  const { closePanel, toast } = useStore();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateRoute = () => {
      if (window.location.hash === "#content") return;
      setRoute(readRoute());
      closePanel();
      window.scrollTo(0, 0);
      mainRef.current?.focus({ preventScroll: true });
    };
    updateRoute();
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, [closePanel]);

  useEffect(() => {
    const product = route.page === "product" ? productById(route.category) : undefined;
    document.title = product ? `${product.title} | کالینو` : "کالینو | خرید آنلاین";
    document.body.classList.toggle("product-page", Boolean(product));
    return () => document.body.classList.remove("product-page");
  }, [route]);

  return (
    <>
      <Header page={route.page} category={route.category} query={route.query} />
      <main id="content" className="shell" tabIndex={-1} ref={mainRef}>
        {route.page === "product" ? (
          <ProductDetail id={route.category} />
        ) : route.page === "shop" ? (
          <Shop category={route.category} query={route.query} />
        ) : accountRoutes.includes(route.page) ? (
          <AccountPage page={route.page} section={route.category} />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
      <MobileDock page={route.page} />
      <StoreDrawer />
      <div id="toast" className={toast ? "visible" : ""} role="status" aria-live="polite">{toast}</div>
    </>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "کالینو | خرید آنلاین" },
      { name: "description", content: "فروشگاه کالینو؛ اکسسوری موبایل، پاوربانک، ابزار برقی و پوشاک" },
      { property: "og:title", content: "کالینو | خرید آنلاین" },
      { property: "og:description", content: "خرید آنلاین اکسسوری موبایل، پاوربانک، ابزار برقی و پوشاک از کالینو" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${ASSET_BASE}/hero.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${ASSET_BASE}/hero.webp` },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <StoreProvider>
      <Storefront />
    </StoreProvider>
  );
}
