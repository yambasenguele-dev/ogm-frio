// ============================================================
// RODAPÉ: informação completa da empresa, links rápidos e
// contactos. Fixa-se ao fundo do ecrã quando a página é
// curta (mt-auto no wrapper principal) e é empurrada para
// baixo naturalmente quando a página é longa.
// ============================================================

import Image from "next/image";
import { MapPin, Clock, Phone, MessageCircle, Snowflake } from "lucide-react";
import {
  informacoesEmpresa,
  criarLinkWhatsApp,
} from "@/lib/empresa";

// Links rápidos do rodapé
const linksRodape = [
  { rotulo: "Início", destino: "#inicio" },
  { rotulo: "Serviços", destino: "#servicos" },
  { rotulo: "Sobre Nós", destino: "#sobre-nos" },
  { rotulo: "Galeria", destino: "#galeria" },
  { rotulo: "Depoimentos", destino: "#depoimentos" },
  { rotulo: "Contacto", destino: "#contacto" },
];

export function Rodape() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-primario-escuro text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* ---------- Marca e descrição ---------- */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
                <Image
                  src="/imagens/logotipo.png"
                  alt="Logotipo da OGM FRIO"
                  width={40}
                  height={40}
                  className="h-9 w-9 object-contain"
                />
              </div>
              <div>
                <p className="font-titulos text-xl font-extrabold">
                  OGM FRIO
                </p>
                <p className="text-xs text-white/60">
                  {informacoesEmpresa.slogan}
                </p>
              </div>
            </div>
            <p className="mt-5 text-sm text-white/65 leading-relaxed">
              Soluções profissionais em Frio, Climatização e Construção
              Civil. Serviço garantido, orçamento grátis e atendimento 24
              horas em Luanda, Angola.
            </p>
            <div className="mt-5 flex items-center gap-2 text-frescor text-sm font-semibold">
              <Snowflake className="h-4 w-4" />
              Frio · Climatização · Construção
            </div>
          </div>

          {/* ---------- Links rápidos ---------- */}
          <nav aria-label="Links do rodapé">
            <p className="font-titulos font-bold text-white">
              Links rápidos
            </p>
            <ul className="mt-4 grid gap-2.5">
              {linksRodape.map((link) => (
                <li key={link.destino}>
                  <a
                    href={link.destino}
                    className="text-sm text-white/65 hover:text-frescor transition-colors"
                  >
                    {link.rotulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* ---------- Contactos ---------- */}
          <div>
            <p className="font-titulos font-bold text-white">Contactos</p>
            <ul className="mt-4 grid gap-3.5 text-sm text-white/65">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-frescor shrink-0" />
                <span>
                  <a
                    href="tel:+244929491933"
                    className="hover:text-frescor transition-colors"
                  >
                    929 491 933
                  </a>
                  {" / "}
                  <a
                    href="tel:+244951337504"
                    className="hover:text-frescor transition-colors"
                  >
                    951 337 504
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="h-4 w-4 mt-0.5 text-frescor shrink-0" />
                <a
                  href={criarLinkWhatsApp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-frescor transition-colors"
                >
                  WhatsApp: 929 491 933
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-frescor shrink-0" />
                <span>{informacoesEmpresa.localizacao}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-0.5 text-frescor shrink-0" />
                <span>{informacoesEmpresa.horario}</span>
              </li>
            </ul>
          </div>

          {/* ---------- CTA de emergência ---------- */}
          <div>
            <p className="font-titulos font-bold text-white">
              Precisa de ajuda agora?
            </p>
            <p className="mt-4 text-sm text-white/65 leading-relaxed">
              Estamos disponíveis a qualquer hora do dia ou da noite para
              emergências de frio e climatização.
            </p>
            <a
              href={criarLinkWhatsApp(
                "Olá! Tenho uma emergência e preciso da ajuda da OGM FRIO com urgência."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 w-full h-12 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-white font-bold text-sm transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Chamar no WhatsApp
            </a>
            <p className="mt-4 text-xs text-white/45">
              Atendimento 24 horas · 7 dias por semana
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Barra inferior de direitos ---------- */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/50">
            © {anoAtual} OGM FRIO — Todos os direitos reservados.
          </p>
          <p className="text-xs text-white/50">
            Prenda, Luanda - Angola · {informacoesEmpresa.slogan}
          </p>
        </div>
      </div>
    </footer>
  );
}
