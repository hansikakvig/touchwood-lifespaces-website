import Link from "next/link";

// Calm text cards for longer content. The hexagon from the logo stays as a small
// marker, so the text has room to breathe instead of being squeezed into a cell.
export default function HexCards({ items, cols = 3, className = "" }) {
  return (
    <div className={`hxc-grid ${className}`} style={{ "--cols": cols }}>
      {items.map((it, i) => {
        const inner = (
          <>
            <span className="hxc-badge hex">{it.badge ?? String(i + 1).padStart(2, "0")}</span>
            <div>
              {it.top && <small className="hxc-top">{it.top}</small>}
              {it.title && <h3>{it.title}</h3>}
              {it.text && <p>{it.text}</p>}
              {it.list && <ul>{it.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </div>
          </>
        );
        const props = { className: "hxc", "data-reveal": true, style: { "--rd": `${(i % cols) * 80}ms` } };
        return it.href ? (
          <Link key={i} href={it.href} {...props}>{inner}</Link>
        ) : (
          <div key={i} {...props}>{inner}</div>
        );
      })}
    </div>
  );
}
