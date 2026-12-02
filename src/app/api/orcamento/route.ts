// ============================================================
// API: /api/orcamento
// Recebe os pedidos de orçamento do formulário do site e
// guarda-os na base de dados para a equipa comercial da
// OGM FRIO poder contactar o cliente depois.
// ============================================================

import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

// ---------- Validação dos dados recebidos ----------
const esquemaPedidoOrcamento = z.object({
  nome: z.string().trim().min(2, "Nome muito curto").max(120),
  telefone: z.string().trim().min(9, "Telefone inválido").max(20),
  servico: z.string().trim().min(2, "Serviço inválido").max(160),
  mensagem: z.string().trim().max(1200).optional().nullable(),
});

export async function POST(pedido: Request) {
  try {
    const corpo = await pedido.json();

    // Validar e limpar os dados recebidos
    const resultado = esquemaPedidoOrcamento.safeParse(corpo);
    if (!resultado.success) {
      return NextResponse.json(
        {
          sucesso: false,
          erro: "Dados inválidos. Verifique o nome, telefone e serviço.",
          detalhes: resultado.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const dados = resultado.data;

    // Guardar o pedido na base de dados
    const pedidoGuardado = await db.pedidoOrcamento.create({
      data: {
        nome: dados.nome,
        telefone: dados.telefone,
        servico: dados.servico,
        mensagem: dados.mensagem ?? null,
        origem: "site",
      },
    });

    return NextResponse.json(
      {
        sucesso: true,
        mensagem:
          "Pedido de orçamento registado com sucesso. A equipa OGM FRIO entrará em contacto.",
        idPedido: pedidoGuardado.id,
      },
      { status: 201 }
    );
  } catch (erro) {
    console.error("Erro ao registar pedido de orçamento:", erro);
    return NextResponse.json(
      {
        sucesso: false,
        erro: "Erro interno ao registar o pedido. Tente novamente.",
      },
      { status: 500 }
    );
  }
}
