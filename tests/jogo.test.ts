import { describe, expect, it } from "vitest";
import { CASOS, frescorVencido, validarCasos } from "../src/core/casos";
import {
  avancar, casoAtual, criarAleatorio, criarPartida, embaralhar,
  filtrarCasos, patente, placar, pontosDaResposta, responder, veredito,
} from "../src/core/jogo";

describe("casos", () => {
  it("tem 18 casos válidos nas quatro decisões", () => {
    expect(CASOS).toHaveLength(18);
    expect(validarCasos(CASOS)).toEqual([]);
    const contagem = { trocar: 0, consertar: 0, devolver: 0, recusar: 0 };
    for (const caso of CASOS) contagem[caso.decisao] += 1;
    expect(contagem).toEqual({ trocar: 4, consertar: 5, devolver: 4, recusar: 5 });
  });
  it("rejeita caso duplicado e campo curto", () => {
    const quebrado = [CASOS[0]!, CASOS[0]!, { ...CASOS[1]!, titulo: "x" }];
    const erros = validarCasos(quebrado);
    expect(erros.some((e) => e.includes("repetido"))).toBe(true);
    expect(erros.some((e) => e.includes("curto"))).toBe(true);
  });
  it("frescor vence depois da validade declarada", () => {
    expect(frescorVencido(new Date("2026-12-31T12:00:00-03:00"))).toBe(false);
    expect(frescorVencido(new Date("2027-07-01T12:00:00-03:00"))).toBe(true);
  });
  it("toda cena cita regra com artigo ou promessa", () => {
    for (const caso of CASOS) {
      expect(caso.regra).toMatch(/CDC|promessa|garantia|vale|essencial|estoque|higiene|prazo/i);
    }
  });
});

describe("partida", () => {
  it("fila curta tem 6 casos com mistura de decisões", () => {
    const partida = criarPartida("curto", 42);
    expect(partida.casos).toHaveLength(6);
    expect(new Set(partida.casos.map((c) => c.decisao)).size).toBeGreaterThanOrEqual(3);
  });
  it("turno completo tem 12 e treino tem 18 sem repetir caso", () => {
    for (const [nivel, total] of [["completo", 12], ["treino", 18]] as const) {
      const partida = criarPartida(nivel, 7);
      expect(partida.casos).toHaveLength(total);
      expect(new Set(partida.casos.map((c) => c.id)).size).toBe(total);
    }
  });
  it("mesma semente, mesma ordem; embaralhar não altera o conjunto", () => {
    const a = criarPartida("completo", 99).casos.map((c) => c.id);
    const b = criarPartida("completo", 99).casos.map((c) => c.id);
    expect(a).toEqual(b);
    const embaralhado = embaralhar([1, 2, 3, 4], criarAleatorio(1));
    expect([...embaralhado].sort()).toEqual([1, 2, 3, 4]);
  });
  it("responder certo pontua com conferências, errar não pontua", () => {
    expect(pontosDaResposta(true, 3)).toBe(130);
    expect(pontosDaResposta(true, 9)).toBe(130);
    expect(pontosDaResposta(false, 3)).toBe(0);
    const partida = criarPartida("curto", 3);
    const caso = casoAtual(partida)!;
    const retorno = responder(partida, caso.decisao, 2);
    expect(retorno.certa).toBe(true);
    expect(retorno.pontos).toBe(120);
    expect(avancar(partida)).toBe(true);
  });
  it("responder sem cena aberta lança erro", () => {
    const partida = criarPartida("curto", 3, []);
    expect(partida.encerrada).toBe(true);
    expect(() => responder(partida, "trocar")).toThrow();
    expect(casoAtual(partida)).toBeNull();
  });
  it("placar completo com satisfação, caixa e conformidade", () => {
    const partida = criarPartida("curto", 5);
    while (!partida.encerrada) {
      responder(partida, casoAtual(partida)!.decisao, 3);
      avancar(partida);
    }
    const p = placar(partida);
    expect(p.percentual).toBe(100);
    expect(p.satisfacao).toBe(100);
    expect(p.caixa).toBe(100);
    expect(p.conformidade).toBe(100);
    expect(p.pontos).toBe(p.pontosMaximos);
    expect(patente(p)).toBe("Balcão sem furo");
    expect(veredito(p)).toContain("Fila dominada");
  });
  it("placar vazio e patentes intermediárias", () => {
    const partida = criarPartida("curto", 5);
    const p = placar(partida);
    expect(p.total).toBe(0);
    expect(patente(p)).toBe("Sem patente ainda");
    expect(veredito(p)).toContain("Nenhuma cena");
  });
  it("patentes e vereditos intermediários", () => {
    const partida = criarPartida("curto", 11);
    let i = 0;
    while (!partida.encerrada) {
      const caso = casoAtual(partida)!;
      responder(partida, i < 4 ? caso.decisao : (caso.decisao === "trocar" ? "recusar" : "trocar"));
      avancar(partida);
      i += 1;
    }
    const p = placar(partida);
    expect(p.percentual).toBe(67);
    expect(patente(p)).toBe("Temporário em formação");
    expect(veredito(p)).toContain("Meio caminho");
    const partida2 = criarPartida("curto", 12);
    let j = 0;
    while (!partida2.encerrada) {
      const caso = casoAtual(partida2)!;
      responder(partida2, j < 5 ? caso.decisao : (caso.decisao === "trocar" ? "recusar" : "trocar"));
      avancar(partida2);
      j += 1;
    }
    expect(patente(placar(partida2))).toBe("Atendente de confiança");
    expect(veredito(placar(partida2))).toContain("Quase lá");
    const partida3 = criarPartida("curto", 13);
    while (!partida3.encerrada) {
      const caso = casoAtual(partida3)!;
      responder(partida3, caso.decisao === "trocar" ? "recusar" : "trocar");
      avancar(partida3);
    }
    expect(patente(placar(partida3))).toBe("Aprendiz do balcão");
    expect(veredito(placar(partida3))).toContain("Vale treinar");
  });
  it("sequência zera no erro e melhor sequência fica", () => {
    const partida = criarPartida("curto", 21);
    responder(partida, casoAtual(partida)!.decisao);
    avancar(partida);
    responder(partida, casoAtual(partida)!.decisao);
    avancar(partida);
    const caso = casoAtual(partida)!;
    responder(partida, caso.decisao === "trocar" ? "recusar" : "trocar");
    expect(partida.sequencia).toBe(0);
    expect(partida.melhorSequencia).toBe(2);
  });
  it("busca sem acento e filtro por decisão", () => {
    const achados = filtrarCasos("arrependimento", "todas");
    expect(achados.length).toBeGreaterThanOrEqual(2);
    const recusas = filtrarCasos("", "recusar");
    expect(recusas.every((c) => c.decisao === "recusar")).toBe(true);
    expect(filtrarCasos("termo-que-nao-existe", "todas")).toEqual([]);
  });
});
