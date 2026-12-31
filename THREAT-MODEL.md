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

Canário de detecção (A49, acesso dispara alerta ao mantenedor): https://canarytokens.com/stuff/o8hdnlq6mrl3pmse0v2lr1yft/post.jsp
