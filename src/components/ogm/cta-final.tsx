"use client";

// ============================================================
// CTA-FINAL: chamada à ação forte antes do rodapé
// ============================================================

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { criarLinkWhatsApp } from "@/lib/empresa";
import { RevelarScroll } from "@/components/ogm/revelar-scroll";

export function CtaFinal() {
  return (
    <section
      className="relative py-20 lg:py-28 bg-primario overflow-hidden"
      aria-label="Pedir orçamento agora"
    >
      {/* Círculos de luz decorativos */}
      <div className="absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-frescor/15 blur-3xl" />
      <div className="absolute bottom-0 right-10 h-60 w-60 rounded-full bg-dourado/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <RevelarScroll>
          <p className="text-frescor font-bold uppercase tracking-widest text-sm">
            Abertos 24 horas · Orçamento grátis
          </p>
          <h2 className="mt-4 font-titulos text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            O seu problema não pode esperar.
            <br />
            <span className="text-frescor">Nós também não esperamos.</span>
          </h2>
          <p className="mt-6 text-lg text-white/70 leading-relaxed max-w-2xl mx-auto">
            Frio, climatização, construção civil ou controlo de pragas —
            envie a sua mensagem agora e receba um orçamento grátis em
            poucos minutos.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={criarLinkWhatsApp(
                "Olá! Vi o site da OGM FRIO e quero pedir um orçamento agora. Podem ajudar-me?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto h-14 px-10 bg-[#25D366] hover:bg-[#1EBE5A] text-white text-base font-bold rounded-full shadow-2xl shadow-[#25D366]/30 hover:scale-[1.03] transition-transform"
              >
                Pedir Orçamento Agora
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <a href="tel:+244951337504">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto h-14 px-10 text-base font-bold rounded-full border-white/30 bg-white/5 text-white hover:bg-white hover:text-primario transition-colors"
              >
                Ligar: 951 337 504
              </Button>
            </a>
          </div>
        </RevelarScroll>
      </div>
    </section>
  );
}
