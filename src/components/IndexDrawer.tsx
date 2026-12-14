import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Search, X } from "lucide-react";
import type { Bloque, Manual } from "../data/types";
import { Rich, plainText } from "./Rich";

type Props = {
  manual: Manual;
  open: boolean;
  activeChapter: number | null;
  continuo: boolean;
  onToggleContinuo: () => void;
  onClose: () => void;
  onGo: (page: number) => void;
};

function blockTexts(b: Bloque): string[] {
  switch (b.t) {
    case "p": case "lead": case "title": case "h3": case "hm": case "quote": case "box": return [b.text];
    case "ul": case "ledger": case "checklist": return b.items;
    case "values": return b.items.map((v) => v.nombre + " " + v.texto);
    case "ns": return b.items.map((n) => n.text);
    case "accounts": return b.items.map((a) => a.nombre + " " + a.url);
    case "link": return [b.text];
    case "pull": return [b.lead + " " + b.text];
    case "close": return [b.a, b.b];
    default: return [];
  }
}

export function IndexDrawer({ manual, open, activeChapter, continuo, onToggleContinuo, onClose, onGo }: Props) {
  const [q, setQ] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  // Índice de búsqueda: un texto por bloque, con su página
  const entries = useMemo(() => {
    const out: { page: number; cap?: number; text: string }[] = [];
    for (const p of manual.paginas) {
      if (p.tipo === "portada") {
        [p.antetitulo, p.titulo, p.subtitulo, ...(p.lineas || []), p.frase].forEach((t) => t && out.push({ page: p.numero, text: t }));
      }
      for (const b of p.bloques || []) for (const t of blockTexts(b)) out.push({ page: p.numero, cap: p.capitulo, text: t });
    }
    return out;
  }, [manual]);

  const results = useMemo(() => {
    const s = q.trim().toLocaleLowerCase("es");
    if (s.length < 3) return [];
    return entries.filter((e) => plainText(e.text).toLocaleLowerCase("es").includes(s)).slice(0, 8);
  }, [q, entries]);

  // Subtítulos numerados del capítulo actual ("**1. Qué es Ruta N:**")
  const subs = useMemo(() => {
    if (activeChapter === null) return [];
    const out: { page: number; text: string }[] = [];
    for (const p of manual.paginas) {
      if (p.capitulo !== activeChapter) continue;
      for (const b of p.bloques || []) {
        if (b.t !== "p") continue;
        const m = b.text.match(/^\*\*(\d+\.[^*]+)\*\*/);
        if (m) out.push({ page: p.numero, text: m[1] });
      }
    }
    return out;
  }, [manual, activeChapter]);

  const go = (page: number) => { onGo(page); onClose(); };
  const trapFocus = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Tab") return;
    const focusable = drawerRef.current?.querySelectorAll<HTMLElement>("button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex='-1'])");
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  const snippet = (t: string) => {
    const s = plainText(t);
    const i = s.toLocaleLowerCase("es").indexOf(q.trim().toLocaleLowerCase("es"));
    const a = Math.max(0, i - 50);
    return (a > 0 ? "…" : "") + s.slice(a, a + 150) + (a + 150 < s.length ? "…" : "");
  };

  if (!open) return null;
  return (
    <div className="drawer-wrap">
      <div className="scrim" onClick={onClose} aria-hidden />
      <aside ref={drawerRef} className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" onKeyDown={trapFocus}>
        <div className="dhead">
          <h2 id="drawer-title" className="dtitle">Índice</h2>
          <button ref={closeRef} type="button" className="ibtn" aria-label="Cerrar índice" onClick={onClose}>
            <X size={20} strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        <label className="slabel" htmlFor="buscar">Buscar en el manual</label>
        <div className="search">
          <Search size={20} strokeWidth={1.5} aria-hidden />
          <input id="buscar" type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
        </div>
        <div aria-live="polite">
          {q.trim().length >= 3 && results.length === 0 && <p className="noresult">No hay resultados para "{q.trim()}".</p>}
          {results.map((r, i) => {
            const c = r.cap !== undefined ? manual.capitulos[r.cap] : undefined;
            return (
              <button key={i} type="button" className="result" style={{ borderLeftColor: c?.color || "#253d36" }} onClick={() => go(r.page)}>
                <span className="rmeta">{c ? `${c.numero} ${c.titulo}` : "Portada"} · pág. {r.page}</span>
                <span className="rtext"><Rich text={snippet(r.text)} mark={q.trim()} /></span>
              </button>
            );
          })}
        </div>
        <ol className="dlist">
          {manual.capitulos.map((c, k) => (
            <li key={c.numero}>
              <button type="button" className={`dr${k === activeChapter ? " cur" : ""}`} style={{ ["--c" as string]: c.color }} onClick={() => go(c.pagina)} aria-current={k === activeChapter ? "true" : undefined}>
                <i style={{ background: c.color }} aria-hidden />
                <span className="tn">{c.numero}</span>
                <span className="tt">{c.titulo}</span>
                <span className="tp">{String(c.pagina).padStart(2, "0")}</span>
              </button>
              {k === activeChapter && subs.length > 0 && (
                <ul className="subs">
                  {subs.map((s, j) => (
                    <li key={j}><button type="button" className="sub" onClick={() => go(s.page)}>{s.text}</button></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
        <div className="dfoot">
          <button type="button" role="switch" aria-checked={continuo} className={`tog${continuo ? " on" : ""}`} onClick={onToggleContinuo}>
            <i aria-hidden />
            <span>Leer como página continua</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
