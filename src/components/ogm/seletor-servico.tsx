"use client";

// ============================================================
// SELETOR DE SERVIÇO: alternativa ao <Select> do Radix, pensada
// para telemóvel. A lista abre logo ABAIXO do campo (sem popover
// nem portal), organizada por categoria, com alvos de toque
// grandes. Fecha ao escolher, com Esc ou ao tocar fora.
// ============================================================

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { listaServicos } from "@/lib/empresa";

export const OUTRO_SERVICO = "Outro serviço";

interface PropriedadesSeletor {
  id?: string;
  valor: string;
  aoAlterar: (valor: string) => void;
  invalido?: boolean;
}

export function SeletorServico({ id, valor, aoAlterar, invalido }: PropriedadesSeletor) {
  const idLista = useId();
  const [aberto, setAberto] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  const lista = useRef<HTMLDivElement>(null);

  // Agrupa os serviços por categoria (mantém a ordem original)
  const grupos = useMemo(() => {
    const mapa = new Map<string, string[]>();
    for (const servico of listaServicos) {
      const nomes = mapa.get(servico.categoria) ?? [];
      nomes.push(servico.nome);
      mapa.set(servico.categoria, nomes);
    }
    mapa.set("Outros", [OUTRO_SERVICO]);
    return Array.from(mapa.entries());
  }, []);

  // Fechar ao tocar fora ou com Esc
  useEffect(
    function fecharAoSair() {
      if (!aberto) return;
      const aoTocarFora = (e: PointerEvent) => {
        if (raiz.current && !raiz.current.contains(e.target as Node)) setAberto(false);
      };
      const aoTeclar = (e: KeyboardEvent) => {
        if (e.key === "Escape") setAberto(false);
      };
      document.addEventListener("pointerdown", aoTocarFora);
      document.addEventListener("keydown", aoTeclar);
      // Garante que a lista fica visível no ecrã
      lista.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      return function limpar() {
        document.removeEventListener("pointerdown", aoTocarFora);
        document.removeEventListener("keydown", aoTeclar);
      };
    },
    [aberto]
  );

  return (
    <div ref={raiz} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setAberto((a) => !a)}
        aria-haspopup="listbox"
        aria-expanded={aberto}
        aria-controls={idLista}
        className={`flex h-12 w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 text-left text-base outline-none transition-shadow focus-visible:ring-[3px] focus-visible:ring-frescor/40 ${
          invalido ? "border-destructive" : "border-input"
        } ${valor ? "text-foreground" : "text-muted-foreground"}`}
      >
        <span className="truncate">{valor || "Escolha o serviço..."}</span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${
            aberto ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {aberto && (
        <div
          ref={lista}
          id={idLista}
          role="listbox"
          aria-label="Serviços disponíveis"
          className="mt-2 max-h-80 overflow-y-auto overscroll-contain rounded-2xl bg-white p-2 shadow-xl ring-1 ring-border rolagem-elegante"
        >
          {grupos.map(([categoria, nomes]) => (
            <div key={categoria} className="py-1">
              <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-frescor-escuro">
                {categoria}
              </p>
              {nomes.map((nome) => {
                const selecionado = nome === valor;
                return (
                  <button
                    key={nome}
                    type="button"
                    role="option"
                    aria-selected={selecionado}
                    onClick={() => {
                      aoAlterar(nome);
                      setAberto(false);
                    }}
                    className={`flex min-h-12 w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-[15px] transition-colors ${
                      selecionado
                        ? "bg-primario text-white font-semibold"
                        : "text-primario hover:bg-gelo active:bg-gelo-escuro"
                    }`}
                  >
                    <span>
                      {nome === OUTRO_SERVICO
                        ? "Outro serviço (explicar em detalhes)"
                        : nome}
                    </span>
                    {selecionado && <Check className="h-5 w-5 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
