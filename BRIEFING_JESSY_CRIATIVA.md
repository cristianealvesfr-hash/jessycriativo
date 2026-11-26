# Briefing – Loja Virtual / Catálogo Interativo "Jessy Criativa Personalizados"

**Papel:** Product Designer Sênior + Engenheiro Front-end, especialista em e-commerce brasileiro de papelaria personalizada e presentes afetivos.

**Objetivo:** Loja virtual / catálogo interativo da marca **Jessy Criativa Personalizados** (Papelaria Personalizada, Bottons, Ímãs e Presentes Criativos), modelando a arquitetura, hierarquia de catálogo e clareza comercial do tema Amazonas (Nuvemshop), com responsividade mobile-first aprimorada, micro-animações fluidas e fechamento de pedidos 100% direcionado ao WhatsApp.

---

## 1. Identidade visual, cores e tipografia

- **Proibido:** estética genérica de IA (sem gradientes neon/roxo-ciano saturados, sem glassmorphism exagerado, sem brilhos artificiais, sem ilustrações 3D genéricas, sem fontes padrão genéricas). Transmitir **autoridade artesanal, capricho gráfico e confiança**.
- **Tipografia:** exclusivamente **Open Sans** (400, 500, 600, 700) via Google Fonts em todo o site (`body`, títulos, botões, preços, badges).
- **Paleta (baseada na logo):**

| Uso | Cor |
|---|---|
| Fundo principal | Branco `#FFFFFF` e Cinza Papel Suave `#FAF8FB` (destaques e cards) |
| Rosa principal (CTAs, destaques, botões primários) | `#E56B9C` (hover `#D15486`); Rosa claro `#FDF0F5` |
| Lilás criativo (badges, bordas ativas, detalhes) | `#B589D6`; Lilás suave `#F3ECF9` |
| Azul afetivo (etiquetas informativas, selo "Pedido Mínimo", ícones de confiança) | `#7EC4E8`; Azul claro `#EDF7FC` |
| Marrom café (títulos/preços) | `#5D3A2E` |
| Texto corrido | `#4A4A52` |
| Verde WhatsApp (só botão flutuante e CTAs finais de envio) | `#25D366` (hover `#1EBE5D`) |

---

## 2. Estrutura do layout

1. **Topbar (desktop):** faixa fina; ícones Instagram e TikTok à esquerda; aviso à direita ("Produção artesanal personalizada • Enviamos para todo o Brasil").
2. **Header principal (sticky):**
   - **Desktop:** busca funcional à esquerda ("O que você está buscando?"), logo **Jessy Criativa** centralizada, à direita **Atendimento** (dropdown com WhatsApp e horário) e **Meu Pedido / Sacola WhatsApp** com contador animado.
   - **Mobile:** ícone de busca (abre modal), logo centralizada, ícone da sacola à direita. Abaixo, barra horizontal rolável de pílulas de categorias (Todos, Polaroides, Calendários 2027, Natal, Bottons e Ímãs), com snap.
3. **Navegação desktop:** `Início`, `Polaroides`, `Calendários 2027`, `Bottons & Ímãs`, `Natal Personalizado`, `Como Funciona`, `Fale no WhatsApp`.
4. **Banner hero compacto e editorial:** coleção **Calendários 2027 & Natal Personalizado**, foto real em destaque, selo "Feito com suas memórias", título em Open Sans Bold, botão que leva à vitrine.
5. **Faixa de diferenciais** (carrossel touch no mobile / 4 colunas no desktop), ícones finos `lucide-react`:
   1. Impressão Fotográfica de Alta Definição
   2. Manta Magnética Total (nos imantados)
   3. Personalização 100% do seu jeito
   4. Atendimento Direto pelo WhatsApp
6. **Catálogo (fiel ao HTML de referência):**
   - **Controles superiores:** breadcrumb (`Início > Catálogo Personalizado`) à esquerda; `Ordenar por` (Mais pedidos, Menor preço, Maior preço, A-Z) à direita. No mobile, barra *sticky* com botão **"Filtrar"** que abre drawer lateral fullscreen.
   - **Sidebar esquerda (desktop):**
     - **Categorias:** Todos, Polaroides & Fotos, Calendários 2027, Natal Personalizado, Bottons & Chaveiros.
     - **Filtrar por Acabamento/Tipo:** Com Ímã, Sem Ímã, Kit Completo, Atacado/Lembrancinha.
     - **Filtrar por Faixa de Preço:** De R$ / Até R$.
   - **Grid:** 2 colunas mobile, 3 tablet, 4 desktop.
     - Cards `rounded-2xl`, sombra sutil no hover e `-translate-y-1`.
     - Imagem 3:4 com troca suave para a 2ª imagem no hover (se houver); badge circular discreta no canto superior esquerdo ("Mais Pedido", "Natal", "Mín. 20 un.").
     - Ações: botão principal **"Pedir no WhatsApp"** (direto, com dados do produto) + secundário **"Espiar"** (Quick-View com detalhes, variação/quantidade e preço em tempo real).

---

## 3. Catálogo e regras de preço

1. **Mini Calendários 2027 Personalizados** (Calendários 2027 / Lembrancinhas)
   - Mínimo **20 un.** (seletor começa em 20, não aceita menos).
   - 20 a 49 un.: **R$ 1,80** cada. A partir de 50 un.: **R$ 1,70** cada (badge verde/azul "Desconto Atacado Aplicado!"). *(Faixa corrigida pela cliente: antes era 20–50 e 51+.)*
   - Card: "A partir de R$ 1,70/un (mín. 20 un.)". Modal/card com seletor rápido (20, 30, 50, 100 ou digitar) mostrando unitário e total na hora.
2. **Calendário Polaroide Imantada 2027 (12 meses, 12 memórias)** (Calendários 2027 / Polaroides)
   - **R$ 39,90** (kit completo, 12 meses imantados para geladeira/painel). Foto: calendários 2027 estilo polaroide (Março, Abril, Maio, Junho).
3. **Enfeite Árvore de Natal com Botton Personalizado** (Natal Personalizado / Bottons)
   - **R$ 15,00** a unidade. Quick-View: cor do laço/acabamento ou envio da foto via WhatsApp.
4. **Bolinhas para Árvore de Natal Personalizada** (Natal Personalizado)
   - Mínimo **3 un.**; **R$ 8,90** cada; exibir "Kit inicial 3 un. = R$ 26,70" e atualizar dinamicamente. Foto: bolinhas vermelhas e verdes na árvore.
5. **Polaroide Tradicional (Sem Ímã / Com Ímã)** (Polaroides)
   - Variações: "Sem Ímã (R$ 2,50/un)" ou "Imantada (R$ 3,90/un)"; valores editáveis; opção de pacote (ex.: kit com 10 fotos).
6. **Mini Polaroide (Sem Ímã / Com Ímã)** (Polaroides)
   - "Sem Ímã (R$ 1,90/un)" ou "Imantada (R$ 2,90/un)".
7. **Foto Ímãs Personalizados** (Bottons & Ímãs) – imantação total no verso. Kits oficiais:
   - 3 unidades: **R$ 29,40**
   - 6 unidades: **R$ 57,60**
   - 9 unidades: **R$ 85,50**
   - 12 unidades: **R$ 110,00**
8. **Bottons Personalizados (Alfinete)** (Bottons & Ímãs) – base editável R$ 5,00/un, ideal para eventos, brindes e mochilas.
9. **Chaveiros Bottons Personalizados** (Bottons & Ímãs) – base editável R$ 7,50/un, argola e corrente resistentes.
10. **Estrela Personalizada para Árvore de Natal** (Natal Personalizado) – **R$ 8,90** cada, foto enviada pelo WhatsApp (`assets/estrela-personalizada.jpg`).

---

## 4. Redirecionamento para WhatsApp (fluxo principal)

- Todo card e todo modal "Espiar" tem botão de compra para `https://wa.me/<número>?text=...`. Constante fácil de editar: `WHATSAPP_NUMBER = "5521983395272"`.
  - **Número oficial do WhatsApp da Jessy Criativa:** (21) 98339-5272 → formato `wa.me`: `5521983395272` (substitui o número de exemplo `5591999999999` do briefing original).
- Mensagem pré-preenchida:

```
Olá Jessy Criativa! 💖 Gostaria de fazer um pedido pelo site:
• Produto: [Nome do Produto]
• Opção/Acabamento: [Variação selecionada, se houver]
• Quantidade: [Qtd] un.
• Valor estimado: R$ [Total Calculado]

Como faço para enviar as fotos para personalização?
```
(na URL, quebras de linha codificadas como `%0A`)

- **Extra – Sacola de Orçamento Combinado:** ícone discreto "+ Sacola" para montar combos (ex.: Bolinhas + Polaroides + Calendário 2027) e enviar tudo em uma única mensagem pelo drawer da sacola no topo.

---

## 5. Seções extras e rodapé

- **"Como funciona seu pedido personalizado" (3 passos):**
  1. Escolha suas peças e quantidades no catálogo;
  2. Clique para ir ao WhatsApp com seu pedido pronto;
  3. Envie suas fotos pelo chat — nós montamos a arte com carinho e enviamos para você!
- **"Mimos e Memórias Reais"** (galeria polaroid / prova social): grade estilo mural com avaliações curtas (qualidade da impressão, cores vivas, cuidado na embalagem).
- **Dúvidas Frequentes** (accordion limpo): prazo de produção, como enviar fotos sem perder qualidade, tipos de papel/ímã, envios.
- **Rodapé (4 colunas, conforme HTML de referência):** Sobre a Jessy Criativa Personalizados; Departamentos; Contato (WhatsApp, E-mail, Horário); Meios de Pagamento (Pix, Cartão de Crédito). Botão flutuante de WhatsApp no canto inferior direito.

---

## 6. Animações e responsividade

- **Mobile-first:** zero overflow horizontal; botões com `min-h-[44px]`; filtros em drawer deslizante pela direita; busca acessível; categorias em carrossel horizontal com snap.
- **Animações:**
  - Fade-in escalonado dos cards ao carregar.
  - Zoom sutil (`scale-105`) na foto no hover desktop.
  - Transição `300ms cubic-bezier` ao abrir modais (Espiar) e drawers (Filtros e Sacola).
  - Feedback visual imediato ao alterar quantidades e ao atingir a faixa de desconto dos Mini Calendários (preço anima suavemente de R$ 1,80 para R$ 1,70).

---

## 7. Site de referência (confirmado pela cliente)

- **URL:** https://imagineese.com.br/produtos/ (página de produtos, `mpage=5`; parâmetros de rastreio `fbclid`/`utm_*` omitidos, vieram do Instagram)
- **Marca de referência:** Imagine-se – Impressão e Papelaria (tema Amazonas / Nuvemshop)
- **Print anexado:** [imagineese_print_catalogo.jpg](referencia/imagineese_print_catalogo.jpg)

**O que o print mostra (a seguir como modelo de estrutura):**
- Menu horizontal limpo e centralizado, com dropdowns (Início, Produtos físicos, Todos os arquivos, Natal, Calendários, etc.), abaixo do logo.
- Busca ("O que você está buscando?") à esquerda do header; à direita Atendimento, Minha conta e Meu carrinho.
- Breadcrumb "Início > Produtos" à esquerda; seletor de ordenação ("Mais vendidos") à direita.
- Sidebar esquerda: **Categorias** e **Filtrar por** (ex.: Quantidade, com checkboxes e contagem entre parênteses).
- Grid de 4 colunas, cards com cantos bem arredondados, foto real do produto em uso, borda inferior lilás, badge circular lilás de desconto ("14% OFF", "17% OFF") no canto superior esquerdo.
- Título centralizado abaixo da foto; preço riscado + preço atual em destaque; parcelamento ("2 x de R$5,00 sem juros").
- Aviso de cookies em faixa lilás na base e botão flutuante verde de WhatsApp no canto inferior direito.

**Decisões para a Jessy Criativa:** manter essa arquitetura (sidebar, grid, breadcrumb, ordenação, badge circular, card com foto real), usando a paleta e as regras do briefing acima. Não copiar logo, textos, fotos ou produtos da Imagine-se; o conteúdo é todo da Jessy.

---

## 8. Complemento da cliente (negócio, produtos e estilo)

- **Nome do negócio:** Jessy Criativa Personalizados (Jessy Criativa Personalizado).
- **Produtos com os quais o site trabalha:**
  - Polaroides Tradicional e Mini (imantada e sem ímã)
  - Foto Ímãs
  - Polaroide Calendário 2027
  - Mini Calendários
  - Bottons
  - Chaveiros Bottons
  - Enfeites para árvore de natal personalizados
  - "Entre outros produtos": o catálogo deve permitir cadastrar novos itens com facilidade.
- **Compra:** cada peça é fechada no WhatsApp, e cada produto tem o seu próprio botão que redireciona para a conversa.
- **Cores de referência:** Rosa, Lilás e Azul (valores exatos na seção 1).
- **Tipografia:** somente Open Sans. Nada de tipografia ou elementos genéricos de inteligência artificial.
- **Posicionamento:** o site deve transmitir autoridade e profissionalismo.
- **Estilo:** seguir o site de referência (seção 7).

---

## 9. Banner de entrada (carrossel)

- **Slide 1 – Natal Personalizado:** foto do enfeite em estrela com laço vermelho (`assets/banner-natal.jpg`), com fundo desfocado da própria foto, título "Sua foto, o seu Natal e a sua árvore cheia de memórias", botão "Ver Natal Personalizado" (filtra a categoria e leva à vitrine), selo "Feito com suas memórias" e chips com preços reais do catálogo.
- **Slide 2 – Calendários 2027 & Natal Personalizado:** banner anterior, com a foto dos calendários polaroide e dos enfeites.
- Troca automática a cada 7 s, que pausa ao passar o mouse, ao focar ou ao tocar. Também há setas (desktop), pontos de navegação e deslize no toque.
- O produto **Estrela Personalizada para Árvore de Natal** foi adicionado ao catálogo por R$ 8,90 cada.
