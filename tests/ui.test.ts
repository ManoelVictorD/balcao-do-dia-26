import { beforeEach, describe, expect, it, vi } from "vitest";
import { montarApp } from "../src/ui/app";

function montar(): HTMLElement {
  document.body.replaceChildren();
  const raiz = document.createElement("div");
  raiz.id = "app";
  raiz.dataset.estado = "carregando";
  raiz.setAttribute("aria-busy", "true");
  document.body.append(raiz);
  montarApp(raiz);
  return raiz;
}

function clicarPorTexto(raiz: HTMLElement, trecho: string): void {
  const botoes = [...raiz.querySelectorAll("button")];
  const alvo = botoes.find((b) => b.textContent?.includes(trecho));
  if (!alvo) throw new Error(`Botão não encontrado: ${trecho}`);
  alvo.click();
}

describe("interface", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("sai do carregando e mostra título, regras e filas", () => {
    const raiz = montar();
    expect(raiz.dataset.estado).toBe("inicio");
    expect(raiz.getAttribute("aria-busy")).toBeNull();
    expect(raiz.textContent).toContain("Balcão do Dia 26");
    expect(raiz.textContent).toContain("Trocar agora");
    expect(raiz.textContent).toContain("Turno completo");
    expect(raiz.textContent).toContain("CDC");
  });

  it("joga um cliente, confere, recebe retorno e avança", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Fila curta");
    expect(raiz.textContent).toContain("Cliente 1 de 6");
    expect(raiz.textContent).toContain("Etiqueta");
    const marcas = raiz.querySelectorAll<HTMLInputElement>(".conferencia input");
    expect(marcas).toHaveLength(3);
    marcas[0]!.click();
    marcas[1]!.click();
    clicarPorTexto(raiz, "Trocar agora");
    expect(raiz.textContent).toMatch(/Decisão (certa|errada)/);
    expect(raiz.textContent).toContain("A decisão da regra era:");
    expect(raiz.textContent).toContain("No balcão:");
    clicarPorTexto(raiz, "Chamar o próximo cliente");
    expect(raiz.textContent).toContain("Cliente 2 de 6");
  });

  it("pausa e retoma sem perder o cliente", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Fila curta");
    clicarPorTexto(raiz, "Pausar a fila");
    expect(raiz.textContent).toContain("Fila pausada");
    clicarPorTexto(raiz, "Voltar ao balcão");
    expect(raiz.textContent).toContain("Cliente 1 de 6");
  });

  it("termina a fila, mostra patente e registra histórico", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Fila curta");
    for (let i = 0; i < 6; i += 1) {
      clicarPorTexto(raiz, "Recusar explicando");
      clicarPorTexto(raiz, "Chamar o próximo cliente");
    }
    expect(raiz.textContent).toContain("Fila encerrada");
    expect(raiz.textContent).toContain("Satisfação");
    expect(raiz.textContent).toContain("Conformidade");
    clicarPorTexto(raiz, "Histórico");
    expect(raiz.textContent).toContain("curto");
    clicarPorTexto(raiz, "Apagar histórico");
    expect(raiz.textContent).toContain("Nenhuma fila registrada");
  });

  it("casos e regras com busca, filtro e estado vazio", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Casos e regras");
    expect(raiz.textContent).toContain("Casos e regras para estudar");
    const busca = raiz.querySelector<HTMLInputElement>("input[type='search']")!;
    busca.value = "arrependimento";
    busca.dispatchEvent(new Event("input", { bubbles: true }));
    expect(raiz.textContent).toContain("arrependimento");
    const busca2 = raiz.querySelector<HTMLInputElement>("input[type='search']")!;
    busca2.value = "termo-que-nao-existe";
    busca2.dispatchEvent(new Event("input", { bubbles: true }));
    expect(raiz.textContent).toContain("Nenhum caso encontrado");
  });

  it("atalhos 1 a 4 decidem e tecla em campo não decide", () => {
    const raiz = montar();
    clicarPorTexto(raiz, "Fila curta");
    const caixa = raiz.querySelector<HTMLInputElement>(".conferencia input")!;
    caixa.dispatchEvent(new KeyboardEvent("keydown", { key: "1", bubbles: true }));
    expect(raiz.textContent).toContain("Cliente 1 de 6");
    expect(raiz.textContent).not.toMatch(/Decisão (certa|errada)/);
    for (const tecla of ["1", "2", "3", "4"]) {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: tecla, bubbles: true }));
      expect(raiz.textContent).toMatch(/Decisão (certa|errada)/);
      clicarPorTexto(raiz, "Chamar o próximo cliente");
    }
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "9", bubbles: true }));
    expect(raiz.textContent).toContain("Cliente 5 de 6");
  });

  it("relógio da fila avança jogando e filtro de casos muda a lista", () => {
    vi.useFakeTimers();
    try {
      const raiz = montar();
      clicarPorTexto(raiz, "Fila curta");
      vi.advanceTimersByTime(3000);
      expect(raiz.textContent).toContain("Tempo de fila: 3s");
      clicarPorTexto(raiz, "Casos e regras");
      clicarPorTexto(raiz, "Recusar explicando");
      expect(raiz.querySelector(".filtro.ativo")?.textContent).toContain("Recusar");
    } finally {
      vi.useRealTimers();
    }
  });

  it("histórico ilegível mostra erro com recuperação", () => {
    window.localStorage.setItem("balcao-do-dia-26:historico:v1", "{quebrado");
    const raiz = montar();
    clicarPorTexto(raiz, "Histórico");
    expect(raiz.textContent).toContain("ilegível");
    clicarPorTexto(raiz, "Limpar histórico ilegível");
    expect(raiz.textContent).toContain("Nenhuma fila registrada");
  });
});
