"use client";

// ============================================================
// CONTACTO: formulário de pedido de orçamento que guarda o
// pedido na base de dados e abre o WhatsApp com a mensagem
// pré-preenchida, além dos contactos diretos e localização
// ============================================================

import { useState } from "react";
import { MapPin, Clock, Phone, Send, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  informacoesEmpresa,
  listaServicos,
  criarLinkWhatsApp,
} from "@/lib/empresa";
import { RevelarScroll } from "@/components/ogm/revelar-scroll";

export function Contacto() {
  const { toast } = useToast();

  // ---------- Estado do formulário ----------
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [servico, setServico] = useState<string>("");
  const [mensagem, setMensagem] = useState("");
  const [aEnviar, setAEnviar] = useState(false);
  const [enviado, setEnviado] = useState(false);

  // ---------- Submissão do pedido de orçamento ----------
  async function submeterPedido(evento: React.FormEvent) {
    evento.preventDefault();

    if (!nome.trim() || !telefone.trim() || !servico) {
      toast({
        title: "Faltam informações",
        description:
          "Preencha o nome, o telefone e escolha o serviço para continuar.",
        variant: "destructive",
      });
      return;
    }

    setAEnviar(true);

    try {
      // 1) Guardar o pedido na base de dados da empresa
      const resposta = await fetch("/api/orcamento", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome.trim(),
          telefone: telefone.trim(),
          servico,
          mensagem: mensagem.trim(),
        }),
      });

      if (!resposta.ok) {
        throw new Error("Falha ao registar o pedido");
      }

      // 2) Abrir o WhatsApp com a mensagem pré-preenchida e contextual
      const textoWhatsApp =
        `Olá! Vi o site da OGM FRIO e quero orçamento para ${servico}.\n\n` +
        `Nome: ${nome.trim()}\n` +
        `Telefone: ${telefone.trim()}` +
        (mensagem.trim() ? `\n\nDetalhes: ${mensagem.trim()}` : "");

      window.open(criarLinkWhatsApp(textoWhatsApp), "_blank");

      // 3) Confirmar ao utilizador
      setEnviado(true);
      toast({
        title: "Pedido enviado com sucesso!",
        description:
          "Abrimos o WhatsApp para confirmar o seu pedido. Respondemos o mais rápido possível.",
      });

      // Limpar o formulário após o envio
      setNome("");
      setTelefone("");
      setServico("");
      setMensagem("");
    } catch (erro) {
      console.error("Erro ao submeter o pedido:", erro);
      toast({
        title: "Não foi possível enviar",
        description:
          "Verifique a sua ligação à internet e tente novamente, ou contacte-nos diretamente pelo 929 491 933.",
        variant: "destructive",
      });
    } finally {
      setAEnviar(false);
    }
  }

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
            <div className="rounded-3xl bg-white p-7 sm:p-10 shadow-xl ring-1 ring-border">
              <h3 className="font-titulos text-2xl font-bold text-primario">
                Formulário de Pedido de Orçamento
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Depois de enviar, abre automaticamente o WhatsApp com o pedido
                preenchido. Sem compromisso, sem custo.
              </p>

              {enviado ? (
                <div className="mt-8 rounded-2xl bg-frescor/10 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-frescor" />
                  <p className="mt-3 font-titulos text-lg font-bold text-primario">
                    Pedido registado com sucesso!
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Se o WhatsApp não abriu automaticamente, contacte-nos pelo
                    número 929 491 933.
                  </p>
                  <Button
                    onClick={() => setEnviado(false)}
                    variant="outline"
                    className="mt-5 border-primario text-primario rounded-full"
                  >
                    Enviar outro pedido
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={submeterPedido}
                  className="mt-8 grid gap-5"
                  noValidate
                >
                  {/* Nome do cliente */}
                  <div className="grid gap-2">
                    <Label htmlFor="campo-nome">Nome completo *</Label>
                    <Input
                      id="campo-nome"
                      name="nome"
                      placeholder="Ex.: João Domingos"
                      value={nome}
                      onChange={(evento) => setNome(evento.target.value)}
                      className="h-12 rounded-xl"
                      required
                    />
                  </div>

                  {/* Telefone do cliente */}
                  <div className="grid gap-2">
                    <Label htmlFor="campo-telefone">Telefone / WhatsApp *</Label>
                    <Input
                      id="campo-telefone"
                      name="telefone"
                      type="tel"
                      inputMode="tel"
                      placeholder="Ex.: 9XX XXX XXX"
                      value={telefone}
                      onChange={(evento) => setTelefone(evento.target.value)}
                      className="h-12 rounded-xl"
                      required
                    />
                  </div>

                  {/* Escolha do serviço */}
                  <div className="grid gap-2">
                    <Label htmlFor="campo-servico">Serviço pretendido *</Label>
                    <Select value={servico} onValueChange={setServico}>
                      <SelectTrigger
                        id="campo-servico"
                        className="h-12 rounded-xl"
                        aria-label="Escolher o serviço pretendido"
                      >
                        <SelectValue placeholder="Escolha o serviço..." />
                      </SelectTrigger>
                      <SelectContent className="rolagem-elegante">
                        {listaServicos.map((item) => (
                          <SelectItem key={item.id} value={item.nome}>
                            {item.nome}
                          </SelectItem>
                        ))}
                        <SelectItem value="Outro serviço">
                          Outro serviço (explicar em detalhes)
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Mensagem opcional */}
                  <div className="grid gap-2">
                    <Label htmlFor="campo-mensagem">
                      Detalhes do pedido (opcional)
                    </Label>
                    <Textarea
                      id="campo-mensagem"
                      name="mensagem"
                      placeholder="Descreva o problema ou o que precisa. Ex.: 'Aparelho de 12.000 BTU, quart 1, no Prenda'..."
                      value={mensagem}
                      onChange={(evento) => setMensagem(evento.target.value)}
                      className="min-h-28 rounded-xl"
                    />
                  </div>

                  {/* Botão de envio */}
                  <Button
                    type="submit"
                    disabled={aEnviar}
                    className="h-14 rounded-full bg-primario hover:bg-frescor text-white text-base font-bold transition-colors disabled:opacity-70"
                  >
                    {aEnviar ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        A enviar pedido...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Enviar Pedido de Orçamento
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Ao enviar, o seu pedido é registado na nossa equipa e abre
                    o WhatsApp com a mensagem já preparada. Nunca partilhamos
                    os seus dados.
                  </p>
                </form>
              )}
            </div>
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
