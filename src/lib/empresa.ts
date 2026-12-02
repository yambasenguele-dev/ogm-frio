// ============================================================
// FICHEIRO CENTRAL DE DADOS DA EMPRESA - OGM FRIO
// Todos os textos, contactos e serviços ficam aqui para que
// seja fácil atualizar o site num único lugar.
// ============================================================

// ---------- Informações gerais da empresa ----------
export const informacoesEmpresa = {
  nome: "OGM FRIO",
  slogan: "Profissionalismo mora em nós",
  descricaoCurta:
    "Soluções profissionais em Frio, Climatização e Construção Civil em Luanda. Atendimento 24 horas, orçamento grátis e serviço garantido.",
  localizacao: "Prenda, Luanda - Angola",
  horario: "Aberto 24 horas",
  // Números de telefone em formato internacional para WhatsApp
  telefone1: "+244 929 491 933",
  telefone2: "+244 951 337 504",
  whatsappPrincipal: "244929491933",
  whatsappSecundario: "244951337504",
  email: "geral@ogmfrio.co.ao",
};

// ---------- Tipos ----------
export interface Servico {
  id: string;
  nome: string;
  categoria: "Frio e Climatização" | "Construção Civil" | "Desinfestação";
  descricaoCurta: string;
  descricaoCompleta: string;
  imagem: string;
  icone: string; // nome do ícone (usado no componente de serviços)
}

// ---------- Lista completa de serviços (sem preços) ----------
export const listaServicos: Servico[] = [
  {
    id: "montagem-ar-condicionado",
    nome: "Montagem de Ar Condicionado",
    categoria: "Frio e Climatização",
    descricaoCurta:
      "Instalação rápida e segura de aparelhos split e outros sistemas, com os melhores materiais do mercado.",
    descricaoCompleta:
      "A nossa equipa realiza a montagem completa do seu ar condicionado: fixação do suporte, ligação elétrica, instalação das tubagens, vácuo no circuito e testes de funcionamento. Trabalhamos com todas as marcas e garantimos uma instalação limpa, silenciosa e eficiente.",
    imagem: "/imagens/instalacao-ar.jpg",
    icone: "ventilador",
  },
  {
    id: "manutencao-ar-condicionado",
    nome: "Manutenção de Ar Condicionado",
    categoria: "Frio e Climatização",
    descricaoCurta:
      "Limpeza profunda, verificação de gás e afinação periódica para prolongar a vida útil do equipamento.",
    descricaoCompleta:
      "A manutenção preventiva regular evita avarias e reduz o consumo de energia. Fazemos limpeza de filtros e serpentina, verificação da pressão do gás, lubrificação de peças móveis e inspeção elétrica completa, sempre com relatório do estado do equipamento.",
    imagem: "/imagens/manutencao-ar.jpg",
    icone: "chave",
  },
  {
    id: "reparacao-ar-condicionado",
    nome: "Reparação de Ar Condicionado",
    categoria: "Frio e Climatização",
    descricaoCurta:
      "Diagnóstico preciso e reparação de avarias: não arrefece, fugas, ruídos, erros eletrónicos e mais.",
    descricaoCompleta:
      "O seu ar condicionado deixou de arrefecer, está a pingar água ou faz ruídos estranhos? Os nossos técnicos diagnosticam a avaria no local e reparam placas eletrónicas, compressores, ventoinhas, fugas de gás e muito mais, com peças de qualidade e garantia de serviço.",
    imagem: "/imagens/reparacao-ar.jpg",
    icone: "ferramentas",
  },
  {
    id: "reparacao-serpentina",
    nome: "Reparação de Serpentina",
    categoria: "Frio e Climatização",
    descricaoCurta:
      "Reparação e substituição de serpentinas com soldadura especializada e teste de estanquidade.",
    descricaoCompleta:
      "A serpentina é o coração do sistema de frio. Reparamos e substituímos serpentinas de ar condicionado, arcas e frigoríficos, incluindo soldadura, carga de gás refrigerante e teste de pressão para garantir o desempenho original do equipamento.",
    imagem: "/imagens/equipa-ar.jpg",
    icone: "espiral",
  },
  {
    id: "reparacao-arcas-frigorificos-freezer",
    nome: "Reparação de Arcas Geleiras, Frigoríficos e Freezer",
    categoria: "Frio e Climatização",
    descricaoCurta:
      "Recuperamos arcas comerciais e domésticas, de forma rápida, para não perder os seus produtos.",
    descricaoCompleta:
      "Especialistas em frio comercial e doméstico: reparamos arcas geleiras, expositores, frigoríficos e freezers de todas as marcas. Termostatos, vedantes, compressores, motores e sistemas de gás - tudo com resposta rápida para a sua empresa não parar.",
    imagem: "/imagens/reparacao-arcas.jpg",
    icone: "frigorifico",
  },
  {
    id: "reparacao-frigorifico",
    nome: "Reparação de Frigorífico",
    categoria: "Frio e Climatização",
    descricaoCurta:
      "Reparação de frigoríficos domésticos com peças originais e garantia no serviço executado.",
    descricaoCompleta:
      "O seu frigorífico não está a gelar ou está a perder água? Fazemos o diagnóstico completo em casa: termostato, resistência, vedantes da porta, drenagem, compressor e circuito de frio. Trabalho limpo, peças de qualidade e garantia real.",
    imagem: "/imagens/reparacao-frigorifico.jpg",
    icone: "frigorifico",
  },
  {
    id: "montagem-sanitaria",
    nome: "Montagem de Sanita, Lavatório, Banheiro e outros",
    categoria: "Construção Civil",
    descricaoCurta:
      "Instalação completa de instalações sanitárias com acabamento impecável e sem fugas.",
    descricaoCompleta:
      "Montamos sanitas, lavatórios, bidés, chuveiros, torneiras e toda a canalização do seu banheiro. Fazemos também instalações novas e remodelações completas, com teste de estanquidade garantido e acabamento que valoriza a sua casa.",
    imagem: "/imagens/instalacao-banheiro.jpg",
    icone: "pingo",
  },
  {
    id: "aplicacao-mosaico",
    nome: "Aplicação de Mosaico",
    categoria: "Construção Civil",
    descricaoCurta:
      "Aplicação de mosaico e azulejo em cozinhas, banheiros e paredes, com alinhamento perfeito.",
    descricaoCompleta:
      "Trabalhamos mosaico e azulejo com traçados alinhados, junta uniforme e rejunte resistente à humidade. Da cozinha ao banheiro, da sala ao exterior, entregamos superfícies niveladas, bonitas e duradouras que transformam o ambiente.",
    imagem: "/imagens/aplicacao-mosaico.jpg",
    icone: "mosaico",
  },
  {
    id: "construcao-civil",
    nome: "Serviço de Construção Civil",
    categoria: "Construção Civil",
    descricaoCurta:
      "Construção, remodelação e acabamentos: alvenaria, reboco, pintura, caixilharia e mais.",
    descricaoCompleta:
      "Da fundação ao acabamento: executamos pequenas e médias obras de construção civil, remodelações, alvenaria, reboco, pintura, telhados e acabamentos gerais. Equipa organizada, prazos respeitados e supervisão de qualidade em todas as fases.",
    imagem: "/imagens/constructor-civil.jpg",
    icone: "martelo",
  },
  {
    id: "desinfestacao-controlo-pragas",
    nome: "Desinfestação e Controlo de Pragas",
    categoria: "Desinfestação",
    descricaoCurta:
      "Eliminação de ratos, baratas, mosquitos, centopeias e outras pragas com produtos certificados.",
    descricaoCompleta:
      "Fazemos desinfestação e controlo de pragas para casas, escritórios, armazéns, restaurantes e outros espaços. Combate eficaz a ratos, baratas, mosquitos, centopeias, formigas e outros insetos, com produtos certificados, seguros e plano de acompanhamento.",
    imagem: "/imagens/desinfestacao.jpg",
    icone: "inseto",
  },
];

// ---------- Diferenciais: por que escolher a OGM FRIO ----------
export const diferenciais = [
  {
    id: "garantia",
    titulo: "Serviço Garantido",
    descricao:
      "Todos os trabalhos têm garantia. Se algo não ficar como prometido, voltamos e corrigimos sem custo adicional.",
    icone: "selo",
  },
  {
    id: "24h",
    titulo: "Atendimento 24 Horas",
    descricao:
      "Avaria de madrugada? Estamos disponíveis 24 horas por dia, 7 dias por semana, para emergências em Luanda.",
    icone: "relogio",
  },
  {
    id: "orcamento-gratis",
    titulo: "Orçamento Grátis",
    descricao:
      "Pedimos as informações, avaliamos o serviço e enviamos o orçamento por WhatsApp sem qualquer compromisso.",
    icone: "documento",
  },
  {
    id: "tecnicos",
    titulo: "Técnicos Experientes",
    descricao:
      "Equipa formada e experiente em frio, climatização e construção civil, com ferramentas profissionais.",
    icone: "equipa",
  },
  {
    id: "rapidez",
    titulo: "Resposta Rápida",
    descricao:
      "Sabemos que o tempo é dinheiro. Respondemos rápido e marcamos a visita com a maior brevidade possível.",
    icone: "foguete",
  },
  {
    id: "preco-justo",
    titulo: "Preço Justo e Transparente",
    descricao:
      "O orçamento é claro e detalhado antes de qualquer trabalho começar. Sem surpresas nem custos escondidos.",
    icone: "moeda",
  },
];

// ---------- Como funciona: 3 passos simples ----------
export const passosComoFunciona = [
  {
    numero: 1,
    titulo: "Contacte-nos",
    descricao:
      "Ligue ou envie mensagem no WhatsApp com o serviço de que precisa. Estamos disponíveis 24 horas.",
  },
  {
    numero: 2,
    titulo: "Receba o Orçamento Grátis",
    descricao:
      "Avaliamos o seu pedido e enviamos um orçamento claro e sem compromisso, diretamente no seu WhatsApp.",
  },
  {
    numero: 3,
    titulo: "Serviço Executado e Garantido",
    descricao:
      "A nossa equipa chega no horário combinado, executa com profissionalismo e garante o resultado final.",
  },
];

// ---------- Contadores animados ----------
export const dadosContadores = [
  { valor: 850, sufixo: "+", rotulo: "Serviços Realizados" },
  { valor: 600, sufixo: "+", rotulo: "Clientes Satisfeitos" },
  { valor: 24, sufixo: "h", rotulo: "Atendimento por Dia" },
  { valor: 5, sufixo: "+", rotulo: "Anos de Experiência" },
];

// ---------- Depoimentos de clientes ----------
export const depoimentos = [
  {
    id: 1,
    nome: "António Cardoso",
    local: "Miramar, Luanda",
    texto:
      "Instalaram dois ar condicionados na minha casa com muito profissionalismo. Trabalho limpo, rápido e o pessoal é muito cordato. Recomendo sem pensar duas vezes.",
    servico: "Montagem de Ar Condicionado",
  },
  {
    id: 2,
    nome: "Teresa Domingos",
    local: "Prenda, Luanda",
    texto:
      "A minha arca geleira avariou num sábado e eles atenderam de imediato, mesmo fim de semana. Chegaram no dia seguinte e resolveram. Serviço de confiança.",
    servico: "Reparação de Arcas Geleiras",
  },
  {
    id: 3,
    nome: "Eng. Paulo Ferreira",
    local: "Ingombota, Luanda",
    texto:
      "Contratei a OGM FRIO para a manutenção dos ar condicionados do nosso escritório. Equipa organizada, orçamento claro e execução excelente. Já é a nossa empresa de confiança.",
    servico: "Manutenção de Ar Condicionado",
  },
  {
    id: 4,
    nome: "Marta Kiala",
    local: "Cazenga, Luanda",
    texto:
      "Fizeram o mosaico da minha cozinha e a remodelação do banheiro. O acabamento ficou lindo, tudo alinhado e sem desperdício de material. Muito obrigada pela dedicação.",
    servico: "Aplicação de Mosaico",
  },
  {
    id: 5,
    nome: "José Neves",
    local: "Talatona, Luanda",
    texto:
      "Tivemos um problema de baratas no restaurante e o tratamento de desinfestação resolveu de vez. Fazem agora acompanhamento mensal. Profissionais de verdade.",
    servico: "Desinfestação e Controlo de Pragas",
  },
  {
    id: 6,
    nome: "Ana Paula Silva",
    local: "Maianga, Luanda",
    texto:
      "O frigorífico não gelava e pensei que tinha de comprar outro. Repararam no mesmo dia com garantia. Preço justo e atendimento nota dez.",
    servico: "Reparação de Frigorífico",
  },
];

// ---------- Galeria de trabalhos realizados ----------
export const galeriaTrabalhos = [
  {
    src: "/imagens/instalacao-ar.jpg",
    titulo: "Instalação de Ar Condicionado Split",
    categoria: "Frio e Climatização",
  },
  {
    src: "/imagens/manutencao-ar.jpg",
    titulo: "Manutenção de Unidade Condensadora",
    categoria: "Frio e Climatização",
  },
  {
    src: "/imagens/reparacao-frigorifico.jpg",
    titulo: "Reparação de Frigorífico Doméstico",
    categoria: "Frio e Climatização",
  },
  {
    src: "/imagens/reparacao-arcas.jpg",
    titulo: "Reparação de Arca Geleira Comercial",
    categoria: "Frio e Climatização",
  },
  {
    src: "/imagens/aplicacao-mosaico.jpg",
    titulo: "Aplicação de Mosaico em Cozinha",
    categoria: "Construção Civil",
  },
  {
    src: "/imagens/instalacao-banheiro.jpg",
    titulo: "Montagem de Instalação Sanitária",
    categoria: "Construção Civil",
  },
  {
    src: "/imagens/constructor-civil.jpg",
    titulo: "Acabamentos de Construção Civil",
    categoria: "Construção Civil",
  },
  {
    src: "/imagens/controlo-pragas.jpg",
    titulo: "Desinfestação Profissional de Espaço",
    categoria: "Desinfestação",
  },
];

// ============================================================
// FUNÇÕES AUXILIARES
// ============================================================

/**
 * Cria um link de WhatsApp com mensagem pré-preenchida.
 * Exemplo de uso: criarLinkWhatsApp("Olá, quero orçamento para Montagem de Ar Condicionado")
 */
export function criarLinkWhatsApp(
  mensagem?: string,
  numero?: string
): string {
  const numeroFinal = numero ?? informacoesEmpresa.whatsappPrincipal;
  const mensagemFinal =
    mensagem ??
    "Olá! Vi o site da OGM FRIO e gostaria de pedir um orçamento.";
  return `https://wa.me/${numeroFinal}?text=${encodeURIComponent(mensagemFinal)}`;
}

/**
 * Cria a mensagem contextual de orçamento para um serviço específico.
 */
export function mensagemOrcamentoServico(nomeServico: string): string {
  return `Olá! Vi o site da OGM FRIO e quero orçamento para ${nomeServico}. Aguardo a vossa resposta, obrigado.`;
}
