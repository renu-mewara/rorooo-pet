import { waLink } from "../lib/utils";
export default function Contact({ site }) {
  const c = site.contact;
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    window.open(waLink(site.whatsapp, `Hi, I am ${f.get("n")} (${f.get("c")}). Pet: ${f.get("p")}. ${f.get("m")}`), "_blank", "noopener");
  };
  return (
    <section><div className="w">
      <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.4rem)", maxWidth: "none" }}>{c.title}</h1>
      <p style={{ color: "var(--mute)" }}>{c.text}</p>
      <div className="two" style={{ marginTop: 36 }}>
        <div>
          <div className="wa">
            <h3>{c.whatsappTitle}</h3><p>{c.whatsappText}</p>
            <a className="btn alt" href={waLink(site.whatsapp, c.whatsappMessage)} target="_blank" rel="noopener noreferrer">{c.whatsappButton}</a>
          </div>
          <dl>
            <div><dt>WhatsApp</dt><dd>{site.phoneDisplay}</dd></div>
            {site.address && <div><dt>Address</dt><dd>{site.address}</dd></div>}
            {site.hours && <div><dt>Hours</dt><dd>{site.hours}</dd></div>}
            {site.email && <div><dt>Email</dt><dd>{site.email}</dd></div>}
          </dl>
        </div>
        <div>
          <h2 style={{ marginBottom: 18 }}>{c.formTitle}</h2>
          <form onSubmit={submit}>
            <label>Your name<input name="n" required /></label>
            <label>Phone number<input name="c" required /></label>
            <label>Pet<select name="p"><option>Dog</option><option>Cat</option><option>Other</option></select></label>
            <label>Message<textarea name="m" rows="4" /></label>
            <button className="btn" type="submit">{c.formButton}</button>
          </form>
        </div>
      </div>
      <div style={{ marginTop: 50 }}>
        <h2 style={{ marginBottom: 10 }}>Questions</h2>
        {c.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div>
    </div></section>
  );
}
