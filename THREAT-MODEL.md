# Modelo de ameaças: Balcão do Dia 26

Superfície: página estática e PWA local, sem servidor e sem dado de cliente. O ativo é a integridade do treino e do histórico local.

## Ativos e fronteiras

- Regras e cenas do treino, com fonte e validade.
- Histórico local de partidas no navegador.
- Confiança de quem treina: regra errada ensinada vira erro no balcão real.

## Ameaças tratadas

- Histórico adulterado: validação campo a campo, teto de registros e recuperação com aviso.
- Injeção por texto: interface sem innerHTML, tudo por textContent.
- Regra vencida ensinada como atual: validade declarada e script de frescor.
- Busca e filtro com entrada hostil: normalização sem acento e comparação simples, com fuzz no motor.

## Fora do alcance declarado

- Decisão jurídica de caso real, que é do Procon e da loja.
- Aparelho comprometido e extensão de navegador com acesso à página.

## Catálogos e matriz (A57 a A65)

- A57 cobertura por catálogo: esta matriz é a linha do jogo no
  catálogo de ameaças; classe nova de ameaça entra aqui na mesma
  passada, com controle e evidência nomeados.
- A58 ASVS por risco: página estática sem autenticação e sem dado de
  cliente, nível 1; o histórico local validado campo a campo em
  `src/core/historico.ts` é a superfície tratada com mais rigor.
- A59 LLM e agente: sem IA Aplicada própria, sem agente e sem MCP
  neste repo, N/A por superfície inexistente. As cenas são texto
  versionado, não geração em tempo de uso.
- A60 KEV e inventário: SBOM CycloneDX no CI, Dependabot com
  cooldown e `npm audit` no workflow cruzam o inventário de
  dependências com vulnerabilidades conhecidas exploradas.
- A61 SLSA e proveniência: actions fixadas por SHA com
  `.github/workflows/actions.lock`, release com SBOM SPDX e
  atestação de proveniência em `.github/workflows/release.yml`.
- A62 superfícies: web responsiva e PWA instalável são as superfícies
  reais, provadas nos três tamanhos; desktop empacotado, mobile
  nativo e IoT são N/A por superfície inexistente.
- A63 humano: quem opera é o mantenedor, sem acesso de terceiro ao
  histórico de quem joga, porque ele nunca sai do navegador.
- A64 detecção e resposta exercitada: sonda horária de uptime, plano
  em `INCIDENT-RESPONSE.md` e drill de rollback
  `scripts/drill-rollback.mjs` exercitado no CI.
- A65 matriz de testes por camada: `docs/MATRIZ-TESTES.md` lista cada
  camada com comando real de `package.json` e estado honesto,
  incluindo N/A justificado por superfície inexistente.

Canário de detecção (A49, acesso dispara alerta ao mantenedor): https://canarytokens.com/stuff/o8hdnlq6mrl3pmse0v2lr1yft/post.jsp
