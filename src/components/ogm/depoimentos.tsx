// ============================================================
// DEPOIMENTOS: carrossel automático contínuo (marquee suave)
// que pausa ao passar o rato. As avaliações deslizam sem
// paragens, criando movimento elegante e constante.
// ============================================================

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { depoimentos } from "@/lib/empresa";

// Avatar gerado com as iniciais do nome do cliente
function AvatarCliente({ nome }: { nome: string }) {
  const iniciais = nome
    .replace(/^(Sr\.|Sra\.|Eng\.)\s*/i, "")
    .split(" ")
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primario text-white font-titulos font-bold text-sm">
      {iniciais}
    </div>
  );
}

// Cartão de depoimento individual
function CartaoDepoimento({
  depoimento,
}: {
  depoimento: (typeof depoimentos)[number];
}) {
  return (
    <article className="w-[340px] sm:w-[400px] shrink-0 rounded-3xl bg-white p-7 shadow-md ring-1 ring-border mx-3">
      {/* Estrelas de avaliação */}
      <div className="flex items-center gap-1" aria-label="Avaliação: 5 de 5 estrelas">
        {Array.from({ length: 5 }).map((_, indice) => (
          <Star
            key={indice}
            className="h-4 w-4 fill-dourado text-dourado"
            aria-hidden="true"
          />
        ))}
      </div>

      <Quote className="mt-4 h-7 w-7 text-frescor/30" aria-hidden="true" />

      <p className="mt-2 text-sm leading-relaxed text-foreground/80">
        &ldquo;{depoimento.texto}&rdquo;
      </p>

      <div className="mt-5 flex items-center gap-3 pt-4 border-t border-border">
        <AvatarCliente nome={depoimento.nome} />
        <div className="min-w-0">
          <p className="text-sm font-bold text-primario truncate">
            {depoimento.nome}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {depoimento.local} · {depoimento.servico}
          </p>
        </div>
      </div>
    </article>
  );
}

export function Depoimentos() {
  // Duplicamos a lista para o efeito de loop contínuo da marquesina
  const listaDuplicada = [...depoimentos, ...depoimentos];

  return (
    <section
      id="depoimentos"
      className="py-24 lg:py-32 bg-gelo overflow-x-clip max-w-full"
      aria-label="Depoimentos de clientes da OGM FRIO"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-frescor/10 px-4 py-1.5 text-sm font-bold text-frescor-escuro">
            Depoimentos
          </span>
          <h2 className="mt-5 font-titulos text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primario tracking-tight">
            O que dizem os nossos clientes
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            A confiança conquistada em cada serviço é a nossa melhor
            publicidade. Veja a experiência de quem já trabalhou connosco.
          </p>
        </div>
      </div>

      {/* ---------- Marquesina contínua ---------- */}
      <div className="mt-14 relative w-full max-w-full overflow-x-hidden">
        {/* Esvanecer nas bordas esquerda e direita */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-gelo to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-gelo to-transparent" />

        <div className="w-full max-w-full overflow-x-hidden py-4">
          <div className="marquesina-automatica flex w-max">
            {listaDuplicada.map((depoimento, indice) => (
              <CartaoDepoimento
                key={`${depoimento.id}-${indice}`}
                depoimento={depoimento}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Faixa de imagem com as equipas em ação */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <div className="relative rounded-3xl overflow-hidden shadow-xl">
          <Image
            src="/imagens/tecnico-ar.jpg"
            alt="Técnico da OGM FRIO a trabalhar em climatização"
            width={1280}
            height={480}
            className="w-full h-52 sm:h-64 object-cover"
            sizes="(min-width: 1280px) 1216px, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primario-escuro/85 via-primario-escuro/40 to-transparent flex items-center justify-start">
            <div className="px-8 sm:px-12">
              <p className="font-titulos text-2xl sm:text-3xl font-extrabold text-white leading-snug max-w-lg">
                Junte-se a centenas de clientes satisfeitos em Luanda
              </p>
              <p className="mt-2 text-white/70 text-sm">
                Serviços garantidos · Atendimento 24h · Orçamento grátis
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
