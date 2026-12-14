import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Expand, List, Minimize2, Minus, Plus } from "lucide-react";
import { manual as rawManual } from "./data/manual";
import type { Capitulo, Manual } from "./data/types";
import { PageView } from "./components/PageView";
import { IndexDrawer } from "./components/IndexDrawer";
import { BrandLogo } from "./components/Brand";

const TOTAL = rawManual.paginas.length;
const LS_PAGE = "rn-manual-pagina";

function useManual(): Manual {
  return useMemo(() => {
    if (rawManual.config.colores_por_capitulo) return rawManual;
    const capitulos: Capitulo[] = rawManual.capitulos.map((c) => ({ ...c, color: "#253d36", tinta: "#ffffff", tinta_numero: "#c0d400" }));
    return { ...rawManual, capitulos };
  }, []);
}

function readStartPage() {
  const h = location.hash.match(/pagina-(\d+)/);
  if (h) return Math.min(TOTAL, Math.max(1, +h[1]));
  try {
    const value = Number(localStorage.getItem(LS_PAGE));
    if (value >= 1 && value <= TOTAL) return value;
  } catch { /* almacenamiento no disponible */ }
  return 1;
}

export default function App() {
  const manual = useManual();
  const caps = manual.capitulos;
  const pages = manual.paginas;
  const [page, setPage] = useState(readStartPage);
  const [drawer, setDrawer] = useState(false);
  const [continuo, setContinuo] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [fit, setFit] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [pageInput, setPageInput] = useState(String(page));
  const idxBtn = useRef<HTMLButtonElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const activeChapter = pages[page - 1]?.capitulo ?? null;
  const spreadStart = page % 2 === 0 ? page - 1 : page;
  const leftPage = pages[spreadStart - 1];
  const rightPage = pages[spreadStart];
  const spreadEnd = Math.min(spreadStart + 1, TOTAL);
  const running = activeChapter !== null ? `${caps[activeChapter].numero}  ${caps[activeChapter].titulo}` : page === 1 ? "Portada" : "Manual de bienvenida";
  const scale = fit * zoom;

  const goTo = (target: number) => {
    const nextPage = Math.min(TOTAL, Math.max(1, target));
    setPage(nextPage);
    setPageInput(String(nextPage % 2 === 0 ? nextPage - 1 : nextPage));
  };
  const next = () => goTo(spreadStart + 2);
  const prev = () => goTo(spreadStart - 2);
  const setSafeZoom = (value: number) => setZoom(Math.min(1.8, Math.max(.7, value)));

  useEffect(() => {
    try { localStorage.setItem(LS_PAGE, String(page)); } catch { /* almacenamiento no disponible */ }
    history.replaceState(null, "", `#pagina-${page}`);
  }, [page]);

  useEffect(() => {
    const onFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => document.removeEventListener("fullscreenchange", onFullscreen);
  }, []);

  useEffect(() => {
    const resize = () => {
      const horizontalSpace = window.innerWidth < 760 ? 28 : 210;
      const verticalSpace = window.innerWidth < 760 ? 180 : 190;
      setFit(Math.min(1, (window.innerWidth - horizontalSpace) / 1272, (window.innerHeight - verticalSpace) / 710));
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && drawer) { setDrawer(false); idxBtn.current?.focus(); return; }
      if (drawer || continuo || ["INPUT", "TEXTAREA"].includes((event.target as HTMLElement).tagName)) return;
      if (event.key === "ArrowRight") { event.preventDefault(); next(); }
      else if (event.key === "ArrowLeft") { event.preventDefault(); prev(); }
      else if (event.key === "Home") { event.preventDefault(); goTo(1); }
      else if (event.key === "End") { event.preventDefault(); goTo(TOTAL); }
      else if (event.key === "+" || event.key === "=") setSafeZoom(zoom + .1);
      else if (event.key === "-") setSafeZoom(zoom - .1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") touch.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event: PointerEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 50) (dx < 0 ? next : prev)();
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen();
  };

  const commitPageInput = () => {
    const target = Number(pageInput);
    if (Number.isFinite(target) && target >= 1 && target <= TOTAL) goTo(target);
    else setPageInput(String(spreadStart));
  };

  const goFromIndex = (target: number) => {
    setContinuo(false);
    goTo(target);
  };

  if (continuo) {
    return (
      <div className="app continuo">
        <header className="top">
          <BrandLogo />
          <div className="run"><span>Lectura continua</span><b /></div>
          <button type="button" className="btn ghost" onClick={() => setContinuo(false)}>
            <BookOpen size={20} strokeWidth={1.5} aria-hidden /><span>Volver al lector</span>
          </button>
        </header>
        <main className="cont">
          {pages.map((item) => (
            <div key={item.numero} id={`c-${item.numero}`} className={`cont-page t-${item.tipo}`}>
              <PageView page={item} capitulos={caps} onGo={(target) => document.getElementById(`c-${target}`)?.scrollIntoView({ behavior: "smooth" })} />
            </div>
          ))}
        </main>
      </div>
    );
  }

  return (
    <div className="reader" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <header className="reader-top">
        <div className="reader-brand">
          <BrandLogo />
          <span aria-hidden />
          <div>
            <strong>Manual de bienvenida</strong>
            <small>{running}</small>
          </div>
        </div>
        <div className="reader-tools" aria-label="Herramientas del lector">
          <button type="button" className="reader-icon" onClick={() => setSafeZoom(zoom - .1)} disabled={zoom <= .7} aria-label="Alejar" title="Alejar (−)">
            <Minus size={19} aria-hidden />
          </button>
          <button type="button" className="zoom-value" onClick={() => setZoom(1)} aria-label="Restablecer zoom al cien por ciento" title="Restablecer zoom">{Math.round(zoom * 100)}%</button>
          <button type="button" className="reader-icon" onClick={() => setSafeZoom(zoom + .1)} disabled={zoom >= 1.8} aria-label="Acercar" title="Acercar (+)">
            <Plus size={19} aria-hidden />
          </button>
          <button type="button" className="reader-icon fullscreen" onClick={toggleFullscreen}
            aria-label={fullscreen ? "Salir de pantalla completa" : "Pantalla completa"} aria-pressed={fullscreen}
            title={fullscreen ? "Salir de pantalla completa" : "Pantalla completa"}>
            {fullscreen ? <Minimize2 size={19} aria-hidden /> : <Expand size={19} aria-hidden />}
          </button>
          <button ref={idxBtn} type="button" className="reader-index" onClick={() => setDrawer(true)} aria-haspopup="dialog" title="Abrir índice">
            <List size={20} aria-hidden /><span>Índice</span>
          </button>
        </div>
      </header>

      <main className="reader-main" aria-label="Lector de libro abierto" aria-roledescription="lector de libro">
        <button type="button" className="page-arrow previous" onClick={prev} disabled={spreadStart === 1} aria-label="Pliego anterior">
          <ChevronLeft size={30} strokeWidth={1.5} aria-hidden />
        </button>

        <div className="reader-scroll">
          <div className="reader-canvas" style={{ width: 1272 * scale, height: 710 * scale }}>
            <div className="reader-stage" key={spreadStart} style={{ transform: `scale(${scale})` }}>
              <div className="reader-spread">
                {caps.map((chapter, index) => {
                  const onLeft = activeChapter !== null && index < activeChapter;
                  return (
                    <button key={chapter.numero} type="button"
                      className={`reader-tab ${onLeft ? "left" : "right"}${index === activeChapter ? " active" : ""}`}
                      style={{ ["--chapter" as string]: chapter.color, color: chapter.tinta, top: 56 + index * 76 }}
                      onClick={() => goTo(chapter.pagina)}
                      aria-label={`Capítulo ${chapter.numero}: ${chapter.titulo}`}
                      aria-current={index === activeChapter ? "page" : undefined}>
                      {chapter.numero}
                    </button>
                  );
                })}
                <div className="reader-leaf left">
                  <PageView page={leftPage} capitulos={caps} side="l" onGo={goFromIndex} />
                </div>
                <div className="reader-leaf right">
                  {rightPage && <PageView page={rightPage} capitulos={caps} side="r" onGo={goFromIndex} />}
                </div>
                <span className="reader-spine" aria-hidden />
              </div>
            </div>
          </div>
        </div>

        <button type="button" className="page-arrow next" onClick={next} disabled={spreadEnd === TOTAL} aria-label="Pliego siguiente">
          <ChevronRight size={30} strokeWidth={1.5} aria-hidden />
        </button>
      </main>

      <footer className="reader-footer">
        <button type="button" className="footer-nav" onClick={prev} disabled={spreadStart === 1}><ChevronLeft size={18} aria-hidden /><span>Anterior</span></button>
        <div className="reader-position">
          <div className="reader-progress" aria-hidden><i style={{ width: `${spreadEnd / TOTAL * 100}%` }} /></div>
          <label>Páginas <input type="number" min="1" max={TOTAL} inputMode="numeric" value={pageInput}
            onChange={(event) => setPageInput(event.target.value)}
            onBlur={commitPageInput}
            onKeyDown={(event) => { if (event.key === "Enter") event.currentTarget.blur(); }}
            aria-label={`Ir a una página entre 1 y ${TOTAL}`} />–{spreadEnd} de {TOTAL}</label>
        </div>
        <button type="button" className="footer-nav primary" onClick={next} disabled={spreadEnd === TOTAL}><span>Siguiente</span><ChevronRight size={18} aria-hidden /></button>
      </footer>

      <p className="sr-only" aria-live="polite">Páginas {spreadStart} a {spreadEnd} de {TOTAL}{activeChapter !== null ? `, ${caps[activeChapter].titulo}` : ""}</p>
      <IndexDrawer manual={manual} open={drawer} activeChapter={activeChapter} continuo={continuo}
        onToggleContinuo={() => { setDrawer(false); setContinuo(true); }}
        onClose={() => { setDrawer(false); idxBtn.current?.focus(); }}
        onGo={goFromIndex} />
    </div>
  );
}
