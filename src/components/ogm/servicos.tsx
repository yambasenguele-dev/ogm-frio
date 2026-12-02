"use client";

// ============================================================
// SERVIÇOS: cartões com todos os serviços da OGM FRIO,
// imagem, ícone, descrição e botão "Peça Orçamento"
// (Nenhum preço é exibido — sempre orçamento via WhatsApp)
// ============================================================

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { listaServicos, criarLinkWhatsApp, mensagemOrcamentoServico } from "@/lib/empresa";
import { mapaIcones } from "@/components/ogm/mapa-icones";
import { RevelarScroll } from "@/components/ogm/revelar-scroll";

export function Servicos() {
  return (
    <section
      id="servicos"
      className="py-24 lg:py-32 bg-white padrao-malha"
      aria-label="Serviços da OGM FRIO"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Cabeçalho da secção ---------- */}
        <RevelarScroll>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-frescor/10 px-4 py-1.5 text-sm font-bold text-frescor-escuro">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
              Os nossos serviços
            </span>
            <h2 className="mt-5 font-titulos text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primario tracking-tight">
              Tudo o que a sua casa ou empresa precisa
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Frio, climatização, construção civil e controlo de pragas —
              uma única equipa de confiança, disponível 24 horas em Luanda.
              Escolha o serviço e peça o seu orçamento grátis.
            </p>
          </div>
        </RevelarScroll>

        {/* ---------- Grelha de cartões de serviços ---------- */}
        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {listaServicos.map((servico, indice) => {
            const IconeServico = mapaIcones[servico.icone];
            return (
              <motion.article
                key={servico.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: (indice % 3) * 0.08,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className="group cartao-brilho flex flex-col rounded-3xl bg-white ring-1 ring-border overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primario/10 hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* ---------- Imagem do serviço ---------- */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={servico.imagem}
                    alt={servico.nome}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primario-escuro/60 via-transparent to-transparent" />
                  {/* Ícone sobreposto com profundidade */}
                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/95 backdrop-blur-sm shadow-lg transition-transform duration-300 group-hover:scale-110">
                    {IconeServico && (
                      <IconeServico className="h-6 w-6 text-primario" />
                    )}
                  </div>
                  {/* Etiqueta da categoria */}
                  <span className="absolute top-4 right-4 rounded-full bg-primario-escuro/70 backdrop-blur-sm px-3 py-1 text-[11px] font-bold text-white uppercase tracking-wider">
                    {servico.categoria}
                  </span>
                </div>

                {/* ---------- Conteúdo do cartão ---------- */}
                <div className="flex flex-col flex-1 p-6">
                  <h3 className="font-titulos text-xl font-bold text-primario leading-snug">
                    {servico.nome}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
                    {servico.descricaoCurta}
                  </p>

                  {/* ---------- Botão de orçamento (sem preços) ---------- */}
                  <a
                    href={criarLinkWhatsApp(mensagemOrcamentoServico(servico.nome))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5"
                    aria-label={`Peça orçamento para ${servico.nome} no WhatsApp`}
                  >
                    <span className="flex items-center justify-center gap-2 w-full h-11 rounded-full bg-primario text-white text-sm font-bold transition-all hover:bg-frescor hover:shadow-lg hover:shadow-frescor/30">
                      <MessageCircle className="h-4 w-4" />
                      Peça Orçamento
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ---------- Nota de rodapé da secção ---------- */}
        <RevelarScroll atraso={0.15}>
          <p className="mt-14 text-center text-sm text-muted-foreground">
            Não encontrou o serviço que precisa?{" "}
            <a
              href={criarLinkWhatsApp(
                "Olá! Vi o site da OGM FRIO e tenho uma necessidade diferente dos serviços listados. Podem ajudar-me?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-frescor-escuro underline underline-offset-4 hover:text-primario transition-colors"
            >
              Fale connosco no WhatsApp
            </a>{" "}
            — certamente temos a solução.
          </p>
        </RevelarScroll>
      </div>
    </section>
  );
}
