import { Fragment, type ReactNode } from "react";

/** Pinta **negrita** y *itálica* sin tocar el texto. */
export function Rich({ text, mark }: { text: string; mark?: string }) {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<Hl key={k++} s={text.slice(last, m.index)} mark={mark} />);
    if (m[1] !== undefined) parts.push(<strong key={k++}><Hl s={m[1]} mark={mark} /></strong>);
    else parts.push(<em key={k++}><Hl s={m[2]} mark={mark} /></em>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(<Hl key={k++} s={text.slice(last)} mark={mark} />);
  return <>{parts}</>;
}

function Hl({ s, mark }: { s: string; mark?: string }) {
  if (!mark) return <>{s}</>;
  const low = s.toLocaleLowerCase("es");
  const q = mark.toLocaleLowerCase("es");
  const out: ReactNode[] = [];
  let i = 0;
  let k = 0;
  for (;;) {
    const j = low.indexOf(q, i);
    if (j < 0) break;
    out.push(<Fragment key={k++}>{s.slice(i, j)}</Fragment>);
    out.push(<mark key={k++}>{s.slice(j, j + q.length)}</mark>);
    i = j + q.length;
  }
  out.push(<Fragment key={k++}>{s.slice(i)}</Fragment>);
  return <>{out}</>;
}

export const plainText = (s: string) => s.replace(/\*/g, "");
