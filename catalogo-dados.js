/* ==========================================================================
   JESSY CRIATIVA PERSONALIZADOS - DADOS DA LOJA
   Edite este arquivo para trocar número, preços, textos e fotos.
   ========================================================================== */

/* >>> NÚMERO DO WHATSAPP (somente números: 55 + DDD + número) <<< */
const WHATSAPP_NUMBER = "5521983395272";

const LOJA = {
  nome: "Jessy Criativa Personalizados",
  telefoneExibicao: "(21) 98339-5272",
  horario: "Segunda a sexta, das 9h às 18h",   // EDITE: horário real de atendimento
  email: "",                                    // EDITE: coloque o e-mail para exibir no rodapé
  instagram: "https://www.instagram.com/",      // EDITE: link do perfil
  tiktok: "https://www.tiktok.com/"             // EDITE: link do perfil
};

const MSG_SAUDACAO = "Olá Jessy Criativa! 💖";

const CATEGORIAS = [
  { id: "todos",       nome: "Todos",               curto: "Todos" },
  { id: "polaroides",  nome: "Polaroides & Fotos",  curto: "Polaroides" },
  { id: "calendarios", nome: "Calendários 2027",    curto: "Calendários 2027" },
  { id: "natal",       nome: "Natal Personalizado", curto: "Natal" },
  { id: "bottons",     nome: "Bottons & Chaveiros", curto: "Bottons e Ímãs" }
];

const TIPOS = [
  { id: "com-ima", nome: "Com Ímã" },
  { id: "sem-ima", nome: "Sem Ímã" },
  { id: "kit",     nome: "Kit Completo" },
  { id: "atacado", nome: "Atacado / Lembrancinha" }
];

/* --------------------------------------------------------------------------
   PRODUTOS
   - preco.base .......... preço unitário padrão
   - preco.faixas ........ preço progressivo por quantidade (do maior "de" para o menor)
   - grupos .............. opções selecionáveis (tipo "variacao" pode mudar o preço)
   - qtdMin / qtdAtalhos . quantidade mínima e botões rápidos
   - imagens ............. [] = usa o espaço reservado com a logo ("Foto em breve")
   Para incluir fotos novas, coloque o arquivo na pasta assets/ e adicione o caminho.
   -------------------------------------------------------------------------- */
const PRODUTOS = [
  {
    id: "mini-calendarios-2027",
    nome: "Mini Calendários 2027 Personalizados",
    cats: ["calendarios"], tipos: ["atacado"], ranking: 1,
    badge: { l1: "Mín.", l2: "20 un.", tom: "azul" },
    imagens: ["assets/mini-calendarios-1.jpg", "assets/mini-calendarios-2.jpg"],
    focos: ["50% 52%", "55% 55%"],
    unidade: "un",
    preco: { base: 1.80, faixas: [ { de: 50, valor: 1.70, atacado: true }, { de: 20, valor: 1.80 } ] },
    qtdMin: 20, qtdAtalhos: [20, 30, 50, 100],
    card: { prefixo: "A partir de", preco: 1.70, sufixo: "/un", nota: "mín. 20 un." },
    descricao: "Mini calendário 2027 com a sua arte: logo, mensagem de fim de ano ou foto. Perfeito para lembrancinhas, brindes para clientes e presentes de Natal.",
    detalhes: ["Pedido mínimo de 20 unidades", "Quanto mais unidades, menor o valor de cada uma", "Arte montada por nós a partir do seu material"],
    grupos: []
  },
  {
    id: "calendario-polaroide-2027",
    nome: "Calendário Polaroide Imantado 2027 (12 meses, 12 memórias)",
    cats: ["calendarios", "polaroides"], tipos: ["com-ima", "kit"], ranking: 2,
    badge: { l1: "Novo", l2: "2027", tom: "lilas" },
    imagens: ["assets/calendario-polaroide.jpg", "assets/calendario-polaroide-2.jpg"],
    focos: ["50% 40%", "50% 50%"],
    unidade: "kit",
    preco: { base: 39.90 },
    qtdMin: 1, qtdAtalhos: [1, 2, 3, 5],
    card: { prefixo: "", preco: 39.90, sufixo: "", nota: "kit com 12 meses imantados" },
    descricao: "Kit completo com os 12 meses de 2027, cada mês com uma foto sua no estilo polaroide. Imantado para fixar na geladeira ou no painel.",
    detalhes: ["12 meses, 12 memórias", "Imantado: geladeira, painel ou qualquer superfície metálica", "Você escolhe as 12 fotos e envia pelo WhatsApp"],
    grupos: []
  },
  {
    id: "enfeite-arvore-botton",
    nome: "Enfeite Árvore de Natal com Botton Personalizado",
    cats: ["natal", "bottons"], tipos: [], ranking: 3,
    badge: { l1: "Natal", l2: "", tom: "rosa" },
    imagens: ["assets/enfeite-botton.jpg"],
    focos: ["50% 45%"],
    unidade: "un",
    preco: { base: 15.00 },
    qtdMin: 1, qtdAtalhos: [1, 2, 4, 6],
    card: { prefixo: "", preco: 15.00, sufixo: " a unidade", nota: "foto enviada pelo WhatsApp" },
    descricao: "Enfeite para a árvore de Natal com a sua foto e acabamento com laço. Uma forma carinhosa de pendurar as lembranças da família.",
    detalhes: ["Foto enviada por você no WhatsApp", "Acabamento com laço", "Ótimo para presentear"],
    grupos: [
      { id: "cor", rotulo: "Cor do acabamento", tipo: "opcao", opcoes: [
        { id: "vermelho", rotulo: "Vermelho" },
        { id: "verde", rotulo: "Verde" },
        { id: "combinar", rotulo: "Combinar no WhatsApp" }
      ] }
    ]
  },
  {
    id: "bolinhas-natal",
    nome: "Bolinhas para Árvore de Natal Personalizada",
    cats: ["natal"], tipos: [], ranking: 4,
    badge: { l1: "Mín.", l2: "3 un.", tom: "azul" },
    imagens: ["assets/bolinhas-1.jpg", "assets/bolinhas-2.jpg", "assets/bolinhas-3.jpg"],
    focos: ["50% 50%", "50% 78%", "40% 42%"],
    unidade: "un",
    preco: { base: 8.90 },
    qtdMin: 3, qtdAtalhos: [3, 6, 10, 20],
    card: { prefixo: "", preco: 8.90, sufixo: " cada", nota: "kit inicial 3 un." , kitInicial: true },
    descricao: "Bolinhas transparentes com a sua foto dentro, enfeitadas com laço de cetim e cordão dourado. Peça no mínimo 3 unidades.",
    detalhes: ["A partir de 3 unidades", "Laço de cetim e cordão dourado", "Você envia as fotos pelo WhatsApp"],
    grupos: [
      { id: "laco", rotulo: "Cor do laço", tipo: "opcao", opcoes: [
        { id: "vermelho", rotulo: "Vermelho" },
        { id: "verde", rotulo: "Verde" },
        { id: "dourado", rotulo: "Dourado" },
        { id: "misto", rotulo: "Misto (combinar no WhatsApp)" }
      ] }
    ]
  },
  {
    id: "estrela-personalizada",
    nome: "Estrela Personalizada para Árvore de Natal",
    cats: ["natal"], tipos: [], ranking: 5,
    badge: { l1: "Natal", l2: "", tom: "rosa" },
    imagens: ["assets/estrela-personalizada.jpg"],
    focos: ["50% 45%"],
    unidade: "un",
    preco: { base: 8.90 },
    qtdMin: 1, qtdAtalhos: [1, 3, 6, 10],
    card: { prefixo: "", preco: 8.90, sufixo: " cada", nota: "foto enviada pelo WhatsApp" },
    descricao: "Estrela acrílica personalizada com a sua foto dentro e laço de cetim para enfeitar a árvore de Natal.",
    detalhes: ["Acabamento com laço de cetim e cordão dourado", "Personalizada com a sua foto", "Você envia as fotos pelo WhatsApp"],
    grupos: [
      { id: "laco", rotulo: "Cor do laço", tipo: "opcao", opcoes: [
        { id: "vermelho", rotulo: "Vermelho" },
        { id: "verde", rotulo: "Verde" },
        { id: "dourado", rotulo: "Dourado" },
        { id: "combinar", rotulo: "Combinar no WhatsApp" }
      ] }
    ]
  },
  {
    id: "foto-imas",
    nome: "Foto Ímãs Personalizados",
    cats: ["bottons"], tipos: ["com-ima", "kit"], ranking: 6,
    badge: { l1: "Kits", l2: "Ímã", tom: "azul" },
    imagens: ["assets/foto-imas-1.jpg"],
    focos: ["50% 62%"],
    unidade: "kit",
    preco: { base: 29.40 },
    qtdMin: 1, qtdAtalhos: [1, 2, 3],
    card: { prefixo: "A partir de", preco: 29.40, sufixo: "", nota: "kits de 3, 6, 9 ou 12 un." },
    descricao: "Transforme suas fotos em ímãs de geladeira com imantação total no verso. Escolha o kit ideal: 3, 6, 9 ou 12 unidades.",
    detalhes: ["3 un.: R$ 29,40 • 6 un.: R$ 57,60", "9 un.: R$ 85,50 • 12 un.: R$ 110,00", "Imantação total no verso"],
    grupos: [
      { id: "kit", rotulo: "Escolha o kit", tipo: "variacao", opcoes: [
        { id: "3-un", rotulo: "Kit com 3 unidades", preco: 29.40 },
        { id: "6-un", rotulo: "Kit com 6 unidades", preco: 57.60 },
        { id: "9-un", rotulo: "Kit com 9 unidades", preco: 85.50 },
        { id: "12-un", rotulo: "Kit com 12 unidades", preco: 110.00 }
      ] }
    ]
  },
  {
    id: "polaroide-tradicional",
    nome: "Polaroide Tradicional (Sem Ímã / Com Ímã)",
    cats: ["polaroides"], tipos: ["sem-ima", "com-ima"], ranking: 7,
    badge: { l1: "Sem/com", l2: "ímã", tom: "lilas" },
    imagens: [],
    unidade: "un",
    preco: { base: 2.50 },
    qtdMin: 1, qtdAtalhos: [5, 10, 20, 30],
    qtdRotulos: { 10: "Kit 10 fotos" },
    card: { prefixo: "A partir de", preco: 2.50, sufixo: "/un", nota: "sem ímã ou imantada" },
    descricao: "Fotos no estilo polaroide, com a borda branca clássica. Escolha sem ímã ou imantada para a geladeira. Também há a opção de kit com 10 fotos.",
    detalhes: ["Valor final confirmado no atendimento", "Opção de kit com 10 fotos", "Imantada: manta magnética total no verso"],
    grupos: [
      { id: "acabamento", rotulo: "Acabamento", tipo: "variacao", opcoes: [
        { id: "sem-ima", rotulo: "Sem Ímã", preco: 2.50 },
        { id: "imantada", rotulo: "Imantada", preco: 3.90 }
      ] }
    ]
  },
  {
    id: "mini-polaroide",
    nome: "Mini Polaroide (Sem Ímã / Com Ímã)",
    cats: ["polaroides"], tipos: ["sem-ima", "com-ima"], ranking: 8,
    badge: { l1: "Mini", l2: "", tom: "lilas" },
    imagens: [],
    unidade: "un",
    preco: { base: 1.90 },
    qtdMin: 1, qtdAtalhos: [10, 20, 30, 50],
    qtdRotulos: { 10: "Kit 10 fotos" },
    card: { prefixo: "A partir de", preco: 1.90, sufixo: "/un", nota: "sem ímã ou imantada" },
    descricao: "A versão mini da polaroide: ótima para murais, cartões, lembrancinhas e para guardar várias memórias. Disponível sem ímã ou imantada.",
    detalhes: ["Tamanho mini", "Valor final confirmado no atendimento", "Imantada: manta magnética total no verso"],
    grupos: [
      { id: "acabamento", rotulo: "Acabamento", tipo: "variacao", opcoes: [
        { id: "sem-ima", rotulo: "Sem Ímã", preco: 1.90 },
        { id: "imantada", rotulo: "Imantada", preco: 2.90 }
      ] }
    ]
  },
  {
    id: "bottons-alfinete",
    nome: "Bottons Personalizados (Alfinete)",
    cats: ["bottons"], tipos: ["atacado"], ranking: 9,
    badge: { l1: "Evento", l2: "", tom: "rosa" },
    imagens: [],
    unidade: "un",
    preco: { base: 5.00 },
    qtdMin: 1, qtdAtalhos: [10, 20, 50, 100],
    card: { prefixo: "", preco: 5.00, sufixo: "/un", nota: "com alfinete" },
    descricao: "Botton com alfinete e a sua arte. Ideal para eventos, brindes, equipes e para decorar mochilas.",
    detalhes: ["Valor final confirmado no atendimento", "Ideal para eventos, brindes e mochilas", "Arte montada por nós"],
    grupos: []
  },
  {
    id: "chaveiros-bottons",
    nome: "Chaveiros Bottons Personalizados",
    cats: ["bottons"], tipos: ["atacado"], ranking: 10,
    badge: { l1: "Brinde", l2: "", tom: "rosa" },
    imagens: [],
    unidade: "un",
    preco: { base: 7.50 },
    qtdMin: 1, qtdAtalhos: [5, 10, 20, 50],
    card: { prefixo: "", preco: 7.50, sufixo: "/un", nota: "argola e corrente resistentes" },
    descricao: "Chaveiro botton com a sua arte, argola e corrente resistentes. Uma lembrança útil para o dia a dia.",
    detalhes: ["Valor final confirmado no atendimento", "Argola e corrente resistentes", "Ótimo para brindes e presentes"],
    grupos: []
  }
];

const FAQ = [
  { q: "Qual é o prazo de produção?",
    a: "O prazo depende do produto e da quantidade do pedido. Combinamos a data exata com você no WhatsApp, antes de fechar o pedido." },
  { q: "Como envio minhas fotos sem perder qualidade?",
    a: "Envie as fotos pelo WhatsApp como <strong>documento</strong> (clipe &rarr; Documento) ou direto da galeria, em tamanho original. Assim a imagem chega sem compressão e a impressão fica nítida." },
  { q: "Quais são os tipos de ímã e acabamento?",
    a: "Temos peças sem ímã e imantadas, com manta magnética total no verso, ideais para geladeira e painéis. Os detalhes de acabamento de cada pedido são confirmados no atendimento." },
  { q: "Vocês enviam para todo o Brasil?",
    a: "Sim, enviamos para todo o Brasil. O frete é combinado pelo WhatsApp, conforme o seu CEP." },
  { q: "Posso misturar produtos no mesmo pedido?",
    a: "Pode! Use o botão <strong>+ Sacola</strong> nos produtos, monte o seu combo e envie tudo em uma única mensagem pelo WhatsApp." }
];
