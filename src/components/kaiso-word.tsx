import type { ReactNode } from "react";

/** Renderiza "O" / "o" na própria fonte Chango com barra macron geométrica sem fallback de sistema. */
export function MacronO({ lower = false }: { lower?: boolean }) {
  return (
    <span className={`o-macron${lower ? " is-lower" : ""}`}>
      {lower ? "o" : "O"}
    </span>
  );
}

/** Substitui "Ō"/"ō" em títulos Chango preservando o peso e altura exatos da fonte. */
export function KaisoText({ children }: { children: string }): ReactNode {
  const parts = children.split(/([Ōō])/);
  return parts.map((p, i) =>
    p === "Ō" ? <MacronO key={i} /> : p === "ō" ? <MacronO key={i} lower /> : p,
  );
}
