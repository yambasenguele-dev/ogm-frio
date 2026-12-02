"use client";

// ============================================================
// REVELAR-SCROLL: componente que revela o conteúdo com
// animação suave quando entra na área visível do ecrã
// ============================================================

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface PropriedadesRevelar {
  // Conteúdo que será revelado (passado como filho JSX)
  children: ReactNode;
  // Direção de entrada da animação
  direcao?: "cima" | "baixo" | "esquerda" | "direita";
  // Atraso em segundos (para efeito cascata)
  atraso?: number;
  duracao?: number;
  classeExtra?: string;
}

export function RevelarScroll({
  children,
  direcao = "cima",
  atraso = 0,
  duracao = 0.6,
  classeExtra,
}: PropriedadesRevelar) {
  const respeitarMovimentoReduzido = useReducedMotion();

  // Deslocamentos iniciais conforme a direção escolhida
  const deslocamentos = {
    cima: { y: 32, x: 0 },
    baixo: { y: -32, x: 0 },
    esquerda: { y: 0, x: 40 },
    direita: { y: 0, x: -40 },
  } as const;

  const inicial = respeitarMovimentoReduzido
    ? { opacity: 0 }
    : { opacity: 0, ...deslocamentos[direcao] };

  return (
    <motion.div
      className={classeExtra}
      initial={inicial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: duracao,
        delay: atraso,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
    >
      {children}
    </motion.div>
  );
}
