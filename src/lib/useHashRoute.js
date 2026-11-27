import { useEffect, useState } from "react";
function read() {
  const h = (window.location.hash || "#home").slice(1);
  if (h.startsWith("product-")) return { page: "product", id: h.slice(8) };
  return { page: ["home", "shop", "contact"].includes(h) ? h : "home", id: null };
}
export default function useHashRoute() {
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}
