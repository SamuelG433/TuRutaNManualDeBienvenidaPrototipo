import { useEffect, useState } from "react";
import { Check, ExternalLink, Image as ImageIcon } from "lucide-react";
import type { Bloque, Capitulo } from "../data/types";
import { Rich } from "./Rich";
import { BrandMark } from "./Brand";

const LS_CHECK = "rn-manual-checklist";

export function Placeholder({ alt, className = "" }: { alt: string; className?: string }) {
  return (
    <div className={`ph ${className}`} role="img" aria-label={`Imagen: ${alt}`}>
      <div className="ph-in">
        <ImageIcon size={22} strokeWidth={1.5} aria-hidden />
        <span>Imagen: {alt}</span>
      </div>
    </div>
  );
}

function Checklist({ items }: { items: string[] }) {
  const [done, setDone] = useState<boolean[]>(() => {
    try {
      const v = JSON.parse(localStorage.getItem(LS_CHECK) || "[]");
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(LS_CHECK, JSON.stringify(done));
    } catch {
      /* almacenamiento no disponible */
    }
  }, [done]);
  return (
    <ul className="steps">
      {items.map((it, i) => {
        const on = !!done[i];
        return (
          <li key={i}>
            <label className="step">
              <input
                type="checkbox"
                checked={on}
                onChange={() => setDone((d) => { const n = [...d]; n[i] = !on; return n; })}
              />
              <span className={`cb${on ? " on" : ""}`} aria-hidden>
                {on && <Check size={16} strokeWidth={3} />}
              </span>
              <span><Rich text={it} /></span>
            </label>
          </li>
        );
      })}
    </ul>
  );
}

const ext = "Se abre en una pestaña nueva";

export function Blocks({ bloques, capitulos, onGo }: { bloques: Bloque[]; capitulos: Capitulo[]; onGo: (page: number) => void }) {
  return (
    <>
      {bloques.map((b, i) => {
        switch (b.t) {
          case "p":
            return <p key={i} className="txt"><Rich text={b.text} /></p>;
          case "lead":
            return <p key={i} className="txt lead"><Rich text={b.text} /></p>;
          case "title":
            return <h2 key={i} className="h-xl">{b.text}</h2>;
          case "h3":
            return <h3 key={i} className="h-s">{b.text}</h3>;
          case "hm":
            return <h3 key={i} className="h-m">{b.text}</h3>;
          case "ul":
            return (
              <ul key={i} className={`ul${b.lines ? " lines" : ""}`}>
                {b.items.map((it, j) => <li key={j}><Rich text={it} /></li>)}
              </ul>
            );
          case "img":
            return <Placeholder key={i} alt={b.alt} className={`h-${b.size}`} />;
          case "quote":
            return <blockquote key={i} className="quote" style={{ background: b.color }}>{b.text}</blockquote>;
          case "box":
            return <p key={i} className="txt box"><Rich text={b.text} /></p>;
          case "values":
            return (
              <div key={i} className="vals">
                {b.items.map((v, j) => (
                  <p key={j} className="val"><strong>{v.nombre}</strong>{v.texto}</p>
                ))}
              </div>
            );
          case "ns":
            return (
              <ul key={i} className="ns">
                {b.items.map((n, j) => (
                  <li key={j} className="nn">
                    <span className={`sw${n.color === "#ffffff" ? " white" : ""}`} style={{ background: n.color, color: n.tinta }}>{n.n}</span>
                    <p><Rich text={n.text} /></p>
                  </li>
                ))}
              </ul>
            );
          case "accounts":
            return (
              <ul key={i} className="accts">
                {b.items.map((a, j) => (
                  <li key={j}>
                    <strong>{a.nombre}</strong>{" "}
                    <a href={a.url} target="_blank" rel="noopener noreferrer" aria-label={`${a.nombre} ${a.url}. ${ext}`}>{a.url}</a>
                  </li>
                ))}
              </ul>
            );
          case "link":
            return (
              <div key={i} className="lc">
                <p><Rich text={b.text} /></p>
                <a className="btn sec sm" href={b.url} target="_blank" rel="noopener noreferrer" aria-label={`Abrir enlace. ${ext}`}>
                  <span>Abrir enlace</span><ExternalLink size={18} strokeWidth={1.5} aria-hidden />
                </a>
              </div>
            );
          case "ledger":
            return (
              <ul key={i} className="ledger">
                {b.items.map((t, j) => {
                  const k = t.indexOf(":");
                  if (k < 0) return <li key={j} className="one"><span className="ld">{t}</span></li>;
                  return <li key={j}><span className="lt">{t.slice(0, k + 1)}</span><span className="ld">{t.slice(k + 1).trim()}</span></li>;
                })}
              </ul>
            );
          case "checklist":
            return <Checklist key={i} items={b.items} />;
          case "pull":
            return <p key={i} className="pull"><strong>{b.lead}</strong>{b.text}</p>;
          case "close":
            return (
              <div key={i}>
                <p className="close-1"><strong>{b.a}</strong></p>
                <p className="close-2"><strong>{b.b}</strong></p>
              </div>
            );
          case "bign":
            return <BrandMark key={i} className="bign" />;
          case "toc":
            return (
              <ol key={i} className="toc">
                {capitulos.map((c) => (
                  <li key={c.numero}>
                    <button type="button" onClick={() => onGo(c.pagina)}>
                      <i style={{ background: c.color }} aria-hidden />
                      <span className="tn">{c.numero}</span>
                      <span className="tt">{c.titulo}</span>
                      <span className="tp">{String(c.pagina).padStart(2, "0")}</span>
                    </button>
                  </li>
                ))}
              </ol>
            );
        }
      })}
    </>
  );
}
