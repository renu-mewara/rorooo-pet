export const inr = (n) => "₹" + n.toLocaleString("en-IN");
export const waLink = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
export const categories = (products) => [...new Set(products.map((p) => p.category))];
// "photo.jpg" -> "assets/products/photo.jpg"; full paths and URLs are kept
export const assetPath = (f) => (/^(https?:|assets\/|\/)/.test(f) ? f : "assets/products/" + f);
