"use client";

// ============================================================
// HERO: secção de abertura impactante com fundo escuro,
// profundidade 3D, badges de confiança e botões de ação
// ============================================================

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Clock, Snowflake, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { criarLinkWhatsApp } from "@/lib/empresa";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-primario-escuro"
      aria-label="Apresentação da OGM FRIO"
    >
      {/* ---------- Fundo com imagem de atmosfera fria ---------- */}
      <div className="absolute inset-0">
        <Image
          src="/imagens/fundo-hero.png"
          alt="Atmosfera de frio e climatização"
          fill
          className="object-cover opacity-60"
          priority
          sizes="100vw"
        />
        {/* Camadas de profundidade sobre a imagem */}
        <div className="absolute inset-0 bg-gradient-to-r from-primario-escuro via-primario-escuro/85 to-primario/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-primario-escuro via-transparent to-primario-escuro/60" />
      </div>

      {/* ---------- Círculos de luz com efeito 3D ---------- */}
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-frescor/20 blur-3xl" />
      <div className="absolute bottom-0 -left-32 h-[28rem] w-[28rem] rounded-full bg-primario-claro/40 blur-3xl" />

      {/* ---------- Conteúdo principal ---------- */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            {/* Selo superior: aberto 24 horas */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md ring-1 ring-white/25 px-4 py-2 mb-8"
            >
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full rounded-full bg-frescor opacity-75 animate-ping" />
                <span className="relative inline-flex h-3 w-3 rounded-full bg-frescor" />
              </span>
              <span className="text-sm font-semibold text-white tracking-wide">
                Aberto 24 horas · Luanda, Angola
              </span>
            </motion.div>

            {/* Frase forte do hero */}
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-titulos text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white leading-[1.08] tracking-tight"
            >
              Soluções profissionais em{" "}
              <span className="relative inline-block text-frescor">
                Frio
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 100 8"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 6 Q 25 1, 50 4 T 98 3"
                    stroke="#0ea5a4"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              , Climatização e Construção Civil
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-6 text-lg sm:text-xl text-white/75 leading-relaxed max-w-2xl"
            >
              A <strong className="text-white font-semibold">OGM FRIO</strong>{" "}
              instala, mantém e repara o seu equipamento com técnica,
              rapidez e garantia. Orçamento grátis e atendimento 24 horas —
              do ar condicionado à obra, cuidamos de tudo.
            </motion.p>

            {/* ---------- Botões de ação ---------- */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <a
                href={criarLinkWhatsApp(
                  "Olá! Vi o site da OGM FRIO e quero pedir um orçamento. Aguardo a vossa resposta, obrigado."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-14 px-8 bg-[#25D366] hover:bg-[#1EBE5A] text-white text-base font-bold rounded-full shadow-xl shadow-[#25D366]/25 hover:scale-[1.03] transition-transform"
                >
                  Pedir Orçamento no WhatsApp
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <a href="#servicos">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-14 px-8 text-base font-bold rounded-full border-white/30 bg-white/5 backdrop-blur-sm text-white hover:bg-white hover:text-primario hover:border-white transition-colors"
                >
                  Ver Serviços
                </Button>
              </a>
            </motion.div>

            {/* ---------- Badges de confiança ---------- */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3"
            >
              {[
                { icone: BadgeCheck, texto: "Serviço Garantido" },
                { icone: Clock, texto: "Atendimento 24h" },
                { icone: Sparkles, texto: "Orçamento Grátis" },
              ].map((selo) => (
                <div
                  key={selo.texto}
                  className="flex items-center gap-2 text-white/85"
                >
                  <selo.icone className="h-5 w-5 text-frescor" />
                  <span className="text-sm font-semibold">{selo.texto}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ---------- Cartão flutuante com profundidade ---------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="hidden lg:block lg:col-span-5"
          >
            <div
              className="relative mx-auto max-w-md"
              style={{ perspective: "1000px" }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/20 transition-transform duration-500 hover:[transform:rotateY(-6deg)_rotateX(4deg)]">
                <Image
                  src="/imagens/instalacao-ar.jpg"
                  alt="Técnico da OGM FRIO a instalar ar condicionado"
                  width={720}
                  height={540}
                  className="w-full h-[26rem] object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primario-escuro/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="text-frescor text-sm font-bold">
                      Instalação Profissional
                    </p>
                    <p className="text-white text-lg font-extrabold font-titulos">
                      Técnicos experientes
                    </p>
                  </div>
                  <div className="flutuar-suave flex h-12 w-12 items-center justify-center rounded-full bg-frescor shadow-lg">
                    <Snowflake className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>

              {/* Cartão pequeno flutuante: orçamento grátis */}
              <div className="absolute -bottom-6 -left-8 rounded-2xl bg-white shadow-2xl px-5 py-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-frescor/10">
                  <BadgeCheck className="h-6 w-6 text-frescor" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-primario">
                    Orçamento Grátis
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Resposta rápida por WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
