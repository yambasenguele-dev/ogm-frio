"use client";

// ============================================================
// FORMULÁRIO DE ORÇAMENTO: único Client Component da secção de
// contacto (precisa de estado, eventos e de chamar a API).
// Guarda o pedido na base de dados e abre o WhatsApp com a
// mensagem pré-preenchida.
// ============================================================

import { useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";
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
import { listaServicos, criarLinkWhatsApp } from "@/lib/empresa";

export function FormularioOrcamento() {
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
  );
}
