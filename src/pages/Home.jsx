import Carousel from "../components/Carousel";
import ProductCard from "../components/ProductCard";
import { categories, waLink } from "../lib/utils";
export default function Home({ site, products, onCategory }) {
  const { hero, home } = site;
  return (
    <div>
      <div className="w">
        <div className="hero">
          <div>
            <h1>{site.tagline}</h1>
            <p>{hero.text}</p>
            <a className="btn" href="#shop" onClick={() => onCategory("All")}>{hero.primaryButton}</a>{" "}
            <a className="btn line" href="#contact">{hero.secondaryButton}</a>
            <div className="chips">{hero.chips.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
          <Carousel images={hero.images?.length ? hero.images : [hero.image]} placeholder="Add hero photo in assets/hero"
            ratio="4/5" auto={site.gallery?.autoplay !== false} interval={site.gallery?.intervalMs || 3500} />
        </div>
        <div className="cats">
          {categories(products).slice(0, 4).map((c) => <a key={c} className="cat" href="#shop" onClick={() => onCategory(c)}>{c}</a>)}
        </div>
      </div>
      <section><div className="w">
        <div className="head">
          <div><h2>{home.popularTitle}</h2><p>{home.popularText}</p></div>
          <a className="btn line" href="#shop" onClick={() => onCategory("All")}>View all</a>
        </div>
        <div className="grid">
          {products.slice(0, home.popularCount).map((p) => <ProductCard key={p.id} product={p} button={site.product?.detailsButton || "View details"} />)}
        </div>
      </div></section>
      <section className="band"><div className="w">
        <div><h2>{home.band.title}</h2><p>{home.band.text}</p></div>
        <a className="btn" href={waLink(site.whatsapp, home.band.message)} target="_blank" rel="noopener noreferrer">{home.band.button}</a>
      </div></section>
    </div>
  );
}
