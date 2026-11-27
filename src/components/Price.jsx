import { inr } from "../lib/utils";
export default function Price({ product }) {
  if (!product.price) return "Price on request";
  return <>{inr(product.price)}{product.mrp ? <s>{inr(product.mrp)}</s> : null}</>;
}
