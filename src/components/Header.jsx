import { useState } from "react";
export default function Header({ site, page }) {
  const [logoOk, setLogoOk] = useState(true);
  const link = (id, label) => (
    <a href={`#${id}`} className={page === id || (page === "product" && id === "shop") ? "on" : ""}>{label}</a>
  );
  return (
    <header>
      <div className="w nav">
        <a className="logo" href="#home">
          {site.logo && logoOk && <img src={site.logo} alt="" onError={() => setLogoOk(false)} />}
          {site.name}
        </a>
        <nav>{link("home", "Home")}{link("shop", "Shop")}{link("contact", "Contact")}</nav>
      </div>
    </header>
  );
}
