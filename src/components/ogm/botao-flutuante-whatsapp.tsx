"use client";

// ============================================================
// BOTÃO FLUTUANTE DE WHATSAPP: sempre visível no canto do
// ecrã, com anel pulsante e dica contextual discreta
// ============================================================

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { criarLinkWhatsApp } from "@/lib/empresa";

export function BotaoFlutuanteWhatsApp() {
  const [mostrarDica, setMostrarDica] = useState(false);

  // Mostrar a dica contextual alguns segundos após carregar a página
  useEffect(
    function ativarDica() {
      const temporizador = setTimeout(() => setMostrarDica(true), 3500);
      const ocultar = setTimeout(() => setMostrarDica(false), 12000);
      return function limpar() {
        clearTimeout(temporizador);
        clearTimeout(ocultar);
      };
    },
    []
  );

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[80] flex items-center gap-3">
      {/* ---------- Dica contextual ---------- */}
      <AnimatePresence>
        {mostrarDica && (
          <motion.button
            type="button"
            onClick={() => setMostrarDica(false)}
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="hidden sm:flex items-center bg-white rounded-full shadow-xl ring-1 ring-border px-4 py-2.5 cursor-pointer"
          >
            <span className="text-sm font-semibold text-primario">
              Precisa de ajuda? Fale connosco
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ---------- Botão circular do WhatsApp ---------- */}
      <motion.a
        href={criarLinkWhatsApp()}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="anel-pulsante flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#25D366] shadow-2xl"
        aria-label="Falar com a OGM FRIO no WhatsApp"
        title="Falar no WhatsApp"
      >
        {/* Ícone oficial do WhatsApp */}
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8 sm:h-9 sm:w-9"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M16.024 3.2c-7.06 0-12.79 5.73-12.79 12.79 0 2.25.59 4.45 1.71 6.39L3.2 28.8l6.57-1.72a12.75 12.75 0 0 0 6.25 1.6h.01c7.06 0 12.79-5.73 12.79-12.79s-5.74-12.69-12.8-12.69zm0 23.37h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.03 1.06 1.07-3.93-.25-.4a10.61 10.61 0 0 1-1.63-5.65c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.52 3.12a10.57 10.57 0 0 1 3.11 7.52c0 5.86-4.77 10.62-10.62 10.62zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.65 9.65 0 0 1-1.78-2.22c-.19-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55-.19-.01-.4-.01-.61-.01-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </motion.a>
    </div>
  );
}
