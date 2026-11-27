import { useEffect, useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Contact from "./pages/Contact";
import useHashRoute from "./lib/useHashRoute";

export default function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [category, setCategory] = useState("All");
  const route = useHashRoute();

  useEffect(() => { fetch("data/data.json").then((r) => r.json()).then(setData).catch(() => setError(true)); }, []);

  useEffect(() => { // theme colours come from data.json
    const t = data?.site.theme; if (!t) return;
    const s = document.documentElement.style;
    t.bg && s.setProperty("--bg", t.bg); t.ink && s.setProperty("--ink", t.ink);
    t.button && s.setProperty("--btn", t.button); t.accent && s.setProperty("--acc", t.accent);
  }, [data]);

  useEffect(() => {
    if (!data) return;
    const p = route.page === "product" && data.products.find((x) => String(x.id) === route.id);
    document.title = p ? `${p.name} – ${data.site.name}` : `${data.site.name} – Pet care and supplies`;
    window.scrollTo(0, 0);
  }, [data, route.page, route.id]);

  if (error) return <div className="w" style={{ padding: "60px 22px" }}><h2>Could not load data</h2><p>Check that public/data/data.json exists and is valid JSON.</p></div>;
  if (!data) return null;
  const { site, products } = data;
  return (
    <>
      <div className="top">{site.announcement}</div>
      <Header site={site} page={route.page} />
      <main>
        {route.page === "home" && <Home site={site} products={products} onCategory={setCategory} />}
        {route.page === "shop" && <Shop site={site} products={products} category={category} setCategory={setCategory} />}
        {route.page === "product" && <Product site={site} products={products} id={route.id} />}
        {route.page === "contact" && <Contact site={site} />}
      </main>
      <footer><div className="w">© {new Date().getFullYear()} {site.name}. {site.tagline}</div></footer>
    </>
  );
}
