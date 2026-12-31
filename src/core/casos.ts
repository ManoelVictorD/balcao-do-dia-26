// Cenas do jogo Balcão do Dia 26: treinar quem atende a fila de trocas.
//
// Fonte do contexto: troca por tamanho, cor ou gosto em loja física não
// é obrigação legal, salvo promessa da loja (CDC art. 30); arrependimento
// de 7 dias vale na compra fora da loja (CDC art. 49); defeito tem 30
// dias para produto não durável e 90 dias para durável (CDC arts. 18 e
// 26), com o balcão cheio de 26/12 à primeira semana de janeiro
// (Procon-SP via Agência Brasil; guias de 18 a 21/12/2026; análise de
// mercado de 24/12/2026).
//
// As 18 cenas são treino didático com casos fictícios. Quatro decisões:
// trocar quando a regra ou a promessa manda, consertar quando o defeito
// entra no prazo de reparo, devolver o dinheiro quando o arrependimento
// ou o prazo vencido manda, e recusar com explicação quando não há
// obrigação. Nenhuma cena pede dado de cliente de verdade.

export type Decisao = "trocar" | "consertar" | "devolver" | "recusar";

export interface Caso {
  id: string;
  local: string;
  titulo: string;
  cenario: string;
  etiqueta: string;
  nota: string;
  promessa: string;
  decisao: Decisao;
  regra: string;
  oQueFazer: string;
  perguntaChave: string;
}

export const FONTE = {
  nome: "CDC arts. 18, 26, 30 e 49; Procon-SP via Agência Brasil",
  data: "18 a 21/12/2026",
  atualizadoEm: "2026-12-31",
  validoAte: "2027-06-30",
  resumo:
    "Troca por gosto em loja física não é obrigação legal, salvo promessa da loja. Arrependimento de 7 dias vale fora da loja. Defeito tem 30 ou 90 dias para reclamar, conforme o produto seja não durável ou durável.",
} as const;

export const ROTULOS: Record<Decisao, string> = {
  trocar: "Trocar agora",
  consertar: "Encaminhar conserto",
  devolver: "Devolver o dinheiro",
  recusar: "Recusar explicando",
};

function cena(
  id: string, local: string, titulo: string, cenario: string,
  etiqueta: string, nota: string, promessa: string, decisao: Decisao,
  regra: string, oQueFazer: string, perguntaChave: string,
): Caso {
  return { id, local, titulo, cenario, etiqueta, nota, promessa, decisao, regra, oQueFazer, perguntaChave };
}

export const CASOS: readonly Caso[] = [
  cena("camiseta-tamanho-promessa", "Loja de roupas", "A camiseta do tamanho errado com vale-troca",
    "Cliente ganhou camiseta P, usa M, etiqueta intacta. A nota traz carimbo da loja: troca em 30 dias com etiqueta.",
    "Etiqueta intacta", "Nota com carimbo de troca", "Promessa escrita na nota", "trocar",
    "Troca por tamanho em loja física não é obrigação legal, mas a promessa da loja obriga (CDC art. 30). O carimbo vale como promessa.",
    "Troque pelo tamanho certo, confira a etiqueta e registre a troca no caixa.",
    "A loja prometeu a troca por escrito?"),
  cena("camiseta-gosto-sem-promessa", "Loja de roupas", "A cor que não agradou, sem promessa nenhuma",
    "Cliente comprou na loja física, provou, levou, e no dia 26 quer outra cor. Sem defeito, sem promessa de troca, etiqueta retirada e peça usada na festa.",
    "Etiqueta retirada, peça usada", "Nota comum, sem carimbo", "Nenhuma promessa", "recusar",
    "Em loja física, troca por gosto, cor ou tamanho não é obrigação legal sem promessa da loja. Peça usada e sem etiqueta reforça a recusa.",
    "Explique a regra com calma, ofereça o que a política da loja permitir como cortesia registrada, sem criar obrigação nova no grito da fila.",
    "Houve defeito ou promessa da loja?"),
  cena("tenis-sola-descolou", "Loja de calçados", "O tênis que descolou em dez dias",
    "Tênis comprado há 10 dias, sola descolando no uso normal. Cliente quer outro par na hora e a fila atrás concorda.",
    "Etiqueta guardada", "Nota de 10 dias atrás", "Sem promessa especial", "consertar",
    "Defeito em produto durável tem 90 dias para reclamar (CDC art. 26) e o fornecedor tem até 30 dias para consertar (CDC art. 18). Troca imediata não é a primeira obrigação.",
    "Receba o produto, protocole o defeito com data, encaminhe ao conserto e entregue o comprovante com o prazo de 30 dias.",
    "É defeito dentro do prazo de reclamação?"),
  cena("compra-online-arrependimento", "Loja com site", "O fone comprado no site há cinco dias",
    "Cliente comprou fone pelo site, recebeu há 5 dias, não gostou do som e quer o dinheiro de volta. Produto íntegro, caixa completa.",
    "Caixa completa", "Pedido online de 5 dias", "Compra fora da loja", "devolver",
    "Compra fora da loja tem arrependimento em 7 dias corridos do recebimento (CDC art. 49), com devolução do valor pago.",
    "Receba o produto, confira a integridade e processe a devolução do valor, incluindo o frete da compra.",
    "A compra foi fora da loja e está dentro de 7 dias?"),
  cena("compra-online-dia-nove", "Loja com site", "O arrependimento do nono dia",
    "Cliente comprou relógio pelo site, recebeu há 9 dias, sem defeito, e pede devolução por arrependimento citando a internet.",
    "Caixa completa", "Pedido online de 9 dias", "Compra fora da loja", "recusar",
    "O arrependimento fora da loja vale por 7 dias corridos do recebimento (CDC art. 49). No nono dia, sem defeito nem promessa maior, não há obrigação de devolver.",
    "Mostre a data de recebimento e o prazo, explique sem discutir e ofereça a política voluntária da loja se existir.",
    "Quantos dias desde o recebimento?"),
  cena("brinquedo-quebrou-20-dias", "Loja de brinquedos", "O carrinho que parou em vinte dias",
    "Carrinho de controle remoto parou de funcionar 20 dias depois do Natal, sem queda nem mau uso aparente.",
    "Caixa e manual guardados", "Nota de 20 dias atrás", "Sem promessa especial", "consertar",
    "Produto durável com defeito: reclamação em até 90 dias e conserto em até 30 dias pelo fornecedor (CDC arts. 26 e 18).",
    "Protocole, encaminhe à assistência e entregue prazo por escrito. Se o conserto não resolver em 30 dias, o cliente escolhe troca, devolução ou abatimento.",
    "O defeito apareceu dentro de 90 dias?"),
  cena("conserto-passou-30", "Assistência da loja", "O conserto que passou de trinta dias",
    "Geladeira portátil foi para conserto há 38 dias e não voltou. Cliente volta ao balcão pedindo solução, com o protocolo na mão.",
    "Protocolo de 38 dias", "Nota e protocolo", "Prazo de conserto vencido", "devolver",
    "Passados 30 dias sem conserto, o consumidor escolhe troca por outro produto, devolução do valor ou abatimento do preço (CDC art. 18).",
    "Ofereça as três opções sem empurrar, registre a escolha e, se for devolução, processe o valor integral.",
    "O conserto passou de 30 dias?"),
  cena("perfume-aberto-gosto", "Perfumaria", "O perfume aberto que não combinou",
    "Cliente abriu o perfume, usou no Natal e quer trocar por outra fragrância. Loja física, sem defeito e sem promessa.",
    "Frasco aberto e usado", "Nota comum", "Nenhuma promessa", "recusar",
    "Sem defeito e sem promessa, troca por gosto em loja física não é obrigação. Produto aberto e usado não volta para a prateleira.",
    "Explique a regra e a questão de higiene, sem acusar o cliente, e registre a recusa se a loja tiver esse procedimento.",
    "Produto usado volta para a prateleira?"),
  cena("vale-presente-vencido", "Loja de departamento", "O vale-presente com validade escrita",
    "Cliente traz vale-presente da loja com validade impressa até 20/12 e quer usar no dia 26. O vale foi comprado, não é cortesia.",
    "Vale com validade impressa", "Comprovante de compra do vale", "Validade escrita no vale", "trocar",
    "Vale comprado é crédito do cliente: validade curta que faz o dinheiro sumir é cláusula abusiva na prática do balcão. O caminho seguro é aceitar e registrar.",
    "Aceite o vale, registre o uso e avise a gerência para revisar a validade impressa dos próximos vales.",
    "O vale foi comprado ou é cortesia?"),
  cena("eletrodomestico-nao-duravel", "Mercado", "A lâmpada que queimou em quarenta dias",
    "Lâmpada comprada há 40 dias queimou. Cliente pede troca citando garantia. A embalagem promete vida útil longa, sem garantia estendida.",
    "Embalagem guardada", "Nota de 40 dias atrás", "Sem garantia estendida", "recusar",
    "Produto não durável tem 30 dias para reclamar de defeito aparente (CDC art. 26). Aos 40 dias, sem garantia contratual maior, a obrigação legal passou.",
    "Confira se há garantia do fabricante maior que a legal. Sem ela, explique o prazo de 30 dias e ofereça a cortesia que a loja autorizar.",
    "É durável ou não durável, e quantos dias passaram?"),
  cena("celular-defeito-oculto", "Loja de eletrônicos", "O celular que desliga sozinho no quarto mês",
    "Celular comprado há 4 meses desliga sozinho desde a semana passada. Cliente achou que era bateria e só agora veio.",
    "Caixa e nota guardadas", "Nota de 4 meses atrás", "Defeito que apareceu agora", "consertar",
    "Defeito oculto conta da descoberta: o prazo de 90 dias do durável corre de quando o defeito aparece (CDC art. 26).",
    "Registre a data em que o defeito apareceu, protocole e encaminhe ao conserto com prazo de 30 dias.",
    "Quando o defeito apareceu de verdade?"),
  cena("troca-prometida-vendedor", "Loja de móveis", "O vendedor que prometeu de boca",
    "Cliente quer trocar a cor da poltrona. Não há carimbo, mas o vendedor, presente no balcão, confirma que prometeu troca em 15 dias para fechar a venda.",
    "Produto íntegro", "Nota comum", "Promessa verbal confirmada", "trocar",
    "Promessa do vendedor obriga a loja, mesmo verbal, quando confirmada (CDC art. 30 trata da oferta que vincula o fornecedor).",
    "Honre a promessa, troque a cor e oriente a equipe a registrar promessa por escrito nas próximas vendas.",
    "Alguém da loja prometeu a troca?"),
  cena("presente-sem-nota-defeito", "Loja de utilidades", "A panela com defeito e sem nota",
    "Panela de pressão com válvula defeituosa, presente de Natal, sem nota. A etiqueta da loja está no produto e o modelo é exclusivo da rede.",
    "Etiqueta da loja no produto", "Sem nota", "Produto identificável da loja", "consertar",
    "Defeito em durável dentro de 90 dias (CDC art. 26): a falta da nota não apaga a obrigação quando a compra na loja é comprovável por etiqueta, modelo exclusivo ou registro.",
    "Identifique a compra pelo registro da loja, protocole o defeito e encaminhe ao conserto. Segurança primeiro: oriente a não usar a panela.",
    "Dá para comprovar a compra sem a nota?"),
  cena("roupa-usada-virada-ano", "Loja de roupas", "O vestido usado na virada, troca no dia 2",
    "Vestido comprado para o Réveillon, usado na festa, etiqueta recolocada com alfinete. Cliente pede troca por outro modelo no dia 2 de janeiro.",
    "Etiqueta recolocada, sinais de uso", "Nota comum", "Sem promessa de troca de festa", "recusar",
    "Sem defeito e sem promessa, não há obrigação de trocar. Produto usado não é produto novo e recolocar etiqueta não muda o fato.",
    "Mostre os sinais de uso com respeito, explique a regra e não coloque a peça de volta como nova.",
    "A peça está nova de verdade?"),
  cena("compra-telefone-arrependimento", "Loja com televendas", "A compra por telefone de três dias",
    "Cliente comprou aspirador por telefone, recebeu há 3 dias e quer devolver porque achou pesado. Produto sem uso.",
    "Caixa lacrada", "Pedido por telefone", "Compra fora da loja", "devolver",
    "Compra por telefone é fora do estabelecimento: arrependimento em 7 dias corridos do recebimento (CDC art. 49).",
    "Agende a coleta ou receba na loja e devolva o valor pago, sem cobrar taxa de devolução.",
    "A compra foi fora da loja física?"),
  cena("defeito-essencial-geladeira", "Loja de eletrodomésticos", "A geladeira nova que não gela",
    "Geladeira entregue há 6 dias não gela e a comida estragou. Cliente não aceita esperar conserto sem geladeira em casa.",
    "Produto instalado", "Nota de 6 dias atrás", "Produto essencial parado", "trocar",
    "Produto essencial com defeito não espera o conserto comum: a troca imediata é o caminho reconhecido quando o reparo compromete o uso essencial (CDC art. 18).",
    "Troque por outra unidade ou devolva o valor se não houver estoque, registre a perda relatada e priorize a entrega.",
    "O produto é essencial para a casa funcionar?"),
  cena("tamanho-troca-estoque-zero", "Loja de calçados", "A troca prometida sem estoque",
    "Loja prometeu troca em 30 dias no carimbo. Cliente traz o tênis íntegro no dia 26, mas o número certo acabou em todas as lojas da rede.",
    "Etiqueta intacta", "Nota com carimbo", "Promessa escrita, sem estoque", "devolver",
    "Promessa de troca sem produto para trocar vira devolução do valor ou crédito aceito pelo cliente, nunca vale forçado sem acordo.",
    "Ofereça devolução do valor ou crédito com validade combinada, e registre a escolha do cliente.",
    "Sem estoque, qual é a saída combinada?"),
  cena("garantia-estendida-vendida", "Loja de eletrônicos", "A garantia estendida que o cliente pagou",
    "TV com defeito aos 14 meses. Garantia legal e do fabricante acabaram, mas o cliente pagou garantia estendida de 24 meses na mesma nota.",
    "Nota com garantia estendida", "Contrato da garantia", "Cobertura paga vigente", "consertar",
    "Garantia estendida paga é contrato: dentro da vigência, o reparo é obrigação de quem vendeu a cobertura.",
    "Acione a garantia estendida pelo canal do contrato, entregue protocolo e prazo, sem mandar o cliente se virar sozinho.",
    "Há cobertura paga ainda vigente?"),
];

export function validarCasos(casos: readonly Caso[]): string[] {
  const erros: string[] = [];
  const ids = new Set<string>();
  for (const caso of casos) {
    if (ids.has(caso.id)) erros.push(`id repetido: ${caso.id}`);
    ids.add(caso.id);
    for (const campo of ["titulo", "cenario", "regra", "oQueFazer"] as const) {
      if (caso[campo].trim().length < 10) erros.push(`${caso.id}: campo ${campo} curto demais`);
    }
  }
  return erros;
}

export function frescorVencido(hoje: Date): boolean {
  return hoje.toISOString().slice(0, 10) > FONTE.validoAte;
}
