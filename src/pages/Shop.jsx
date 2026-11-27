import ProductCard from "../components/ProductCard";
import { categories } from "../lib/utils";
export default function Shop({ site, products, category, setCategory }) {
  const tabs = ["All", ...categories(products)];
  const list = category === "All" ? products : products.filter((p) => p.category === category);
  return (
    <section><div className="w">
      <div className="head"><div>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", maxWidth: "none" }}>{site.shop.title}</h1>
        <p>{site.shop.text}</p>
      </div></div>
      <div className="tabs">{tabs.map((t) => <button key={t} className={t === category ? "on" : ""} onClick={() => setCategory(t)}>{t}</button>)}</div>
      <div className="grid">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </div></section>
  );
}
