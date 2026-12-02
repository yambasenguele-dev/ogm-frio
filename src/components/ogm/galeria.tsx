// ============================================================
// GALERIA (Server Component): cabeçalho estático da secção.
// A grelha e o LIGHTBOX (que precisam de estado e teclado)
// vivem em <GaleriaGrelha />, o único Client Component aqui.
// ============================================================

import { RevelarScroll } from "@/components/ogm/revelar-scroll";
import { GaleriaGrelha } from "@/components/ogm/galeria-grelha";

export function Galeria() {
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

        {/* ---------- Grelha + lightbox (Client Component) ---------- */}
        <GaleriaGrelha />
      </div>
    </section>
  );
}
