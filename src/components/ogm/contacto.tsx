// ============================================================
// CONTACTO (Server Component): cabeçalho, cartões de contacto
// diretos e localização. O formulário interativo é um Client
// Component separado (<FormularioOrcamento />).
// ============================================================

import { MapPin, Clock, Phone } from "lucide-react";
import { criarLinkWhatsApp } from "@/lib/empresa";
import { RevelarScroll } from "@/components/ogm/revelar-scroll";
import { FormularioOrcamento } from "@/components/ogm/formulario-orcamento";

export function Contacto() {
  return (
    <section
      id="contacto"
      className="py-24 lg:py-32 bg-gelo padrao-malha"
      aria-label="Contacto e pedido de orçamento da OGM FRIO"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Cabeçalho da secção ---------- */}
        <RevelarScroll>
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-frescor/10 px-4 py-1.5 text-sm font-bold text-frescor-escuro">
              Contacto
            </span>
            <h2 className="mt-5 font-titulos text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primario tracking-tight">
              Peça já o seu orçamento grátis
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Preencha o formulário ou fale connosco diretamente. Estamos
              disponíveis 24 horas por dia, todos os dias da semana.
            </p>
          </div>
        </RevelarScroll>

        <div className="mt-14 grid lg:grid-cols-5 gap-8 items-start">
          {/* ==================== FORMULÁRIO ==================== */}
          <RevelarScroll classeExtra="lg:col-span-3">
            <FormularioOrcamento />
          </RevelarScroll>

          {/* ==================== CARTÕES DE CONTACTO ==================== */}
          <div className="lg:col-span-2 grid gap-5">
            {/* ---------- WhatsApp principal ---------- */}
            <RevelarScroll atraso={0.1}>
              <a
                href={criarLinkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <div className="rounded-3xl bg-[#25D366] p-7 text-white shadow-lg shadow-[#25D366]/25 hover:scale-[1.02] transition-transform">
                  <p className="text-sm font-bold uppercase tracking-wider text-white/80">
                    WhatsApp principal
                  </p>
                  <p className="mt-2 font-titulos text-2xl font-extrabold">
                    929 491 933
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    Resposta rápida, mesmo de madrugada
                  </p>
                </div>
              </a>
            </RevelarScroll>

            {/* ---------- Telefone ---------- */}
            <RevelarScroll atraso={0.15}>
              <div className="rounded-3xl bg-white p-7 shadow-md ring-1 ring-border">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primario/10">
                    <Phone className="h-5 w-5 text-primario" />
                  </div>
                  <p className="font-titulos font-bold text-primario">
                    Ligue-nos
                  </p>
                </div>
                <div className="mt-4 grid gap-2">
                  <a
                    href="tel:+244929491933"
                    className="text-lg font-bold text-primario hover:text-frescor transition-colors"
                  >
                    929 491 933
                  </a>
                  <a
                    href="tel:+244951337504"
                    className="text-lg font-bold text-primario hover:text-frescor transition-colors"
                  >
                    951 337 504
                  </a>
                </div>
              </div>
            </RevelarScroll>

            {/* ---------- Localização ---------- */}
            <RevelarScroll atraso={0.2}>
              <div className="rounded-3xl bg-white p-7 shadow-md ring-1 ring-border">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-frescor/10">
                    <MapPin className="h-5 w-5 text-frescor" />
                  </div>
                  <p className="font-titulos font-bold text-primario">
                    Onde estamos
                  </p>
                </div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Prenda, Luanda - Angola
                  <br />
                  Atendemos em toda a cidade de Luanda e arredores.
                </p>
              </div>
            </RevelarScroll>

            {/* ---------- Horário ---------- */}
            <RevelarScroll atraso={0.25}>
              <div className="rounded-3xl bg-primario p-7 text-white shadow-lg">
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-frescor" />
                  <p className="font-titulos font-bold">Horário de funcionamento</p>
                </div>
                <p className="mt-3 font-titulos text-2xl font-extrabold text-frescor">
                  Aberto 24 horas
                </p>
                <p className="mt-1 text-sm text-white/75">
                  Todos os dias, incluindo sábados, domingos e feriados.
                </p>
              </div>
            </RevelarScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
