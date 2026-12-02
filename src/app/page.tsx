// ============================================================
// PÁGINA PRINCIPAL DO SITE DA OGM FRIO
// Reúne todas as secções: Hero, Serviços, Diferenciais,
// Como funciona, Galeria, Depoimentos, Sobre nós, Contacto
// e inclui o Schema.org LocalBusiness para SEO forte
// ============================================================

import { Cabecalho } from "@/components/ogm/cabecalho";
import { Hero } from "@/components/ogm/hero";
import { Servicos } from "@/components/ogm/servicos";
import { PorqueEscolher } from "@/components/ogm/porque-escolher";
import { Galeria } from "@/components/ogm/galeria";
import { Depoimentos } from "@/components/ogm/depoimentos";
import { SobreNos } from "@/components/ogm/sobre-nos";
import { Contacto } from "@/components/ogm/contacto";
import { CtaFinal } from "@/components/ogm/cta-final";
import { Rodape } from "@/components/ogm/rodape";
import { BotaoFlutuanteWhatsApp } from "@/components/ogm/botao-flutuante-whatsapp";

// ---------- Schema.org: dados estruturados LocalBusiness ----------
const dadosEstruturados = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.ogmfrio.co.ao/#empresa",
  name: "OGM FRIO",
  slogan: "Profissionalismo mora em nós",
  description:
    "Soluções profissionais em Frio, Climatização e Construção Civil em Luanda, Angola. Montagem, manutenção e reparação de ar condicionado, frigoríficos, arcas geleiras e freezers, montagem de sanitas e lavatórios, aplicação de mosaico, construção civil, desinfestação e controlo de pragas. Abertos 24 horas.",
  url: "https://www.ogmfrio.co.ao",
  telephone: "+244929491933",
  image: "https://www.ogmfrio.co.ao/imagens/logotipo.png",
  logo: "https://www.ogmfrio.co.ao/imagens/logotipo.png",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Prenda",
    addressLocality: "Luanda",
    addressCountry: "AO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -8.8179,
    longitude: 13.2452,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  areaServed: {
    "@type": "City",
    name: "Luanda",
  },
  knowsAbout: [
    "Montagem de Ar Condicionado",
    "Manutenção de Ar Condicionado",
    "Reparação de Ar Condicionado",
    "Reparação de Serpentina",
    "Reparação de Arcas Geleiras",
    "Reparação de Frigoríficos e Freezers",
    "Montagem de Sanita e Lavatório",
    "Aplicação de Mosaico",
    "Construção Civil",
    "Desinfestação e Controlo de Pragas",
  ],
};

export default function PaginaInicial() {
  return (
    // Wrapper raiz: garante o rodapé sempre ao fundo (sticky footer)
    <div className="min-h-screen flex flex-col bg-white">
      {/* Dados estruturados para SEO (Schema LocalBusiness) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados) }}
      />

      <Cabecalho />

      <main className="flex-1">
        <Hero />
        <Servicos />
        <PorqueEscolher />
        <Galeria />
        <Depoimentos />
        <SobreNos />
        <Contacto />
        <CtaFinal />
      </main>

      <Rodape />

      {/* Botão flutuante de WhatsApp sempre visível */}
      <BotaoFlutuanteWhatsApp />
    </div>
  );
}
