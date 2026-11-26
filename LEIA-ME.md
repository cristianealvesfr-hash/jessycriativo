# Jessy Criativa Personalizados – como usar e editar

**Abrir a loja:** dê dois cliques em `index.html` (precisa de internet para carregar a fonte Open Sans).

## O que editar (arquivo `catalogo-dados.js`)
| O quê | Onde |
|---|---|
| Número do WhatsApp | `WHATSAPP_NUMBER` (hoje `5521983395272`) |
| Horário, e-mail, Instagram, TikTok | objeto `LOJA` |
| Preços, mínimos, atalhos de quantidade, variações | lista `PRODUTOS` |
| Novas fotos | coloque o arquivo em `assets/` e adicione o caminho em `imagens` do produto |
| Perguntas frequentes | lista `FAQ` |

## Pendências para você revisar
- **Horário de atendimento** e **links de Instagram/TikTok** estão com valores de exemplo.
- **E-mail**: vazio (a linha só aparece no rodapé quando preenchido).
- **Depoimentos** da seção "Mimos e Memórias Reais" são textos de exemplo (`index.html`, comentário "ATENÇÃO"). Troque por avaliações reais.
- **Fotos faltando** (mostram a logo com "Foto em breve"): Polaroide Tradicional, Mini Polaroide, Bottons e Chaveiros.
- Preços de Polaroides, Bottons e Chaveiros são os do briefing (valores base editáveis).
- Ordem "Mais pedidos" segue o campo `ranking` de cada produto.

## Arquivos
- `index.html`: estrutura · `styles.css`: visual · `app.js`: funcionamento · `catalogo-dados.js`: dados
- `assets/`: fotos e logo otimizadas · `referencia/`: print do site de referência · `BRIEFING_JESSY_CRIATIVA.md`: briefing completo
