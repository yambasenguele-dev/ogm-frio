// ============================================================
// REVELAR-SCROLL: revela o conteúdo com uma animação suave
// quando entra na área visível do ecrã.
//
// Agora é um Server Component: a animação é feita só com CSS
// (scroll-driven animations, ver globals.css), sem JavaScript
// e sem Framer Motion. Em navegadores sem suporte, o conteúdo
// simplesmente aparece sem animação.
// ============================================================

import type { CSSProperties, ReactNode } from "react";

interface PropriedadesRevelar {
  // Conteúdo que será revelado (passado como filho JSX)
  children: ReactNode;
  // Direção de entrada da animação
  direcao?: "cima" | "baixo" | "esquerda" | "direita";
  // Mantidos por compatibilidade com o código existente.
  // (a animação ligada ao scroll não usa atraso nem duração)
  atraso?: number;
  duracao?: number;
  classeExtra?: string;
}

// Deslocamentos iniciais conforme a direção escolhida
const deslocamentos = {
  cima: { x: "0px", y: "32px" },
  baixo: { x: "0px", y: "-32px" },
  esquerda: { x: "40px", y: "0px" },
  direita: { x: "-40px", y: "0px" },
} as const;

export function RevelarScroll({
  children,
  direcao = "cima",
  classeExtra,
}: PropriedadesRevelar) {
  const { x, y } = deslocamentos[direcao];

  return (
    <div
      className={`revelar${classeExtra ? ` ${classeExtra}` : ""}`}
      style={{ "--revelar-x": x, "--revelar-y": y } as CSSProperties}
    >
      {children}
    </div>
  );
}
