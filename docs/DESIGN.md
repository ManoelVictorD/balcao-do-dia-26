# Design: Balcão do Dia 26

## Identidade própria

Manhã de loja no dia 26: fundo verde-água claro #e8f3ee, balcão verde-avental #14532d com borda de madeira #7a4a21, etiqueta laranja #d95d26 e papel de nota #fff8ea, Archivo no título e no corpo, mono nos números da fila. A peça central é a ficha do cliente com carimbo FICHA DO CLIENTE, dados de etiqueta, nota e promessa em grade e as quatro decisões como teclas coloridas do balcão. Diferente do modelo e dos irmãos, sem paleta Armadaine.

## Referências e decisões

Referências de direção: ficha de atendimento, etiqueta de troca e livro de registro do balcão. Adotado: ficha por cliente, conferências marcáveis e relógio de fila. Adaptado: placar triplo de satisfação, caixa e conformidade no lugar de ponto único. Rejeitado: terminal de pagamento, recibo serrilhado e qualquer cena de golpe com senha, que eram do modelo.

## Estados e responsivo

Carregando no HTML, início com escolha de fila, jogando, retorno certo e errado, pausa, fim com patente, busca vazia, histórico vazio e histórico ilegível com recuperação. Responsivo até 320 px, decisões em grade que quebra para duas e uma coluna, alvo de toque amplo, foco visível, movimento reduzido e cores forçadas com cores do sistema.

## Arsenal aplicado (referência, decisão, evidência)

- dylantarre/animation-principles (varredura de 31/12/2026, fila A108): movimento projetado por princípio nomeado antes da ferramenta. Decisão: relógio de fila e retorno da decisão com antecipação e assentamento, sem tremor decorativo. Evidência: estilos em `src/styles/` e conferência de movimento reduzido nos testes.
- godotengine/godot (arsenal, Jogos): loop de jogo com estado claro. Decisão: partida como máquina de estados determinística com semente, fila, placar e patente. Evidência: motor em `src/core/jogo.ts` e fuzz de 10 mil partidas em `tests/fuzz.test.ts`.
