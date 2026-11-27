import { useEffect, useState } from "react";
import { assetPath } from "../lib/utils";
// Product gallery: big photo + thumbnails below, arrows and hover zoom.
// Extra photos come from product.images, or are auto-found as <main>-2.jpg ... <main>-6.jpg
export default function Gallery({ images, primary, remote, alt }) {
  const main = assetPath(primary);
  const base = main.replace(/\.\w+$/, "");
  const [extra, setExtra] = useState([]);
  const [i, setI] = useState(0);
  const [useRemote, setUseRemote] = useState(false);
  useEffect(() => {
    let live = true;
    const cand = images && images.length > 1 ? images.slice(1).map(assetPath) : [2, 3, 4, 5, 6].map((k) => `${base}-${k}.jpg`);
    Promise.all(cand.map((u) => new Promise((res) => { const im = new Image(); im.onload = () => res(u); im.onerror = () => res(null); im.src = u; })))
      .then((a) => live && setExtra(a.filter(Boolean)));
    return () => { live = false; };
  }, [base]);
  const all = [main, ...extra];
  const n = all.length;
  const pick = (k) => (k === 0 && useRemote && remote ? remote : all[k]);
  const zoom = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--zx", ((e.clientX - r.left) / r.width) * 100 + "%");
    e.currentTarget.style.setProperty("--zy", ((e.clientY - r.top) / r.height) * 100 + "%");
  };
  return (
    <div className="pg">
      {n > 1 && (
        <div className="pg-th">
          {all.map((a, k) => (
            <button key={a} className={k === i ? "on" : ""} aria-label={`Photo ${k + 1}`} onClick={() => setI(k)}><img src={pick(k)} alt="" /></button>
          ))}
        </div>
      )}
      <div className="ph pg-main" onMouseMove={zoom}>
        <img key={pick(i)} src={pick(i)} alt={alt} onError={() => i === 0 && remote && !useRemote && setUseRemote(true)} />
        {n > 1 && (
          <>
            <button className="gal-btn prev" aria-label="Previous photo" onClick={() => setI((i - 1 + n) % n)}>‹</button>
            <button className="gal-btn next" aria-label="Next photo" onClick={() => setI((i + 1) % n)}>›</button>
          </>
        )}
      </div>
    </div>
  );
}
