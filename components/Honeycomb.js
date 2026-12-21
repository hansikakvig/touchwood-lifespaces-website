import Link from "next/link";

// A honeycomb of logo-style hexagons. Every second row is offset by half a cell so
// the hexagons interlock. Each item is one of:
//   { img, alt, label }                       a photo that fills the hexagon
//   { title, text, top, tone, href }          an info card (tone: sand | forest | olive | white)
//   { value, label, tone }                    a number, like a stat
//   { logo, alt, href }                       a project logo on a light hexagon
export default function Honeycomb({ items, cols = 4, gap = 1.4, className = "", rows: forceRows }) {
  const single = items.length <= cols;
  const w = single ? (100 - gap * (cols - 1)) / cols : (100 - gap * (cols - 0.5)) / (cols + 0.5);
  const rows = [];
  for (let i = 0; i < items.length; i += cols) rows.push(items.slice(i, i + cols));
  let n = 0;
  return (
    <div
      className={`hcomb ${single ? "hcomb-single" : ""} ${className}`}
      style={{ "--w": `${w}%`, "--g": `${gap}%` }}
    >
      {(forceRows || rows).map((row, r) => (
        <div className="hc-row" key={r}>
          {row.map((it) => <Cell key={n} it={it} i={n++} />)}
        </div>
      ))}
    </div>
  );
}

function Cell({ it, i }) {
  const delay = { "--rd": `${(i % 4) * 90}ms` };
  // e2 / e3: cells that sit lower in the 2- and 3-column phone and tablet layouts
  const pos = `${i % 2 === 1 ? " e2" : ""}${i % 3 === 1 ? " e3" : ""}`;
  if (it.logo) {
    const body = <img src={it.logo} alt={it.alt || ""} loading="lazy" />;
    return it.href ? (
      <Link href={it.href} className={`hex hc-cell hc-logo-cell${pos}`} data-reveal="zoom" style={delay} aria-label={it.alt}>{body}</Link>
    ) : (
      <div className={`hex hc-cell hc-logo-cell${pos}`} data-reveal="zoom" style={delay}>{body}</div>
    );
  }
  if (it.img) {
    const body = (
      <>
        <img src={it.img} alt={it.alt || it.label || ""} loading="lazy" />
        {it.label && <figcaption>{it.top && <small>{it.top}</small>}{it.label}</figcaption>}
      </>
    );
    return it.href ? (
      <Link href={it.href} className={`hex hc-cell hc-img hc-shade${pos}`} data-reveal="zoom" style={delay}>{body}</Link>
    ) : (
      <figure className={`hex hc-cell hc-img ${it.label ? "hc-shade" : ""}${pos}`} data-reveal="zoom" style={delay}>{body}</figure>
    );
  }
  const tone = `hc-${it.tone || "sand"}`;
  const inner =
    it.value !== undefined ? (
      <div><strong className="hc-value">{it.value}</strong><span className="hc-label">{it.label}</span></div>
    ) : (
      <div>
        {it.top && <span className="hc-top">{it.top}</span>}
        {it.title && <h3>{it.title}</h3>}
        {it.text && <p>{it.text}</p>}
        {it.list && <ul>{it.list.map((l) => <li key={l}>{l}</li>)}</ul>}
      </div>
    );
  const cls = `hex hc-cell hc-info ${tone}${pos}`;
  return it.href ? (
    <Link href={it.href} className={cls} data-reveal="zoom" style={delay}>{inner}</Link>
  ) : (
    <div className={cls} data-reveal="zoom" style={delay}>{inner}</div>
  );
}
