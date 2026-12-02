"use client";

// ============================================================
// CONTADOR ANIMADO: único pedaço "client" da secção de
// diferenciais. Conta de 0 até ao valor quando fica visível.
// Usa IntersectionObserver (sem Framer Motion).
// ============================================================

import { useEffect, useRef, useState } from "react";

export function ContadorAnimado({
  valor,
  sufixo,
}: {
  valor: number;
  sufixo: string;
}) {
  const referencia = useRef<HTMLSpanElement>(null);
  const [valorAtual, setValorAtual] = useState(0);

  useEffect(
    function animarContagem() {
      const elemento = referencia.current;
      if (!elemento) return;

      let idAnimacao = 0;

      function iniciar() {
        // Quem prefere menos movimento vê logo o valor final
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setValorAtual(valor);
          return;
        }

        const duracaoMs = 1600;
        const inicio = performance.now();

        function passo(agora: number) {
          const progresso = Math.min((agora - inicio) / duracaoMs, 1);
          // Easing suave para a contagem
          const facilidade = 1 - Math.pow(1 - progresso, 3);
          setValorAtual(Math.round(facilidade * valor));
          if (progresso < 1) idAnimacao = requestAnimationFrame(passo);
        }
        idAnimacao = requestAnimationFrame(passo);
      }

      const observador = new IntersectionObserver(
        (entradas) => {
          if (entradas[0]?.isIntersecting) {
            observador.disconnect();
            iniciar();
          }
        },
        { rootMargin: "0px 0px -40px 0px" }
      );
      observador.observe(elemento);

      return function limpar() {
        observador.disconnect();
        cancelAnimationFrame(idAnimacao);
      };
    },
    [valor]
  );

  return (
    <span
      ref={referencia}
      className="font-titulos text-4xl sm:text-5xl font-extrabold text-primario"
    >
      {valorAtual.toLocaleString("pt-AO")}
      <span className="text-frescor">{sufixo}</span>
    </span>
  );
}
