// Interface do jogo: balcão de trocas na manhã do dia 26.
// Faixa superior com a marca, fila de clientes como progresso, ficha
// do cliente da vez com etiqueta, nota e promessa conferíveis, e as
// quatro decisões como teclas do balcão. Acessível por teclado e
// toque. Estados: carregando (no HTML), início, jogando, retorno,
// pausa, fim, vazio (busca e histórico) e erro (histórico ilegível).

import { CASOS, FONTE, ROTULOS, type Decisao } from "../core/casos";
import {
  avancar, casoAtual, criarPartida, filtrarCasos, patente, placar,
  responder, veredito, type Nivel, type Partida,
} from "../core/jogo";
import {
  adicionarRegistro, CHAVE_HISTORICO, lerHistorico, serializarHistorico,
  type Registro,
} from "../core/historico";
import { botao, el, limpar } from "./dom";

type Secao = "jogar" | "casos" | "historico";
type Fase = "inicio" | "jogando" | "retorno" | "pausa" | "fim";

const DECISOES: Decisao[] = ["trocar", "consertar", "devolver", "recusar"];
const CONFERENCIAS = [
  "Conferi a etiqueta e o estado do produto",
  "Li a nota e a data da compra",
  "Verifiquei se houve promessa da loja",
] as const;
const DICAS: Record<Decisao, string> = {
  trocar: "Regra ou promessa manda trocar: troque e registre no caixa.",
  consertar: "Defeito no prazo: protocole e encaminhe ao conserto com prazo escrito.",
  devolver: "Arrependimento fora da loja ou prazo vencido: devolva o valor pago.",
  recusar: "Sem defeito, sem promessa e fora do prazo: recuse explicando a regra.",
};
const TURNOS: { nivel: Nivel; nome: string; detalhe: string }[] = [
  { nivel: "curto", nome: "Fila curta · 6 clientes", detalhe: "Um giro rápido pelo balcão" },
  { nivel: "completo", nome: "Turno completo · 12 clientes", detalhe: "A manhã inteira, com patente" },
  { nivel: "treino", nome: "Treino livre · 18 clientes, sem placar salvo", detalhe: "Todos os casos, sem registro" },
];

export function montarApp(raiz: HTMLElement): void {
  let secao: Secao = "jogar";
  let fase: Fase = "inicio";
  let partida: Partida | null = null;
  let ultimoRetorno: { certa: boolean; decisaoCerta: Decisao; pontos: number } | null = null;
  let conferencias = [false, false, false];
  let busca = "";
  let filtro: Decisao | "todas" = "todas";
  let historico: Registro[] = [];
  let erroHistorico: string | null = null;
  let relogio = 0;
  let timer: number | null = null;

  try {
    const lido = lerHistorico(window.localStorage.getItem(CHAVE_HISTORICO));
    historico = lido.registros;
    erroHistorico = lido.erro;
  } catch {
    erroHistorico = "O histórico salvo estava ilegível e foi ignorado.";
  }

  function pararRelogio(): void {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
  }

  function iniciarRelogio(): void {
    pararRelogio();
    timer = window.setInterval(() => {
      if (fase === "jogando") {
        relogio += 1;
        const alvo = raiz.querySelector(".relogio-fila");
        if (alvo) alvo.textContent = `Tempo de fila: ${relogio}s`;
      }
    }, 1000);
  }

  function salvarHistorico(): void {
    try {
      window.localStorage.setItem(CHAVE_HISTORICO, serializarHistorico(historico));
    } catch { /* armazenamento indisponível: o jogo segue sem salvar */ }
  }

  function comecar(nivel: Nivel): void {
    partida = criarPartida(nivel, Date.now() % 2147483647);
    fase = "jogando";
    ultimoRetorno = null;
    conferencias = [false, false, false];
    relogio = 0;
    iniciarRelogio();
    desenhar();
  }

  // Atalhos do balcão: teclas 1 a 4 decidem na ordem das teclas de
  // decisão, sem disparar enquanto a pessoa digita num campo.
  document.addEventListener("keydown", (evento) => {
    const alvo = evento.target as HTMLElement | null;
    if (alvo && ["INPUT", "SELECT", "TEXTAREA"].includes(alvo.tagName)) return;
    if (evento.key === "1") decidir("trocar");
    else if (evento.key === "2") decidir("consertar");
    else if (evento.key === "3") decidir("devolver");
    else if (evento.key === "4") decidir("recusar");
  });

  function decidir(escolha: Decisao): void {
    if (!partida || fase !== "jogando") return;
    const feitas = conferencias.filter(Boolean).length;
    const retorno = responder(partida, escolha, feitas);
    ultimoRetorno = { certa: retorno.certa, decisaoCerta: retorno.decisaoCerta, pontos: retorno.pontos };
    fase = "retorno";
    desenhar();
  }

  function proximo(): void {
    if (!partida) return;
    conferencias = [false, false, false];
    ultimoRetorno = null;
    if (avancar(partida)) {
      fase = "jogando";
    } else {
      fase = "fim";
      pararRelogio();
      if (partida.nivel !== "treino") {
        const p = placar(partida);
        historico = adicionarRegistro(historico, {
          data: new Date().toISOString(), nivel: partida.nivel,
          acertos: p.acertos, total: p.total, percentual: p.percentual,
        });
        salvarHistorico();
      }
    }
    desenhar();
  }

  function cabecalho(): HTMLElement {
    const topo = el("header", "topo-balcao");
    const marca = el("div", "marca");
    marca.append(el("p", "kicker", "Treino de balcão, fila de trocas"));
    marca.append(el("h1", undefined, "Balcão do Dia 26"));
    marca.append(el("p", "subtitulo",
      "Dia 26 enche o balcão de trocas. Decida cliente a cliente entre trocar, consertar, devolver ou recusar, citando a regra."));
    topo.append(marca);
    const nav = el("nav", "secoes");
    nav.setAttribute("aria-label", "Seções do jogo");
    const secoes: [Secao, string][] = [["jogar", "Jogar"], ["casos", "Casos e regras"], ["historico", "Histórico"]];
    for (const [id, nome] of secoes) {
      const b = botao(secao === id ? "secao ativa" : "secao", nome, () => {
        secao = id;
        desenhar();
      });
      b.setAttribute("aria-pressed", String(secao === id));
      nav.append(b);
    }
    topo.append(nav);
    return topo;
  }

  function avisoFonte(): HTMLElement {
    const aviso = el("p", "aviso-fonte");
    aviso.textContent =
      `Regras: ${FONTE.resumo} Fonte: ${FONTE.nome}, ${FONTE.data}. `
      + `Conferido em ${FONTE.atualizadoEm}, válido até ${FONTE.validoAte}. `
      + "Treino didático com casos fictícios, não substitui o Procon nem a política da loja.";
    return aviso;
  }

  function telaInicio(): HTMLElement {
    const caixa = el("section", "painel inicio");
    caixa.append(el("h2", undefined, "Escolha o tamanho da fila"));
    caixa.append(el("p", undefined,
      "Cada cliente traz etiqueta, nota e promessa. Confira os três antes de decidir: conferência feita soma ponto quando a decisão está certa."));
    for (const turno of TURNOS) {
      const b = botao("turno", `${turno.nome}: ${turno.detalhe}`, () => comecar(turno.nivel));
      caixa.append(b);
    }
    const regras = el("ul", "regras-resumo");
    for (const decisao of DECISOES) {
      regras.append(el("li", undefined, `${ROTULOS[decisao]}: ${DICAS[decisao]}`));
    }
    caixa.append(regras);
    return caixa;
  }

  function telaJogo(): HTMLElement {
    const caixa = el("section", "painel jogo");
    if (!partida) return caixa;
    const caso = casoAtual(partida);
    const p = placar(partida);
    const barra = el("div", "barra-fila");
    barra.append(el("span", "progresso",
      `Cliente ${Math.min(partida.indice + 1, partida.casos.length)} de ${partida.casos.length}`));
    barra.append(el("span", "relogio-fila", `Tempo de fila: ${relogio}s`));
    barra.append(el("span", "pontos", `Pontos: ${p.pontos}`));
    barra.append(el("span", "sequencia", `Sequência: ${partida.sequencia}`));
    caixa.append(barra);

    if (fase === "pausa") {
      caixa.append(el("h2", undefined, "Fila pausada"));
      caixa.append(el("p", "vazio", "Respire. A fila espera, o relógio parou."));
      caixa.append(botao("primario", "Voltar ao balcão", () => { fase = "jogando"; desenhar(); }));
      return caixa;
    }

    if (!caso) {
      caixa.append(el("p", "vazio", "Nenhum cliente na fila."));
      return caixa;
    }

    const ficha = el("article", "ficha-cliente");
    ficha.append(el("p", "local", caso.local));
    ficha.append(el("h2", undefined, caso.titulo));
    ficha.append(el("p", "cenario", caso.cenario));
    const dados = el("dl", "dados-ficha");
    for (const [termo, valor] of [["Etiqueta", caso.etiqueta], ["Nota", caso.nota], ["Promessa", caso.promessa]] as const) {
      dados.append(el("dt", undefined, termo));
      dados.append(el("dd", undefined, valor));
    }
    ficha.append(dados);
    ficha.append(el("p", "pergunta-chave", `Pergunta-chave: ${caso.perguntaChave}`));
    caixa.append(ficha);

    if (fase === "jogando") {
      const conf = el("fieldset", "conferencias");
      conf.append(el("legend", undefined, "Confira antes de decidir"));
      CONFERENCIAS.forEach((texto, i) => {
        const rotulo = el("label", "conferencia");
        const caixaConf = document.createElement("input");
        caixaConf.type = "checkbox";
        caixaConf.checked = conferencias[i] ?? false;
        caixaConf.addEventListener("change", () => { conferencias[i] = caixaConf.checked; });
        rotulo.append(caixaConf, document.createTextNode(texto));
        conf.append(rotulo);
      });
      caixa.append(conf);
      const decisoes = el("div", "decisoes");
      DECISOES.forEach((decisao, i) => {
        const tecla = botao(`decisao decisao-${decisao}`, `${i + 1} · ${ROTULOS[decisao]}`, () => decidir(decisao));
        tecla.setAttribute("aria-keyshortcuts", String(i + 1));
        decisoes.append(tecla);
      });
      caixa.append(decisoes);
      caixa.append(botao("secundario", "Pausar a fila", () => { fase = "pausa"; desenhar(); }));
    }

    if (fase === "retorno" && ultimoRetorno) {
      const retorno = el("div", ultimoRetorno.certa ? "retorno certo" : "retorno errado");
      retorno.setAttribute("role", "status");
      retorno.append(el("h3", undefined,
        ultimoRetorno.certa ? `Decisão certa, +${ultimoRetorno.pontos} pontos` : "Decisão errada nesta cena"));
      retorno.append(el("p", undefined, `A decisão da regra era: ${ROTULOS[ultimoRetorno.decisaoCerta]}.`));
      retorno.append(el("p", undefined, caso.regra));
      retorno.append(el("p", undefined, `No balcão: ${caso.oQueFazer}`));
      caixa.append(retorno);
      caixa.append(botao("primario", "Chamar o próximo cliente", proximo));
    }
    return caixa;
  }

  function telaFim(): HTMLElement {
    const caixa = el("section", "painel fim");
    if (!partida) return caixa;
    const p = placar(partida);
    caixa.append(el("h2", undefined, "Fila encerrada"));
    caixa.append(el("p", "patente", patente(p)));
    caixa.append(el("p", undefined, veredito(p)));
    const numeros = el("div", "numeros-fim");
    const itens: [string, string][] = [
      ["Acertos", `${p.acertos} de ${p.total} (${p.percentual}%)`],
      ["Pontos", `${p.pontos} de ${p.pontosMaximos}`],
      ["Melhor sequência", String(p.melhorSequencia)],
      ["Satisfação", `${p.satisfacao}%`],
      ["Caixa", `${p.caixa}%`],
      ["Conformidade", `${p.conformidade}%`],
      ["Tempo de fila", `${relogio}s`],
    ];
    for (const [termo, valor] of itens) {
      const item = el("div", "numero-fim");
      item.append(el("span", "rotulo", termo));
      item.append(el("strong", undefined, valor));
      numeros.append(item);
    }
    caixa.append(numeros);
    const porDecisao = el("ul", "por-decisao");
    for (const decisao of DECISOES) {
      const d = p.porDecisao[decisao];
      porDecisao.append(el("li", undefined, `${ROTULOS[decisao]}: ${d.acertos} de ${d.total}`));
    }
    caixa.append(porDecisao);
    caixa.append(botao("primario", "Abrir outra fila", () => { fase = "inicio"; partida = null; desenhar(); }));
    return caixa;
  }

  function telaCasos(): HTMLElement {
    const caixa = el("section", "painel casos");
    caixa.append(el("h2", undefined, "Casos e regras para estudar"));
    const buscaRotulo = el("label", "campo-busca", "Buscar caso");
    const entrada = document.createElement("input");
    entrada.type = "search";
    entrada.value = busca;
    entrada.placeholder = "defeito, promessa, arrependimento...";
    entrada.addEventListener("input", () => { busca = entrada.value; desenharCasos(); });
    buscaRotulo.append(entrada);
    caixa.append(buscaRotulo);
    const filtros = el("div", "filtros");
    const opcoes: [Decisao | "todas", string][] = [["todas", "Todas"], ...DECISOES.map((d) => [d, ROTULOS[d]] as [Decisao, string])];
    for (const [id, nome] of opcoes) {
      const b = botao(filtro === id ? "filtro ativo" : "filtro", nome, () => { filtro = id; desenhar(); });
      b.setAttribute("aria-pressed", String(filtro === id));
      filtros.append(b);
    }
    caixa.append(filtros);
    const lista = el("div", "lista-casos");
    caixa.append(lista);

    function desenharCasos(): void {
      limpar(lista);
      const achados = filtrarCasos(busca, filtro, CASOS);
      if (achados.length === 0) {
        lista.append(el("p", "vazio", "Nenhum caso encontrado para essa busca."));
        return;
      }
      for (const caso of achados) {
        const item = el("article", "caso-estudo");
        item.append(el("h3", undefined, `${caso.titulo} (${ROTULOS[caso.decisao]})`));
        item.append(el("p", undefined, caso.cenario));
        item.append(el("p", undefined, caso.regra));
        lista.append(item);
      }
    }
    desenharCasos();
    return caixa;
  }

  function telaHistorico(): HTMLElement {
    const caixa = el("section", "painel historico");
    caixa.append(el("h2", undefined, "Histórico neste navegador"));
    if (erroHistorico) {
      const erro = el("p", "erro", erroHistorico);
      erro.setAttribute("role", "alert");
      caixa.append(erro);
      caixa.append(botao("secundario", "Limpar histórico ilegível", () => {
        historico = [];
        erroHistorico = null;
        salvarHistorico();
        desenhar();
      }));
    }
    if (historico.length === 0) {
      caixa.append(el("p", "vazio", "Nenhuma fila registrada ainda. Jogue o turno completo para registrar."));
      return caixa;
    }
    const lista = el("ul", "lista-historico");
    for (const registro of historico) {
      lista.append(el("li", undefined,
        `${new Date(registro.data).toLocaleString("pt-BR")} · ${registro.nivel} · ${registro.acertos} de ${registro.total} (${registro.percentual}%)`));
    }
    caixa.append(lista);
    caixa.append(botao("secundario", "Apagar histórico", () => {
      historico = [];
      salvarHistorico();
      desenhar();
    }));
    return caixa;
  }

  function desenhar(): void {
    limpar(raiz);
    raiz.removeAttribute("aria-busy");
    raiz.setAttribute("data-estado", fase);
    const pagina = el("div", "pagina");
    pagina.id = "conteudo";
    pagina.append(cabecalho());
    pagina.append(avisoFonte());
    if (secao === "casos") pagina.append(telaCasos());
    else if (secao === "historico") pagina.append(telaHistorico());
    else if (fase === "inicio") pagina.append(telaInicio());
    else if (fase === "fim") pagina.append(telaFim());
    else pagina.append(telaJogo());
    const rodape = el("footer", "rodape");
    rodape.append(el("p", undefined,
      "Balcão do Dia 26: treino gratuito de decisão no balcão de trocas. Histórico só neste navegador, sem conta e sem rede com dado seu."));
    pagina.append(rodape);
    raiz.append(pagina);
  }

  desenhar();
}
