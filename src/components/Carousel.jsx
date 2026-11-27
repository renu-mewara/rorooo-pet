import { useEffect, useRef, useState } from "react";
import { assetPath } from "../lib/utils";
function Slide({ src, alt }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="gal-slide" />;
  return <div className="gal-slide"><img src={src} alt={alt} onError={() => setFailed(true)} /></div>;
}
// Swipe / auto-playing slider (used for the home page hero)
export default function Carousel({ images, alt = "", placeholder = "Photo", ratio, auto = true, interval = 3500 }) {
  const list = images.map(assetPath);
  const n = list.length;
  const track = useRef(null);
  const cur = useRef(0);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i) => { const t = track.current; if (t) t.scrollTo({ left: i * t.clientWidth, behavior: "smooth" }); };
  const onScroll = (e) => { const t = e.currentTarget; const i = Math.round(t.scrollLeft / t.clientWidth); cur.current = i; setIdx(i); };
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!auto || n < 2 || paused || reduce) return;
    const id = setInterval(() => go((cur.current + 1) % n), Math.max(1500, interval));
    return () => clearInterval(id);
  }, [auto, n, paused, interval]);
  return (
    <div className="ph gal" style={ratio ? { "--r": ratio } : undefined}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)} onTouchEnd={() => setTimeout(() => setPaused(false), 4000)}>
      <span>{placeholder}</span>
      <div className="gal-track" ref={track} onScroll={onScroll}>
        {list.map((s) => <Slide key={s} src={s} alt={alt} />)}
      </div>
      {n > 1 && (
        <>
          <button className="gal-btn prev" aria-label="Previous photo" onClick={() => go((idx - 1 + n) % n)}>‹</button>
          <button className="gal-btn next" aria-label="Next photo" onClick={() => go((idx + 1) % n)}>›</button>
          <div className="gal-dots">
            {list.map((s, i) => <button key={s} className={i === idx ? "on" : ""} aria-label={`Photo ${i + 1}`} onClick={() => go(i)} />)}
          </div>
        </>
      )}
    </div>
  );
}
