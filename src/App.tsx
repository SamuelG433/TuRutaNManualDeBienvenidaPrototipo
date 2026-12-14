import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, List } from "lucide-react";
import { manual as rawManual } from "./data/manual";
import type { Capitulo, Manual } from "./data/types";
import { PageView } from "./components/PageView";
import { IndexDrawer } from "./components/IndexDrawer";

const TOTAL = rawManual.paginas.length; // 35
const LS_PAGE = "rn-manual-pagina";
const FLIP_MS = 520;

/** Pliegos: 0 = portada sola (derecha). k ≥ 1 = páginas 2k y 2k+1. */
const spreadOf = (page: number) => (page <= 1 ? 0 : Math.floor(page / 2));
const spreadPages = (s: number): [number | null, number | null] =>
  s === 0 ? [null, 1] : [2 * s, 2 * s + 1 <= TOTAL ? 2 * s + 1 : null];
const LAST_SPREAD = spreadOf(TOTAL);

function useManual(): Manual {
  return useMemo(() => {
    if (rawManual.config.colores_por_capitulo) return rawManual;
    const capitulos: Capitulo[] = rawManual.capitulos.map((c) => ({ ...c, color: "#253d36", tinta: "#ffffff", tinta_numero: "#c0d400" }));
    return { ...rawManual, capitulos };
  }, []);
}

function useMedia(q: string) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const f = () => setM(mq.matches);
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, [q]);
  return m;
}

function readStartPage() {
  const h = location.hash.match(/pagina-(\d+)/);
  if (h) return Math.min(TOTAL, Math.max(1, +h[1]));
  try {
    const v = Number(localStorage.getItem(LS_PAGE));
    if (v >= 1 && v <= TOTAL) return v;
  } catch { /* sin almacenamiento */ }
  return 1;
}

type Anim = { from: number; to: number; dir: "next" | "prev" };

export default function App() {
  const manual = useManual();
  const caps = manual.capitulos;
  const pages = manual.paginas;
  const wide = useMedia("(min-width: 1024px)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");
  const flip3d = manual.config.paso_de_pagina && !reduce;

  const [page, setPage] = useState(readStartPage); // página "actual" (en pliego: la izquierda, o la portada)
  const [anim, setAnim] = useState<Anim | null>(null);
  const [turned, setTurned] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [continuo, setContinuo] = useState(false);
  const [scale, setScale] = useState(1);
  const idxBtn = useRef<HTMLButtonElement>(null);
  const animRef = useRef<Anim | null>(null);
  animRef.current = anim;

  const spread = spreadOf(page);
  const pageOf = (n: number | null) => (n ? pages[n - 1] : null);

  // Capítulo activo de una página o pliego
  const chapterOfPage = (n: number) => pages[n - 1]?.capitulo ?? null;
  const activeChapter = useMemo(() => {
    if (wide) {
      const [l, r] = spreadPages(spread);
      return (l && chapterOfPage(l)) ?? (r && chapterOfPage(r)) ?? null;
    }
    return chapterOfPage(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, spread, wide]);

  // Guardar posición y dirección
  useEffect(() => {
    const shown = wide ? (spreadPages(spread)[0] ?? 1) : page;
    try { localStorage.setItem(LS_PAGE, String(shown)); } catch { /* sin almacenamiento */ }
    history.replaceState(null, "", `#pagina-${shown}`);
  }, [page, spread, wide]);

  // Escala del libro para que quepa en pantallas medianas
  useEffect(() => {
    const f = () => setScale(Math.min(1, (window.innerWidth - 140) / 1240, (window.innerHeight - 200) / 700));
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  /** Navegar a una página. En escritorio gira la hoja; en celular cambia con fundido. */
  const goTo = useCallback((target: number) => {
    target = Math.min(TOTAL, Math.max(1, target));
    const running = animRef.current;
    const cur = running ? running.to : spreadOf(page);
    if (running) { setAnim(null); setTurned(false); }
    if (!wide) { setPage(target); return; }
    const to = spreadOf(target);
    if (to === cur) { setPage(to === 0 ? 1 : 2 * to); return; }
    if (!flip3d) { setPage(to === 0 ? 1 : 2 * to); return; }
    setPage(cur === 0 ? 1 : 2 * cur);
    setAnim({ from: cur, to, dir: to > cur ? "next" : "prev" });
    setTurned(false);
  }, [page, wide, flip3d]);

  // Arranca el giro en el siguiente cuadro y lo cierra al terminar
  useEffect(() => {
    if (!anim) return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setTurned(true)));
    const t = window.setTimeout(() => {
      setPage(anim.to === 0 ? 1 : 2 * anim.to);
      setAnim(null);
      setTurned(false);
    }, FLIP_MS + 30);
    return () => { cancelAnimationFrame(r); clearTimeout(t); };
  }, [anim]);

  const curSpread = anim ? anim.to : spread;
  const next = () => (wide ? goTo(curSpread === 0 ? 2 : 2 * (curSpread + 1)) : goTo(page + 1));
  const prev = () => (wide ? goTo(curSpread <= 1 ? 1 : 2 * (curSpread - 1)) : goTo(page - 1));
  const atStart = wide ? curSpread === 0 : page === 1;
  const atEnd = wide ? curSpread === LAST_SPREAD : page === TOTAL;

  // Teclado
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawer) { setDrawer(false); idxBtn.current?.focus(); return; }
      if (drawer || continuo) return;
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      else if (e.key === "Home") { e.preventDefault(); goTo(1); }
      else if (e.key === "End") { e.preventDefault(); goTo(TOTAL); }
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  });

  // Deslizar en pantallas táctiles
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => { if (e.pointerType !== "mouse") touch.current = { x: e.clientX, y: e.clientY }; };
  const onPointerUp = (e: React.PointerEvent) => {
    const t = touch.current; touch.current = null;
    if (!t) return;
    const dx = e.clientX - t.x, dy = e.clientY - t.y;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 50) (dx < 0 ? next : prev)();
  };

  // Anuncio para lectores de pantalla
  const shownPage = wide ? (spreadPages(curSpread)[0] ?? 1) : page;
  const announce = `Página ${shownPage} de ${TOTAL}${activeChapter !== null ? `, ${caps[activeChapter].titulo}` : ""}`;

  const running = activeChapter !== null ? `${caps[activeChapter].numero}  ${caps[activeChapter].titulo}` : shownPage > 1 ? "Índice" : "";
  const onCover = wide ? curSpread === 0 && !anim : page === 1;

  // Barra de progreso por capítulo
  const progress = caps.map((c, k) => {
    const nextP = caps[k + 1]?.pagina ?? TOTAL + 1;
    return { c, w: nextP - c.pagina, done: activeChapter !== null && k <= activeChapter };
  });

  const goFromIndex = (n: number) => { setContinuo(false); goTo(n); };

  // ---------- Libro (escritorio) ----------
  const renderBook = () => {
    let left: number | null, right: number | null, flipFront: number | null = null, flipBack: number | null = null;
    if (anim && anim.dir === "next") {
      left = spreadPages(anim.from)[0]; right = spreadPages(anim.to)[1];
      flipFront = spreadPages(anim.from)[1]; flipBack = spreadPages(anim.to)[0];
    } else if (anim) {
      left = spreadPages(anim.to)[0]; right = spreadPages(anim.from)[1];
      flipFront = spreadPages(anim.from)[0]; flipBack = spreadPages(anim.to)[1];
    } else {
      [left, right] = spreadPages(spread);
    }
    const closed = anim ? (turned ? anim.to === 0 : anim.from === 0) : spread === 0;
    const leftStack = anim ? Math.max(anim.from, anim.to) > 0 && (turned ? anim.to > 0 : anim.from > 0) : spread > 0;
    const tabChapter = activeChapter;
    const lp = pageOf(left), rp = pageOf(right);
    const fp = pageOf(flipFront), bp = pageOf(flipBack);

    return (
      <div className="stage" style={{ ["--s" as string]: scale }}>
        <div className={`book${closed ? " closed" : ""}`}>
          {leftStack && <><div className="edge l e1" /><div className="edge l e2" /></>}
          <div className="edge r e1" /><div className="edge r e2" />
          {caps.map((c, k) => {
            const onLeft = tabChapter !== null && k < tabChapter && !closed;
            return (
              <button key={c.numero} type="button"
                className={`tab ${onLeft ? "tl" : "tr"}${k === tabChapter ? " on" : ""}${c.color === "#ffffff" ? " white" : ""}`}
                style={{ top: 56 + k * 76, background: c.color, color: c.tinta }}
                onClick={() => goTo(c.pagina)}
                aria-label={`Capítulo ${c.numero}: ${c.titulo}`}
                aria-current={k === tabChapter ? "true" : undefined}>
                <span>{c.numero}</span>
              </button>
            );
          })}
          <div className="half hl">{lp && <PageView page={lp} capitulos={caps} side="l" onGo={goFromIndex} />}</div>
          <div className="half hr">{rp && <PageView page={rp} capitulos={caps} side="r" onGo={goFromIndex} />}</div>
          {!closed && <div className="spine" aria-hidden />}
          {anim && (
            <div className={`flipper ${anim.dir}`} style={{ transform: turned ? `rotateY(${anim.dir === "next" ? -180 : 180}deg)` : "rotateY(0deg)" }} aria-hidden>
              <div className="face front">{fp && <PageView page={fp} capitulos={caps} side={anim.dir === "next" ? "r" : "l"} onGo={goFromIndex} hidden />}</div>
              <div className="face backf">{bp && <PageView page={bp} capitulos={caps} side={anim.dir === "next" ? "l" : "r"} onGo={goFromIndex} hidden />}</div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ---------- Página sola (celular y tableta) ----------
  const renderSingle = () => {
    const p = pages[page - 1];
    return (
      <>
        {page > 1 && (
          <div className="mtabs" role="navigation" aria-label="Capítulos">
            {caps.map((c, k) => (
              <button key={c.numero} type="button" className={k === activeChapter ? "on" : ""}
                style={{ background: c.color, color: c.tinta, outline: c.color === "#ffffff" ? "1px solid #d3d8d6" : undefined }}
                onClick={() => goTo(c.pagina)} aria-label={`Capítulo ${c.numero}: ${c.titulo}`} aria-current={k === activeChapter ? "true" : undefined}>
                {k === activeChapter ? c.numero : ""}
              </button>
            ))}
          </div>
        )}
        <div className={`mpage-wrap${page === 1 ? " is-cover" : ""}`}>
          <div className="mpage" key={page}>
            <PageView page={p} capitulos={caps} onGo={goFromIndex} />
          </div>
        </div>
      </>
    );
  };

  // ---------- Página continua ----------
  if (continuo) {
    return (
      <div className="app continuo">
        <header className="top">
          <div className="logo-ph">Logo Ruta N</div>
          <div className="run"><span>Lectura continua</span><b /></div>
          <button type="button" className="btn ghost" onClick={() => setContinuo(false)}><BookOpen size={20} strokeWidth={1.5} aria-hidden /><span>Volver al libro</span></button>
        </header>
        <main className="cont">
          {pages.map((p) => (
            <div key={p.numero} id={`c-${p.numero}`} className={`cont-page t-${p.tipo}`}>
              <PageView page={p} capitulos={caps} onGo={(n) => document.getElementById(`c-${n}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" })} />
            </div>
          ))}
        </main>
      </div>
    );
  }

  return (
    <div className={`app ${wide ? "is-wide" : "is-narrow"}${onCover ? "" : " not-cover"}`} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <header className="top">
        <div className="logo-ph">Logo Ruta N</div>
        {!onCover && (
          <>
            <div className="run" aria-hidden><span>{running}</span>{wide && <b />}</div>
            {!wide && <span className="pg">{String(shownPage).padStart(2, "0")} / {TOTAL}</span>}
            <button ref={idxBtn} type="button" className="btn ghost" onClick={() => setDrawer(true)} aria-haspopup="dialog">
              <List size={20} strokeWidth={1.5} aria-hidden /><span className="lbl">Índice</span>
            </button>
          </>
        )}
      </header>

      <main className="main" aria-roledescription="libro">
        {wide ? renderBook() : renderSingle()}
      </main>

      <footer className="bot">
        {onCover ? (
          <button type="button" className="btn pri lg" onClick={next}><BookOpen size={20} strokeWidth={1.5} aria-hidden /><span>Abrir el manual</span></button>
        ) : (
          <>
            <button type="button" className="btn sec" onClick={prev} disabled={atStart}><ChevronLeft size={20} strokeWidth={1.5} aria-hidden /><span>Anterior</span></button>
            <div className="prog">
              <div className="track" aria-hidden>
                {progress.map(({ c, w, done }) => <i key={c.numero} style={{ flexGrow: w, background: done ? c.color : undefined }} className={c.color === "#000000" && done ? "blk" : ""} />)}
              </div>
              <span className="pg">Página {String(shownPage).padStart(2, "0")} de {TOTAL}</span>
            </div>
            <button type="button" className="btn pri" onClick={next} disabled={atEnd}><span>Siguiente</span><ChevronRight size={20} strokeWidth={1.5} aria-hidden /></button>
          </>
        )}
      </footer>

      <p className="sr-only" aria-live="polite">{announce}</p>

      <IndexDrawer manual={manual} open={drawer} activeChapter={activeChapter} continuo={continuo}
        onToggleContinuo={() => { setDrawer(false); setContinuo((v) => !v); }}
        onClose={() => { setDrawer(false); idxBtn.current?.focus(); }}
        onGo={goFromIndex} />
    </div>
  );
}
