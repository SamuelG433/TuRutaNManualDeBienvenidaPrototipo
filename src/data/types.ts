export type Bloque =
  | { t: "p"; text: string }
  | { t: "lead"; text: string }
  | { t: "title"; text: string }
  | { t: "h3"; text: string }
  | { t: "hm"; text: string }
  | { t: "ul"; items: string[]; lines: boolean }
  | { t: "img"; alt: string; size: "lg" | "md" | "sm" }
  | { t: "quote"; text: string; color: string }
  | { t: "box"; text: string }
  | { t: "values"; items: { nombre: string; texto: string }[] }
  | { t: "ns"; items: { n: string; color: string; tinta: string; text: string }[] }
  | { t: "accounts"; items: { nombre: string; url: string }[] }
  | { t: "link"; text: string; url: string }
  | { t: "ledger"; items: string[] }
  | { t: "checklist"; items: string[] }
  | { t: "pull"; lead: string; text: string }
  | { t: "close"; a: string; b: string }
  | { t: "toc" }
  | { t: "bign" };

export type Pagina = {
  numero: number;
  tipo: "portada" | "imagen" | "texto" | "apertura" | "contraportada";
  capitulo?: number;
  bloques?: Bloque[];
  alt?: string;
  centrado?: boolean;
  antetitulo?: string;
  titulo?: string;
  subtitulo?: string;
  lineas?: string[];
  frase?: string;
};

export type Capitulo = {
  numero: string;
  titulo: string;
  color: string;
  tinta: string;
  tinta_numero: string;
  pagina: number;
};

export type Manual = {
  config: {
    /** Paso de página en 3D. false = fundido simple (versión de marca). */
    paso_de_pagina: boolean;
    /** Un color de las 8 N por capítulo. false = todo en verde #253d36. */
    colores_por_capitulo: boolean;
    /** Fecha de la última revisión de Gestión Humana (opcional). */
    ultima_revision: string | null;
  };
  capitulos: Capitulo[];
  paginas: Pagina[];
};
