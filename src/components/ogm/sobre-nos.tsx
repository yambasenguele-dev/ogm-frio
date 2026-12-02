// ============================================================
// SOBRE-NÓS: história da empresa, missão, valores e visão
// ============================================================

import Image from "next/image";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { RevelarScroll } from "@/components/ogm/revelar-scroll";
import { informacoesEmpresa } from "@/lib/empresa";

export function SobreNos() {
  return (
    <section
      id="sobre-nos"
      className="py-24 lg:py-32 bg-white overflow-x-clip"
      aria-label="Sobre a OGM FRIO"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* ---------- Coluna de imagens com profundidade ---------- */}
          <RevelarScroll direcao="direita">
            <div className="relative" style={{ perspective: "1200px" }}>
              {/* Imagem principal */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl transition-transform duration-500 hover:[transform:rotateY(4deg)_rotateX(3deg)]">
                <Image
                  src="/imagens/reparacao-frigorifico.jpg"
                  alt="Técnico da OGM FRIO a reparar um frigorífico"
                  width={880}
                  height={660}
                  className="w-full h-[24rem] lg:h-[28rem] object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Imagem secundária sobreposta (efeito 3D) */}
              <div className="absolute -bottom-8 -right-4 sm:-right-8 w-44 sm:w-56 rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white transition-transform duration-500 hover:scale-105">
                <Image
                  src="/imagens/aplicacao-mosaico.jpg"
                  alt="Aplicação de mosaico pela OGM FRIO"
                  width={448}
                  height={336}
                  className="w-full h-36 sm:h-44 object-cover"
                  sizes="224px"
                />
              </div>
              {/* Selo de experiência */}
              <div className="absolute -top-6 -left-4 sm:-left-6 rounded-2xl bg-primario text-white px-6 py-4 shadow-xl">
                <p className="font-titulos text-3xl font-extrabold leading-none">
                  5<span className="text-frescor">+</span>
                </p>
                <p className="text-xs font-semibold mt-1 text-white/80">
                  Anos de experiência
                </p>
              </div>
            </div>
          </RevelarScroll>

          {/* ---------- Texto sobre a empresa ---------- */}
          <RevelarScroll direcao="esquerda">
            <span className="inline-flex items-center gap-2 rounded-full bg-primario/10 px-4 py-1.5 text-sm font-bold text-primario">
              Sobre nós
            </span>
            <h2 className="mt-5 font-titulos text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primario tracking-tight leading-tight">
              Uma empresa angolana que leva o profissionalismo a sério
            </h2>

            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                A <strong className="text-primario">OGM FRIO</strong> nasceu em
                Luanda, no Prenda, com uma convicção simples: o cliente
                angolano merece serviços técnicos com a mesma qualidade,
                seriedade e pontualidade das melhores empresas do mundo.
                {informacoesEmpresa.slogan} não é apenas o nosso slogan — é a
                forma como trabalhamos todos os dias.
              </p>
              <p>
                Especializámo-nos em três áreas essenciais:{" "}
                <strong className="text-foreground">
                  Frio e Climatização
                </strong>{" "}
                (ar condicionado, frigoríficos, arcas geleiras e freezers),{" "}
                <strong className="text-foreground">Construção Civil</strong>{" "}
                (montagem de instalações sanitárias, mosaico e acabamentos) e{" "}
                <strong className="text-foreground">
                  Desinfestação e Controlo de Pragas
                </strong>
                . Com técnicos experientes, ferramentas profissionais e
                atendimento 24 horas, somos a parceira de confiança para
                casas, empresas e instituições em toda a cidade de Luanda.
              </p>
            </div>

            {/* ---------- Missão, visão e valores ---------- */}
            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {[
                {
                  icone: Target,
                  titulo: "Missão",
                  texto:
                    "Resolver problemas de frio, climatização e construção com técnica, rapidez e honestidade.",
                },
                {
                  icone: Eye,
                  titulo: "Visão",
                  texto:
                    "Ser a empresa de referência em serviços técnicos de Luanda e de todo o Angola.",
                },
                {
                  icone: HeartHandshake,
                  titulo: "Valores",
                  texto:
                    "Integridade, pontualidade, transparência no orçamento e respeito pelo cliente.",
                },
              ].map((item) => (
                <div
                  key={item.titulo}
                  className="rounded-2xl bg-gelo p-5 ring-1 ring-border"
                >
                  <item.icone className="h-6 w-6 text-frescor" />
                  <h3 className="mt-3 font-titulos text-base font-bold text-primario">
                    {item.titulo}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {item.texto}
                  </p>
                </div>
              ))}
            </div>
          </RevelarScroll>
        </div>
      </div>
    </section>
  );
}
