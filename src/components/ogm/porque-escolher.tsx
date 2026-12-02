"use client";

// ============================================================
// PORQUE-ESCOLHER: diferenciais da empresa, contadores
// animados e os 3 passos de "Como funciona"
// ============================================================

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { PhoneCall, FileSearch, Wrench } from "lucide-react";
import { diferenciais, dadosContadores, passosComoFunciona } from "@/lib/empresa";
import { mapaIcones } from "@/components/ogm/mapa-icones";
import { RevelarScroll } from "@/components/ogm/revelar-scroll";

// ---------- Contador animado individual ----------
function ContadorAnimado({
  valor,
  sufixo,
}: {
  valor: number;
  sufixo: string;
}) {
  const referencia = useRef<HTMLSpanElement>(null);
  const visivel = useInView(referencia, { once: true, margin: "-40px" });
  const [valorAtual, setValorAtual] = useState(0);

  useEffect(
    function animarContagem() {
      if (!visivel) return;
      const duracaoMs = 1600;
      const inicio = performance.now();

      function passo(agora: number) {
        const progresso = Math.min((agora - inicio) / duracaoMs, 1);
        // Easing suave para a contagem
        const facilidade = 1 - Math.pow(1 - progresso, 3);
        setValorAtual(Math.round(facilidade * valor));
        if (progresso < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    },
    [visivel, valor]
  );

  return (
    <span ref={referencia} className="font-titulos text-4xl sm:text-5xl font-extrabold text-primario">
      {valorAtual.toLocaleString("pt-AO")}
      <span className="text-frescor">{sufixo}</span>
    </span>
  );
}

// ---------- Ícones dos 3 passos ----------
const iconesPassos = [PhoneCall, FileSearch, Wrench];

export function PorqueEscolher() {
  return (
    <>
      {/* ===================== DIFERENCIAIS ===================== */}
      <section
        id="porque-escolher"
        className="py-24 lg:py-32 bg-gelo"
        aria-label="Por que escolher a OGM FRIO"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-14 items-start">
            {/* ---------- Texto de introdução ---------- */}
            <div className="lg:col-span-4">
              <RevelarScroll>
                <span className="inline-flex items-center gap-2 rounded-full bg-primario/10 px-4 py-1.5 text-sm font-bold text-primario">
                  Por que escolher a OGM FRIO
                </span>
                <h2 className="mt-5 font-titulos text-3xl sm:text-4xl lg:text-4xl font-extrabold text-primario tracking-tight leading-tight">
                  Profissionalismo mora em nós — e prova-se em cada serviço
                </h2>
                <p className="mt-5 text-muted-foreground leading-relaxed">
                  Não vendemos apenas serviços: entregamos tranquilidade.
                  Cada trabalho é executado com rigor técnico, materiais de
                  qualidade e respeito pelo seu tempo e pelo seu espaço.
                </p>
              </RevelarScroll>

              {/* ---------- Contadores animados ---------- */}
              <RevelarScroll atraso={0.2}>
                <div className="mt-10 grid grid-cols-2 gap-6">
                  {dadosContadores.map((dado) => (
                    <div
                      key={dado.rotulo}
                      className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-border"
                    >
                      <ContadorAnimado
                        valor={dado.valor}
                        sufixo={dado.sufixo}
                      />
                      <p className="mt-1 text-sm font-semibold text-muted-foreground">
                        {dado.rotulo}
                      </p>
                    </div>
                  ))}
                </div>
              </RevelarScroll>
            </div>

            {/* ---------- Grelha de diferenciais ---------- */}
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-6">
              {diferenciais.map((diferencial, indice) => {
                const IconeDiferencial = mapaIcones[diferencial.icone];
                return (
                  <motion.div
                    key={diferencial.id}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.5,
                      delay: (indice % 2) * 0.1,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    }}
                    className="group cartao-brilho rounded-3xl bg-white p-7 shadow-sm ring-1 ring-border hover:shadow-xl hover:shadow-primario/10 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-primario group-hover:bg-frescor transition-colors duration-300">
                      {IconeDiferencial && (
                        <IconeDiferencial className="h-6 w-6 text-white" />
                      )}
                    </div>
                    <h3 className="mt-5 font-titulos text-lg font-bold text-primario">
                      {diferencial.titulo}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {diferencial.descricao}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== COMO FUNCIONA ===================== */}
      <section
        id="como-funciona"
        className="relative py-24 lg:py-32 bg-primario-escuro overflow-hidden"
        aria-label="Como funciona o processo da OGM FRIO"
      >
        {/* Círculos de luz de fundo */}
        <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-frescor/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-primario-claro/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevelarScroll>
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-4 py-1.5 text-sm font-bold text-frescor">
                Como funciona
              </span>
              <h2 className="mt-5 font-titulos text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                3 passos simples até ao seu problema resolvido
              </h2>
            </div>
          </RevelarScroll>

          {/* ---------- Os 3 passos ---------- */}
          <div className="mt-16 grid gap-8 md:grid-cols-3 relative">
            {/* Linha de ligação entre os passos (só em ecrãs grandes) */}
            <div className="hidden md:block absolute top-16 left-[18%] right-[18%] h-px bg-gradient-to-r from-transparent via-frescor/50 to-transparent" />

            {passosComoFunciona.map((passo, indice) => {
              const IconePasso = iconesPassos[indice];
              return (
                <motion.div
                  key={passo.numero}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.55,
                    delay: indice * 0.15,
                    ease: [0.21, 0.47, 0.32, 0.98],
                  }}
                  className="relative text-center"
                >
                  <div className="relative mx-auto flex h-32 w-32 items-center justify-center">
                    {/* Anel externo com rotação suave ao passar o rato */}
                    <div className="absolute inset-0 rounded-full bg-white/5 ring-1 ring-white/15 transition-transform duration-500 group-hover:scale-105" />
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur-md ring-2 ring-frescor/60 shadow-xl">
                      <IconePasso className="h-10 w-10 text-frescor" />
                    </div>
                    {/* Número do passo */}
                    <span className="absolute -top-2 -right-2 flex h-10 w-10 items-center justify-center rounded-full bg-frescor text-white font-extrabold text-lg shadow-lg">
                      {passo.numero}
                    </span>
                  </div>
                  <h3 className="mt-6 font-titulos text-xl font-bold text-white">
                    {passo.titulo}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70 max-w-xs mx-auto">
                    {passo.descricao}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* ---------- Imagem ilustrativa discreta ---------- */}
          <RevelarScroll atraso={0.2}>
            <div className="mt-16 relative max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/15">
              <Image
                src="/imagens/equipa-ar.jpg"
                alt="Equipa técnica da OGM FRIO em serviço de climatização"
                width={1280}
                height={640}
                className="w-full h-56 sm:h-72 object-cover"
                sizes="(max-width: 1024px) 100vw, 896px"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primario-escuro/80 via-primario-escuro/30 to-transparent flex items-center">
                <p className="px-8 font-titulos text-xl sm:text-2xl font-bold text-white max-w-md leading-snug">
                  A sua tranquilidade começa com uma mensagem no WhatsApp.
                </p>
              </div>
            </div>
          </RevelarScroll>
        </div>
      </section>
    </>
  );
}
