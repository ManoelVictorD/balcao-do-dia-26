# Operação do turno: Balcão do Dia 26

Este jogo treina a fila de trocas do dia 26 em página estática, sem
conta e sem servidor: as 18 cenas, o relógio de fila e o histórico
moram no navegador de quem joga. Operar aqui é manter a vitrine no
ar, a regra do CDC ensinada correta e o placar íntegro, nessa ordem.

## Antes de abrir a loja: subida de versão nova

1. Na máquina de desenvolvimento, com Node 24: `npm ci --ignore-scripts`
   instala só o que o `package-lock.json` manda, sem script de pacote.
2. Rodar a bateria curta antes de qualquer subida: `npm run lint`,
   `npm run typecheck`, `npm test` e `npm run build`. Cena nova ou
   regra alterada exige também `npm run check:frescor`, porque a
   validade declarada das regras é 30/06/2027 e fonte vencida reprova.
3. O merge na branch main dispara `.github/workflows/pages.yml`, que
   publica o `dist` do Vite no GitHub Pages. Subida sem CI verde no
   mesmo commit não é subida: é aposta, e aqui não se aposta com a
   regra que o atendente vai repetir no balcão real.
4. Conferência pós-subida, como cliente: abrir a página, começar a
   fila curta de 6, marcar uma conferência de etiqueta e decidir uma
   cena. Se o retorno não citar a regra, a versão não abriu a loja.

## Durante o expediente: saúde da fila

- A sonda horária `.github/workflows/uptime.yml` pede a página e o
  `public/.well-known/security.txt` publicado, exigindo HTTP 200 e o
  título esperado. O alvo é 99,5% das verificações do mês, com o
  orçamento de erro detalhado em `docs/SLO.md`.
- O gate visual `npm run visual-check` compara desktop, tablet e
  celular com as baselines de `tests/visual-baselines/` e roda o
  axe-core: violação critical ou serious fecha a loja para correção.
- `node scripts/console-check.mjs` joga uma sessão vigiando o
  console: mensagem de erro escondida atrás do placar é defeito.
- Peso no celular tem teto medido por `npm run perf-budget`, porque
  atendente temporário treina no aparelho que tiver na mão.

## Cliente difícil: diagnóstico por sintoma

| Sintoma relatado | Primeira conferência | Causa provável |
|---|---|---|
| Placar zerou sozinho | Histórico local no navegador | Dado ilegível recuperado com aviso, comportamento de `src/core/historico.ts` |
| Cena ensina prazo errado | `src/core/casos.ts` e validade da fonte | Regra editada sem atualizar fonte e frescor juntos |
| Página abre sem estilo | Workflow de Pages e artefato `dist` | Subida interrompida entre build e deploy |
| Busca de casos não acha nada | Normalização sem acento em `src/ui/app.ts` | Termo com caractere que a busca não dobra |
| Relógio de fila travou | Pausa e retorno em `src/core/jogo.ts` | Estado de pausa persistido de sessão anterior |

Incidente de verdade, com a página fora do ar ou regra errada
ensinada, segue `INCIDENT-RESPONSE.md`: conter primeiro, corrigir na
mesma passada com teste que reproduz, e registrar no `CHANGELOG.md`
com data e causa. Regra errada no ar é o incidente mais grave deste
produto, pior que página fora do ar, porque forma hábito errado.

## Desfazer a troca: rollback

Se a versão nova quebrar o treino, o rollback é republicar o commit
anterior conhecido bom: reverter o commit na main faz o
`.github/workflows/pages.yml` publicar de novo a página anterior, e
o drill `scripts/drill-rollback.mjs` exercita esse caminho no CI
com RTO medido. Histórico local de quem já jogou não é migrado nem
apagado pelo rollback, porque ele nunca saiu do navegador. Release
publicada com tag nunca é reescrita: correção sai em versão nova
pelo `.github/workflows/release.yml`, com SBOM e atestação.

## Chamar o gerente: escalação e contatos

Responsável pelo produto: Manoel Victor Duarte. Falha de
disponibilidade detectada pela sonda abre issue de alerta no próprio
repositório, e o fechamento exige página respondendo 200 com título
conferido, nunca silêncio. Vulnerabilidade vai pelo canal privado do
`SECURITY.md`, sem detalhe explorável em issue pública. Dúvida de
regra de troca em caso real não é suporte deste jogo: é Procon e
jurídico da loja, e o runbook não finge o contrário.

## Fechamento do dia: postmortem

Incidente relevante fechado ganha registro escrito com impacto,
linha do tempo, causas contribuintes e ações preventivas com dono e
prazo, sem apontar pessoa como causa. A lição vira teste, critério
ou trava quando couber, ligada ao commit da correção. Critério:
Google SRE Book, capítulo 15, Postmortem Culture.
