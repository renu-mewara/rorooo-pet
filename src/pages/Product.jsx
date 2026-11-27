import Gallery from "../components/Gallery";
import Price from "../components/Price";
import ProductCard from "../components/ProductCard";
import { waLink } from "../lib/utils";
export default function Product({ site, products, id }) {
  const p = products.find((x) => String(x.id) === id) || products[0];
  const related = products.filter((x) => x.id !== p.id).slice(0, 3);
  return (
    <div className="w">
      <p className="meta" style={{ paddingTop: 22 }}><a href="#shop">Shop</a> / <span>{p.category}</span></p>
      <section style={{ paddingTop: 22 }}>
        <div className="two">
          <Gallery key={p.id} images={p.images?.length ? p.images : [p.image]} primary={p.image} remote={p.remote} alt={p.name} />
          <div>
            <div className="meta">{p.size}</div>
            <h1 style={{ fontSize: "clamp(2rem,4vw,3rem)", maxWidth: "none", margin: "6px 0 10px" }}>{p.name}</h1>
            <div className="price"><Price product={p} /></div>
            <p style={{ color: "var(--mute)" }}>{p.desc}</p>
            <dl>
              <div><dt>Category</dt><dd>{p.category}</dd></div>
              {p.size && <div><dt>Pack size</dt><dd>{p.size}</dd></div>}
              <div><dt>Delivery</dt><dd>{site.product.delivery}</dd></div>
            </dl>
            <a className="btn alt" target="_blank" rel="noopener noreferrer"
              href={waLink(site.whatsapp, `${site.product.orderMessage} ${p.name}${p.size ? ` (${p.size})` : ""}`)}>{site.product.orderButton}</a>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="head"><h2>You may also like</h2></div>
        <div className="grid">{related.map((x) => <ProductCard key={x.id} product={x} />)}</div>
      </section>
    </div>
  );
}
