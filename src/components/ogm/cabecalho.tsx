"use client";

// ============================================================
// CABEÇALHO: logotipo, menu de navegação responsivo com
// efeito de fundo ao rolar a página
// ============================================================

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, Phone, Snowflake, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { informacoesEmpresa, criarLinkWhatsApp } from "@/lib/empresa";

// Itens do menu de navegação (âncoras internas da página)
const itensMenu = [
  { rotulo: "Início", destino: "#inicio" },
  { rotulo: "Serviços", destino: "#servicos" },
  { rotulo: "Sobre Nós", destino: "#sobre-nos" },
  { rotulo: "Galeria", destino: "#galeria" },
  { rotulo: "Contacto", destino: "#contacto" },
];

export function Cabecalho() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [rolouPagina, setRolouPagina] = useState(false);
  const [alturaCabecalho, setAlturaCabecalho] = useState(0);
  const referenciaCabecalho = useRef<HTMLElement>(null);

  // Com o menu aberto o cabeçalho fica sempre sólido (legível sobre o menu branco)
  const solido = rolouPagina || menuAberto;

  // Deteção da rolagem para tornar o cabeçalho sólido
  useEffect(function aoRolar() {
    function verificarRolagem() {
      setRolouPagina(window.scrollY > 24);
    }
    verificarRolagem();
    window.addEventListener("scroll", verificarRolagem, { passive: true });
    return function limpar() {
      window.removeEventListener("scroll", verificarRolagem);
    };
  }, []);

  // Impede a rolagem do fundo quando o menu móvel está aberto
  useEffect(function travarRolagem() {
    document.body.style.overflow = menuAberto ? "hidden" : "";
    return function limpar() {
      document.body.style.overflow = "";
    };
  }, [menuAberto]);


  // Mede a altura real do cabeçalho (muda ao rolar), sem valores "mágicos"
  useEffect(function medirCabecalho() {
    const elemento = referenciaCabecalho.current;
    if (!elemento) return;
    const medir = () => setAlturaCabecalho(elemento.offsetHeight);
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(elemento);
    return function limpar() {
      observador.disconnect();
    };
  }, []);

  // Esc fecha o menu; ao passar para desktop o menu móvel fecha
  useEffect(
    function fecharMenuComTeclaOuResize() {
      if (!menuAberto) return;
      const aoTeclar = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMenuAberto(false);
      };
      const aoRedimensionar = () => {
        if (window.innerWidth >= 1024) setMenuAberto(false);
      };
      window.addEventListener("keydown", aoTeclar);
      window.addEventListener("resize", aoRedimensionar);
      return function limpar() {
        window.removeEventListener("keydown", aoTeclar);
        window.removeEventListener("resize", aoRedimensionar);
      };
    },
    [menuAberto]
  );

  const fecharMenu = () => setMenuAberto(false);

  return (
    <>
    <header
      ref={referenciaCabecalho}
      className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
        solido
          ? "bg-white/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* ---------- Logotipo ---------- */}
          <a
            href="#inicio"
            className="flex items-center gap-3 group"
            aria-label="OGM FRIO - Ir para o início"
          >
            <div
              className={`relative flex h-12 w-12 items-center justify-center rounded-xl overflow-hidden shadow-lg transition-transform group-hover:scale-105 ${
                solido
                  ? "bg-primario"
                  : "bg-white/15 backdrop-blur-sm ring-1 ring-white/25"
              }`}
            >
              <Image
                src="/imagens/logotipo.png"
                alt="Logotipo da OGM FRIO"
                width={48}
                height={48}
                className="h-10 w-10 object-contain"
              />
            </div>
            <div className="leading-tight">
              <span
                className={`block font-titulos text-xl font-extrabold tracking-tight ${
                  solido ? "text-primario" : "text-white"
                }`}
              >
                OGM FRIO
              </span>
              <span
                className={`block text-[11px] font-medium ${
                  solido ? "text-frescor-escuro" : "text-white/80"
                }`}
              >
                {informacoesEmpresa.slogan}
              </span>
            </div>
          </a>

          {/* ---------- Navegação para computador ---------- */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Menu principal"
          >
            {itensMenu.map((item) => (
              <a
                key={item.destino}
                href={item.destino}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  solido
                    ? "text-primario hover:bg-gelo"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {item.rotulo}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {/* ---------- Botão de ligação ---------- */}
            <a
              href={`tel:${informacoesEmpresa.telefone1.replace(/\s/g, "")}`}
              className={`hidden xl:flex items-center gap-2 text-sm font-semibold px-3 py-2 rounded-full transition-colors ${
                solido
                  ? "text-primario hover:bg-gelo"
                  : "text-white hover:bg-white/10"
              }`}
            >
              <Phone className="h-4 w-4" />
              929 491 933
            </a>

            {/* ---------- Botão de orçamento no WhatsApp ---------- */}
            <a
              href={criarLinkWhatsApp()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="sm"
                className="bg-[#25D366] hover:bg-[#1EBE5A] text-white font-semibold rounded-full px-5 h-10 shadow-lg shadow-[#25D366]/30 hover:scale-[1.03] transition-transform"
              >
                Pedir Orçamento
              </Button>
            </a>
          </div>

          {/* ---------- Botão do menu móvel ---------- */}
          <button
            type="button"
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            className={`lg:hidden flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
              solido
                ? "text-primario bg-gelo hover:bg-gelo-escuro"
                : "text-white bg-white/10 hover:bg-white/20"
            }`}
          >
            {menuAberto ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

    </header>
      {/* ---------- Menu móvel de ecrã completo ---------- */}
      {menuAberto && (
        <div
          className="lg:hidden fixed inset-x-0 bottom-0 z-50 bg-white overflow-y-auto overscroll-contain"
          style={{ top: alturaCabecalho }}
        >
          <nav className="px-6 py-8 flex flex-col gap-2" aria-label="Menu móvel">
            {itensMenu.map((item) => (
              <a
                key={item.destino}
                href={item.destino}
                onClick={fecharMenu}
                className="flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-semibold text-primario bg-gelo hover:bg-gelo-escuro transition-colors"
              >
                {item.rotulo}
                <Snowflake className="h-5 w-5 text-frescor" />
              </a>
            ))}

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={criarLinkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
                onClick={fecharMenu}
              >
                <Button className="w-full h-12 bg-[#25D366] hover:bg-[#1EBE5A] text-white font-semibold rounded-full">
                  Pedir Orçamento no WhatsApp
                </Button>
              </a>
              <a
                href={`tel:${informacoesEmpresa.telefone1.replace(/\s/g, "")}`}
                onClick={fecharMenu}
              >
                <Button
                  variant="outline"
                  className="w-full h-12 border-primario text-primario font-semibold rounded-full"
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Ligar: 929 491 933
                </Button>
              </a>
            </div>

            <p className="mt-8 text-center text-sm text-muted-foreground">
              {informacoesEmpresa.localizacao} · {informacoesEmpresa.horario}
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
