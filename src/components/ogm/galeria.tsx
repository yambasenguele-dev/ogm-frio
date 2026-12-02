"use client";

// ============================================================
// GALERIA: trabalhos realizados em grelha com LIGHTBOX
// (clicar numa imagem abre-a em destaque, com navegação)
// ============================================================

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galeriaTrabalhos } from "@/lib/empresa";
import { RevelarScroll } from "@/components/ogm/revelar-scroll";

export function Galeria() {
  const [imagemAberta, setImagemAberta] = useState<number | null>(null);

  // ---------- Navegação dentro do lightbox ----------
  const abrirImagem = (indice: number) => setImagemAberta(indice);
  const fecharImagem = () => setImagemAberta(null);

  const imagemAnterior = useCallback(() => {
    setImagemAberta((atual) =>
      atual === null ? null : (atual - 1 + galeriaTrabalhos.length) % galeriaTrabalhos.length
    );
  }, []);

  const imagemSeguinte = useCallback(() => {
    setImagemAberta((atual) =>
      atual === null ? null : (atual + 1) % galeriaTrabalhos.length
    );
  }, []);

  // ---------- Teclado: Esc para fechar, setas para navegar ----------
  useEffect(
    function teclasLightbox() {
      if (imagemAberta === null) return;
      function aoPressionarTecla(evento: KeyboardEvent) {
        if (evento.key === "Escape") fecharImagem();
        if (evento.key === "ArrowLeft") imagemAnterior();
        if (evento.key === "ArrowRight") imagemSeguinte();
      }
      window.addEventListener("keydown", aoPressionarTecla);
      document.body.style.overflow = "hidden";
      return function limpar() {
        window.removeEventListener("keydown", aoPressionarTecla);
        document.body.style.overflow = "";
      };
    },
    [imagemAberta, imagemAnterior, imagemSeguinte]
  );

  return (
    <section
      id="galeria"
      className="py-24 lg:py-32 bg-white"
      aria-label="Galeria de trabalhos realizados pela OGM FRIO"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Cabeçalho da secção ---------- */}
        <RevelarScroll>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-dourado/15 px-4 py-1.5 text-sm font-bold text-dourado">
              Galeria
            </span>
            <h2 className="mt-5 font-titulos text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primario tracking-tight">
              Trabalhos realizados
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Uma amostra do nosso dia a dia: instalações, reparações,
              acabamentos e tratamentos executados com o mesmo cuidado em
              cada detalhe. Clique para ver em destaque.
            </p>
          </div>
        </RevelarScroll>

        {/* ---------- Grelha de imagens ---------- */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {galeriaTrabalhos.map((trabalho, indice) => (
            <motion.button
              key={trabalho.src}
              type="button"
              onClick={() => abrirImagem(indice)}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (indice % 4) * 0.07 }}
              className={`group relative overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-frescor ${
                indice === 0 || indice === 5
                  ? "col-span-2 row-span-2 md:h-full"
                  : ""
              }`}
              aria-label={`Ver ${trabalho.titulo} em destaque`}
            >
              <div className={`relative ${indice === 0 || indice === 5 ? "h-full min-h-64" : "h-44 sm:h-52"}`}>
                <Image
                  src={trabalho.src}
                  alt={trabalho.titulo}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primario-escuro/85 via-primario-escuro/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                {/* Ícone de expandir ao passar o rato */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 shadow-xl">
                    <Expand className="h-5 w-5 text-primario" />
                  </span>
                </div>
                {/* Título e categoria */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-left">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-frescor">
                    {trabalho.categoria}
                  </span>
                  <p className="text-sm font-bold text-white leading-snug">
                    {trabalho.titulo}
                  </p>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* ===================== LIGHTBOX ===================== */}
      <AnimatePresence>
        {imagemAberta !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-primario-escuro/95 backdrop-blur-sm p-4 sm:p-8"
            onClick={fecharImagem}
            role="dialog"
            aria-modal="true"
            aria-label={`Imagem: ${galeriaTrabalhos[imagemAberta].titulo}`}
          >
            {/* Botão de fechar */}
            <button
              type="button"
              onClick={fecharImagem}
              className="absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Fechar galeria"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navegação: imagem anterior */}
            <button
              type="button"
              onClick={(evento) => {
                evento.stopPropagation();
                imagemAnterior();
              }}
              className="absolute left-4 sm:left-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Imagem anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Navegação: imagem seguinte */}
            <button
              type="button"
              onClick={(evento) => {
                evento.stopPropagation();
                imagemSeguinte();
              }}
              className="absolute right-4 sm:right-8 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Imagem seguinte"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* ---------- Imagem em destaque ---------- */}
            <motion.figure
              key={imagemAberta}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl w-full"
              onClick={(evento) => evento.stopPropagation()}
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={galeriaTrabalhos[imagemAberta].src}
                  alt={galeriaTrabalhos[imagemAberta].titulo}
                  fill
                  className="object-cover"
                  sizes="1000px"
                  priority
                />
              </div>
              <figcaption className="mt-4 text-center">
                <span className="text-xs font-bold uppercase tracking-wider text-frescor">
                  {galeriaTrabalhos[imagemAberta].categoria}
                </span>
                <p className="mt-1 text-lg font-bold text-white">
                  {galeriaTrabalhos[imagemAberta].titulo}
                </p>
                <p className="mt-1 text-xs text-white/50">
                  {imagemAberta + 1} de {galeriaTrabalhos.length}
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
