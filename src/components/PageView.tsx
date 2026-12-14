import type { Capitulo, Pagina } from "../data/types";
import { Blocks, Placeholder } from "./Blocks";

type Props = {
  page: Pagina;
  capitulos: Capitulo[];
  side?: "l" | "r";
  onGo: (page: number) => void;
  hidden?: boolean;
};

export function Cover({ page }: { page: Pagina }) {
  return (
    <div className="cover-in">
      <div className="wm cw" aria-hidden>n</div>
      <p className="c-kick">{page.antetitulo}</p>
      <h1 className="c-t">
        <span>{page.titulo}</span>
        <span className="lime">{page.subtitulo}</span>
      </h1>
      <div className="c-lines">
        {page.lineas?.map((l, i) => <p key={i} className="c-l">{l}</p>)}
      </div>
      <p className="c-tag">{page.frase}</p>
      <div className="logo-ph on-dark">Logo Ruta N · versión blanca</div>
    </div>
  );
}

export function PageView({ page, capitulos, side = "r", onGo, hidden }: Props) {
  const ch = page.capitulo !== undefined ? capitulos[page.capitulo] : undefined;
  const label = `Página ${page.numero}`;
  const common = { "aria-label": label, "aria-hidden": hidden || undefined } as const;

  if (page.tipo === "portada") {
    return <section className="page cover" {...common}><Cover page={page} /></section>;
  }
  if (page.tipo === "contraportada") {
    return (
      <section className="page back" {...common}>
        <div className="wm bw" aria-hidden>n</div>
        <div className="logo-ph on-dark">Logo Ruta N · versión blanca</div>
      </section>
    );
  }
  if (page.tipo === "apertura" && ch) {
    return (
      <section className="page opener" style={{ background: ch.color, color: ch.tinta }} {...common}>
        <div className="wm" style={{ color: ch.tinta_numero }} aria-hidden>n</div>
        <div className="op-n" style={{ color: ch.tinta_numero }} aria-hidden>{ch.numero}</div>
        <h2 className="op-t"><span className="sr-only">Capítulo {ch.numero}. </span>{ch.titulo}</h2>
      </section>
    );
  }
  if (page.tipo === "imagen") {
    return (
      <section className="page bleed" {...common}>
        <Placeholder alt={page.alt || ""} className="full" />
      </section>
    );
  }
  return (
    <section className={`page text${page.centrado ? " mid" : ""}`} {...common}>
      <div className="page-body">
        <Blocks bloques={page.bloques || []} capitulos={capitulos} onGo={onGo} />
      </div>
      <div className={`folio f${side}`} aria-hidden>{String(page.numero).padStart(2, "0")}</div>
    </section>
  );
}
