"use client";

// ============================================================
// FORMULÁRIO DE ORÇAMENTO: único Client Component da secção de
// contacto (precisa de estado, eventos e de chamar a API).
// Guarda o pedido na base de dados e abre o WhatsApp com a
// mensagem pré-preenchida.
// ============================================================

import { useState } from "react";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SeletorServico } from "@/components/ogm/seletor-servico";
import { useToast } from "@/hooks/use-toast";
import { criarLinkWhatsApp } from "@/lib/empresa";

interface DadosPedido {
  nome: string;
  telefone: string;
  servico: string;
  mensagem: string;
}

// Regista o pedido na base de dados EM SEGUNDO PLANO.
// É "melhor esforço": se falhar (ex.: SQLite indisponível no Vercel),
// nunca afeta o utilizador — o contacto já foi feito via WhatsApp.
async function registarPedidoEmSegundoPlano(dados: DadosPedido) {
  const controlo = new AbortController();
  const limite = setTimeout(() => controlo.abort(), 8000);
  try {
    await fetch("/api/orcamento", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
      keepalive: true,
      signal: controlo.signal,
    });
  } catch (erro) {
    console.warn("Pedido não registado na base de dados (ignorado):", erro);
  } finally {
    clearTimeout(limite);
  }
}

export function FormularioOrcamento() {
  const { toast } = useToast();

  // ---------- Estado do formulário ----------
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [servico, setServico] = useState<string>("");
  const [mensagem, setMensagem] = useState("");
  const [enviado, setEnviado] = useState(false);
  const [tentou, setTentou] = useState(false);
  const [linkWhatsApp, setLinkWhatsApp] = useState("");

  const telefoneValido = telefone.replace(/\D/g, "").length >= 9;

  // ---------- Submissão do pedido de orçamento ----------
  function submeterPedido(evento: React.FormEvent) {
    evento.preventDefault();
    setTentou(true);

    if (!nome.trim() || !telefoneValido || !servico) {
      toast({
        title: "Faltam informações",
        description:
          "Preencha o nome, um telefone válido (9 dígitos) e escolha o serviço.",
        variant: "destructive",
      });
      return;
    }

    const dados: DadosPedido = {
      nome: nome.trim(),
      telefone: telefone.trim(),
      servico,
      mensagem: mensagem.trim(),
    };

    // 1) Abrir o WhatsApp IMEDIATAMENTE (dentro do toque do utilizador,
    //    para o navegador não bloquear) com a mensagem pré-preenchida.
    const textoWhatsApp =
      `Olá! Vi o site da OGM FRIO e quero orçamento para ${dados.servico}.\n\n` +
      `Nome: ${dados.nome}\n` +
      `Telefone: ${dados.telefone}` +
      (dados.mensagem ? `\n\nDetalhes: ${dados.mensagem}` : "");
    const ligacao = criarLinkWhatsApp(textoWhatsApp);
    setLinkWhatsApp(ligacao);

    const janela = window.open(ligacao, "_blank");
    if (janela) {
      janela.opener = null;
    } else {
      // Pop-up bloqueado: navega na mesma aba
      window.location.href = ligacao;
    }

    // 2) Tentar guardar na base de dados sem bloquear nem mostrar erros
    void registarPedidoEmSegundoPlano(dados);

    // 3) Confirmar ao utilizador e limpar o formulário
    setEnviado(true);
    setTentou(false);
    toast({
      title: "A abrir o WhatsApp…",
      description: "O seu pedido já está preenchido. Basta enviar a mensagem.",
    });
    setNome("");
    setTelefone("");
    setServico("");
    setMensagem("");
  }

  return (
    <div className="rounded-3xl bg-white p-7 sm:p-10 shadow-xl ring-1 ring-border">
      <h3 className="font-titulos text-2xl font-bold text-primario">
        Formulário de Pedido de Orçamento
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Depois de enviar, abre automaticamente o WhatsApp com o pedido
        preenchido. Sem compromisso, sem custo.
      </p>

      {enviado ? (
        <div className="mt-8 rounded-2xl bg-frescor/10 p-6 text-center" role="status">
          <CheckCircle2 className="mx-auto h-12 w-12 text-frescor" />
          <p className="mt-3 font-titulos text-lg font-bold text-primario">
            Pedido preparado no WhatsApp!
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Envie a mensagem que abriu no WhatsApp para falar com a nossa
            equipa. Se não abriu, toque no botão abaixo ou ligue para
            929 491 933.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={linkWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-bold text-white hover:bg-[#1EBE5A] transition-colors"
            >
              <MessageCircle className="h-5 w-5" />
              Abrir WhatsApp
            </a>
            <Button
              onClick={() => setEnviado(false)}
              variant="outline"
              className="h-12 border-primario text-primario rounded-full"
            >
              Enviar outro pedido
            </Button>
          </div>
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
            <SeletorServico
              id="campo-servico"
              valor={servico}
              aoAlterar={setServico}
              invalido={tentou && !servico}
            />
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
            className="h-14 rounded-full bg-primario hover:bg-frescor text-white text-base font-bold transition-colors"
          >
            <Send className="mr-2 h-5 w-5" />
            Enviar Pedido de Orçamento
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            Ao enviar, o seu pedido é registado na nossa equipa e abre
            o WhatsApp com a mensagem já preparada. Nunca partilhamos
            os seus dados.
          </p>
        </form>
      )}
    </div>
  );
}
