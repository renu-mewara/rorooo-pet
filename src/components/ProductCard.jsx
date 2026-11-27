import { useState } from "react";
import Price from "./Price";
function CardImage({ product }) {
  const [src, setSrc] = useState(product.image);
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const onError = () => (src === product.image && product.remote ? setSrc(product.remote) : setFailed(true));
  return <img src={src} alt={product.name} onError={onError} />;
}
export default function ProductCard({ product, button }) {
  const tag = product.mrp && product.price ? `Save ${Math.round((1 - product.price / product.mrp) * 100)}%` : product.tag;
  return (
    <a className="card" href={`#product-${product.id}`}>
      <div className="ph">{tag && <span className="tag">{tag}</span>}<CardImage product={product} /></div>
      <h3>{product.name}</h3>
      <div className="meta">{product.category}{product.size ? ` · ${product.size}` : ""}</div>
      <div className="price"><Price product={product} /></div>
      {button && <span className="btn line sm">{button}</span>}
    </a>
  );
}
