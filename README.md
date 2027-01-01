# Balcão do Dia 26

Jogo gratuito em pt-BR para treinar quem atende a fila de trocas do dia 26: cada cliente traz etiqueta, nota e promessa, e a decisão é trocar, consertar, devolver o dinheiro ou recusar explicando, sempre citando a regra. Placar de satisfação, caixa e conformidade, patente no fim do turno e histórico só no navegador.

Demo: https://manoelvictord.github.io/balcao-do-dia-26/

## A dor

No dia 26 a fila mistura defeito, arrependimento de compra online e troca por gosto, e cada resposta errada vira reclamação ou prejuízo. Troca por tamanho, cor ou gosto em loja física não é obrigação legal, salvo promessa da loja (CDC art. 30); arrependimento de 7 dias vale na compra fora da loja (CDC art. 49); defeito tem 30 dias para produto não durável e 90 dias para durável (CDC arts. 18 e 26), com balcão cheio de 26/12 à primeira semana de janeiro (Procon-SP via Agência Brasil; guias de 18 a 21/12/2026; análise de mercado de 24/12/2026). Atendente temporário decide no improviso porque ninguém treina a fronteira entre promessa que obriga e cortesia que não obriga.

## O que faz

- 18 cenas de balcão com casos fictícios: promessa escrita e verbal, defeito durável e não durável, defeito oculto, produto essencial, conserto vencido, arrependimento dentro e fora do prazo, vale-presente, garantia estendida e peça usada.
- Conferências antes de decidir: etiqueta e estado, nota e data, promessa da loja. Conferência soma ponto quando a decisão está certa.
- Relógio de fila, sequência, pausa e retorno com a regra citada e o que fazer no balcão.
- Três tamanhos de fila: curta com 6 clientes, turno completo com 12 e treino livre com 18.
- Placar final com acertos, pontos, melhor sequência, satisfação, caixa, conformidade, patente e desempenho por decisão.
- Estudo de casos com busca sem acento e filtro por decisão; histórico local com recuperação de dado ilegível.

## Como usar

Escolha o tamanho da fila, leia a ficha do cliente, marque as conferências que fez e decida. No retorno, leia a regra antes de chamar o próximo. No fim do turno, veja a patente e onde errou por tipo de decisão. Use a seção de casos para estudar a regra sem relógio.

## Limites honestos

Treino didático com casos fictícios: não substitui o Procon, o jurídico da loja nem a política comercial registrada. Situações reais têm nuances de prova, garantia do fabricante e política da rede que a cena resume. Cortesia continua sendo decisão da loja, nunca obrigação criada pelo jogo. Regras conferidas em 31/12/2026, válidas até 30/06/2027, com frescor executável.

## Fontes e frescor

CDC arts. 18, 26, 30 e 49, com contexto do Procon-SP via Agência Brasil e guias de 18 a 21/12/2026 registrados na análise de mercado de 24/12/2026. Fonte, data e validade na tela e no código, com script de frescor que reprova regra vencida.

## Desenvolvimento

Node 24. `npm ci --ignore-scripts`, `npm run lint`, `npm run typecheck`, `npm run test:coverage`, `npm run build`. Motor puro em `src/core`, interface sem innerHTML, testes de unidade, interface, fuzz determinístico, pares de parâmetros, estilos e cores forçadas.

A matriz de testes por camada (A65), com comando real de cada
camada e N/A justificado, está em `docs/MATRIZ-TESTES.md`; o
catálogo de ameaças A57 a A64 está em `THREAT-MODEL.md`.

## Segurança e privacidade

Sem conta, sem rede com dado do usuário, histórico só no navegador com validação e teto de registros, CSP restritiva, texto sempre por textContent e scanners no CI. Detalhe em `THREAT-MODEL.md`.

Canário de detecção (A49): https://canarytokens.com/stuff/o8hdnlq6mrl3pmse0v2lr1yft/post.jsp

Licença MIT. Feito por Manoel Victor Duarte.
