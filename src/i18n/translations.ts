import type { Category } from "@/data/menu";
import { menuTranslations, type ProductCopy } from "./menu-translations";

export type Locale = "pt" | "en" | "ja";

type LegalDoc = {
  title: string;
  accent: string;
  lead: string;
  sections: { title: string; body: string[] }[];
};

export type Dictionary = {
  langAttr: string;
  code: string;
  label: string;
  nav: {
    home: string;
    menu: string;
    builder: string;
    about: string;
    contact: string;
    openMenu: string;
    close: string;
    cartLabel: string;
    tagline: string;
    hours: string;
    address: string;
    langAria: string;
  };
  preloader: string[];
  hero: {
    leadBold: string;
    leadRest: string;
    orderNow: string;
    buildRound: string;
  };
  marquee: string[];
  kaiten: {
    titleA: string;
    titleEm: string;
    addAria: string;
  };
  anatomy: {
    titleA: string;
    titleEm: string;
    layers: { title: string; text: string }[];
  };
  editorial: {
    manifesto: string;
    capKnife: string;
    capCounter: string;
    noteA: string;
    noteB: string;
    noteEm: string;
    noteBody: string;
    noteLink: string;
  };
  deck: {
    titleA: string;
    titleEm: string;
    viewAll: string;
  };
  reviews: {
    titleA: string;
    titleEm: string;
    meta: string;
    viewAll: string;
    items: { name: string; order: string; quote: string }[];
  };
  footer: {
    titleA: string;
    titleEm: string;
    cta: string;
    hours: string;
    address: string;
    terms: string;
    privacy: string;
    cookies: string;
  };
  card: {
    grab: string;
    flipFront: string;
    flipBack: string;
  };
  cart: {
    title: string;
    empty: string;
    viewMenu: string;
    delivery: string;
    pickup: string;
    name: string;
    address: string;
    total: string;
    whatsapp: string;
    clear: string;
    waIntro: string;
    waTotal: string;
    waType: string;
    waName: string;
    waAddress: string;
    customRound: string;
    piecesUnit: string;
  };
  menuPage: {
    title: string;
    lead: string;
    all: string;
    search: string;
    empty: string;
    reset: string;
    categories: Record<Category, string>;
    categoryNotes: Record<Category, string>;
    barca: { title: string; body: string; cta: string; waMsg: string };
  };
  products: Record<string, ProductCopy>;
  roundPieces: Record<string, string>;
  builderPage: {
    titleA: string;
    titleEm: string;
    lead: string;
    piecesLabel: string;
    emptyBoard: string;
    clear: string;
    commit: string;
    removeTitle: string;
  };
  aboutPage: {
    titleA: string;
    titleEm: string;
    lead: string;
    rules: { title: string; text: string }[];
    boxTitle: string;
    boxBody: string;
    cta: string;
  };
  contactPage: {
    titleA: string;
    titleEm: string;
    lead: string;
    hours: string;
    counter: string;
    directTitle: string;
    directBody: string;
    openWa: string;
    nameLabel: string;
    namePlaceholder: string;
    topicLabel: string;
    topics: string[];
    msgLabel: string;
    msgPlaceholder: string;
    submit: string;
    sentNote: string;
    waHello: string;
    waTopic: string;
    waMsg: string;
  };
  bio: {
    tagline: string;
    delivery: string;
    menu: string;
    event: string;
    siteLink: string;
    copied: string;
    waDelivery: string;
  };
  legal: {
    tabs: { terms: string; privacy: string; cookies: string };
    footPrefix: string;
    footLink: string;
    terms: LegalDoc;
    privacy: LegalDoc;
    cookies: LegalDoc;
  };
  notFound: {
    title: string;
    lead: string;
    cta: string;
  };
};

export const translations: Record<Locale, Dictionary> = {
  pt: {
    langAttr: "pt-BR",
    code: "PT",
    label: "Português",
    nav: {
      home: "Início",
      menu: "Cardápio",
      builder: "Monte sua rodada",
      about: "A Kaisō",
      contact: "Contato",
      openMenu: "Menu",
      close: "Fechar",
      cartLabel: "Abrir pedido",
      tagline: "Sushi Kaisō · sushi por rodadas",
      hours: "Ter a Dom · 18h às 23h30",
      address: "Endereço",
      langAria: "Selecionar idioma",
    },
    preloader: [
      "Preparando o shari",
      "Afiando a yanagiba",
      "Montando os pratos",
      "Enrolando na hora",
      "Servindo a rodada",
    ],
    hero: {
      leadBold: "Sushi Kaisō.",
      leadRest: "Peixe cortado na hora, arroz morno e a mesa sempre pedindo mais uma rodada.",
      orderNow: "Pedir agora",
      buildRound: "Monte sua rodada",
    },
    marquee: [
      "SUSHI KAISŌ",
      "SUSHI POR RODADAS",
      "CORTE NA HORA",
      "ARROZ MORNO",
      "MAIS UMA RODADA?",
    ],
    kaiten: {
      titleA: "Passou na frente,",
      titleEm: "pegou.",
      addAria: "Adicionar",
    },
    anatomy: {
      titleA: "Quatro camadas,",
      titleEm: "zero atalho.",
      layers: [
        { title: "Gergelim tostado", text: "Branco e preto, passado na frigideira seca antes de envolver o arroz." },
        { title: "Shari morno", text: "Arroz japonês temperado no vinagre de arroz na temperatura ideal." },
        { title: "Nori crocante", text: "Alga tostada em folha inteira que preserva o estalo até a mordida." },
        { title: "Corte de salmão", text: "Lombo alto fatiado na yanagiba na hora, ao lado de cream cheese cremoso." },
      ],
    },
    editorial: {
      manifesto:
        "Na Kaisō, técnica japonesa encontra sabor sem cerimônia. Faca afiada, arroz no ponto, cortes limpos e a mesa sempre pedindo mais uma rodada.",
      capKnife: "Corte limpo na yanagiba",
      capCounter: "Balcão aceso até o último pedido",
      noteA: "Menos cerimônia.",
      noteB: "Mais",
      noteEm: "sabor.",
      noteBody:
        "Respeitamos o corte, a temperatura do shari e o tempo da alga. O resto é conversa boa, shoyu na medida e prato rodando na mesa.",
      noteLink: "Conhecer a Kaisō",
    },
    deck: {
      titleA: "Favoritos da",
      titleEm: "Kaisō.",
      viewAll: "Ver cardápio completo",
    },
    reviews: {
      titleA: "Quem prova,",
      titleEm: "volta.",
      meta: "Avaliações reais no Google",
      viewAll: "Ver todas no Google",
      items: [
        {
          name: "Raquel Castro",
          order: "Google · Porto Alegre",
          quote:
            "Atendimento excelente! Sushi impecável, qualidade ótima, ingredientes frescos, tamanho que impressiona. Atualmente meu TOP 1 em Porto Alegre. Recomendadíssimo!",
        },
        {
          name: "Patricia Petroski",
          order: "Google · Combo Kaisō Lovers",
          quote:
            "Sushi e sashimi perfeitos! Adoro o combo Kaiso Lovers! O tempero e o preparo exímio; simplesmente delicioso! E vem tudo super bem embalado.",
        },
        {
          name: "Samu Gonçalves",
          order: "Google · Guia local",
          quote:
            "Amo de paixão, pra mim o melhor sushi da cidade! Peças generosas e com um sabor maravilhoso! Atendimento também perfeito! Sem arrependimento em nenhum pedido.",
        },
        {
          name: "Juliana Carvalho",
          order: "Google · Poke & Delivery",
          quote:
            "Um dos melhores sushis de POA. Atendimento é excelente, entrega rápida e sempre um motoboy educado. O Poke é brutal de gostoso!",
        },
        {
          name: "Lisiane Bizarro",
          order: "Google · Combinado Salmão",
          quote:
            "Sushi autêntico, fresco e combinados bem servidos. Meu favorito é o combinado de salmão. O poke é uma refeição completa, maravilhoso.",
        },
        {
          name: "Daniela Hiromi Okido",
          order: "Google · Avaliação no Google",
          quote:
            "O Kaisō é, sem dúvidas, um dos melhores sushis da cidade. O cuidado e a qualidade dos produtos são incríveis. Os donos são gentis e atenciosos! Recomendo 100%!",
        },
      ],
    },
    footer: {
      titleA: "Mais uma",
      titleEm: "rodada?",
      cta: "Abrir o cardápio",
      hours: "Horário",
      address: "Endereço",
      terms: "Termos",
      privacy: "Privacidade",
      cookies: "Cookies",
    },
    card: {
      grab: "Pegar",
      flipFront: "Mostrar frente",
      flipBack: "Ver ingredientes",
    },
    cart: {
      title: "Pedido",
      empty: "Sua sacola ainda está vazia.",
      viewMenu: "Ver o cardápio",
      delivery: "Delivery",
      pickup: "Retirada",
      name: "Seu nome",
      address: "Endereço de entrega",
      total: "Total",
      whatsapp: "Enviar pelo WhatsApp",
      clear: "Limpar a mesa",
      waIntro: "Olá, Sushi Kaisō! Quero fazer um pedido:",
      waTotal: "Total",
      waType: "Tipo",
      waName: "Nome",
      waAddress: "Endereço",
      customRound: "Rodada personalizada",
      piecesUnit: "peças",
    },
    menuPage: {
      title: "Cardápio",
      lead: "Combinados, combos, peças, temakis, poke, pratos quentes, acompanhamentos e bebidas da Sushi Kaisō.",
      all: "Todos",
      search: "Buscar combinado, salmão, yakisoba, temaki...",
      empty: "Nenhum prato encontrado para",
      reset: "Mostrar todo o cardápio",
      categories: menuTranslations.pt.categories,
      categoryNotes: menuTranslations.pt.categoryNotes,
      barca: menuTranslations.pt.barca,
    },
    products: menuTranslations.pt.products,
    roundPieces: menuTranslations.pt.roundPieces,
    builderPage: {
      titleA: "Monte sua",
      titleEm: "rodada",
      lead: "Escolha até 12 peças avulsas. Cada clique coloca a peça na tábua geta — clique nela para tirar.",
      piecesLabel: "peças",
      emptyBoard: "Clique nas peças ao lado para montar sua tábua.",
      clear: "Limpar tábua",
      commit: "Jogar rodada no pedido",
      removeTitle: "Remover",
    },
    aboutPage: {
      titleA: "Sushi",
      titleEm: "Kaisō.",
      lead: "Na Sushi Kaisō, unimos o cuidado da cozinha japonesa tradicional com cortes generosos pensados para compartilhar à mesa.",
      rules: [
        { title: "Arroz na temperatura da mão", text: "Shari gelado mata o sabor do peixe. Servimos morno, solto e temperado no vinagre de arroz na hora." },
        { title: "Um corte, sem serrar", text: "A yanagiba desliza uma única vez pelo lombo do peixe. A fibra fica inteira e o brilho aparece na boca." },
        { title: "Nori que estala", text: "Alga murcha não entra na tábua. Os temakis e gunkans saem por último para chegar crocantes." },
        { title: "Sempre cabe mais uma", text: "Cada rodada sai na hora do pedido — peixe fresco, equilíbrio e sabor para dividir à mesa." },
      ],
      boxTitle: "Sem frescura, com precisão.",
      boxBody: "Você pode comer de hashi ou com a mão, pedir uma barca inteira ou montar sua própria tábua peça por peça. O que não negociamos é o frescor do corte.",
      cta: "Ver o cardápio",
    },
    contactPage: {
      titleA: "Contato &",
      titleEm: "pedidos",
      lead: "Delivery, retirada no balcão ou barcas sob encomenda para reunir a galera.",
      hours: "Horário",
      counter: "Balcão",
      directTitle: "Atendimento direto",
      directBody: "Montamos sua rodada na hora. Se preferir, fale direto no WhatsApp da casa.",
      openWa: "Abrir WhatsApp",
      nameLabel: "Seu nome",
      namePlaceholder: "Como podemos te chamar?",
      topicLabel: "Assunto",
      topics: ["Pedido / Evento", "Barca para grupo", "Reserva de balcão", "Outro assunto"],
      msgLabel: "Mensagem",
      msgPlaceholder: "Conte quantas pessoas, data ou dúvida...",
      submit: "Preparar no WhatsApp",
      sentNote: "Abrimos a mensagem pronta no WhatsApp. Se não abriu, clique no link ao lado.",
      waHello: "Olá, Sushi Kaisō!",
      waTopic: "Assunto",
      waMsg: "Mensagem",
    },
    bio: {
      tagline: "Sushi por rodadas · Delivery e Balcão",
      delivery: "PEDIR MEU DELIVERY",
      menu: "MENU KAISŌ",
      event: "FAZER UM EVENTO",
      siteLink: "Acessar site completo",
      copied: "Link copiado!",
      waDelivery: "Olá, Sushi Kaisō! Quero pedir meu delivery.",
    },
    legal: {
      tabs: { terms: "Termos de uso", privacy: "Privacidade", cookies: "Cookies" },
      footPrefix: "Precisa falar com a equipe? Acesse a página de",
      footLink: "contato",
      terms: {
        title: "Termos de",
        accent: "uso.",
        lead: "Tudo explicado de forma direta sobre o cardápio, montagem de pedidos e atendimento na Sushi Kaisō.",
        sections: [
          { title: "Cardápio e disponibilidade", body: ["As fotos do cardápio são ilustrativas e a montagem das peças pode variar conforme o corte do dia. Ingredientes, valores e disponibilidade são confirmados pela equipe no atendimento."] },
          { title: "Confirmação do pedido", body: ["Adicionar peças à sacola ou abrir a mensagem no WhatsApp não finaliza a compra automaticamente. O pedido só é confirmado após retorno da equipe validando itens, valor final, prazo e entrega.", "Eventuais taxas de entrega são informadas antes da confirmação e o site não faz cobrança online."] },
          { title: "Delivery e retirada", body: ["A área de entrega, o ponto de retirada no balcão e o tempo estimado de preparo são alinhados diretamente no atendimento."] },
          { title: "Alergênicos e restrições", body: ["Nossas peças levam peixe cru, crustáceos, gergelim, soja, glúten e laticínios em áreas compartilhadas. Informe qualquer restrição alimentar antes de confirmar o pedido."] },
        ],
      },
      privacy: {
        title: "Política de",
        accent: "privacidade.",
        lead: "Transparência sobre como a Sushi Kaisō trata seus dados ao montar sua rodada e enviar seu pedido.",
        sections: [
          { title: "O que fica salvo no seu dispositivo", body: ["A sacola utiliza o armazenamento local do navegador (localStorage) para guardar peças e quantidades escolhidas, evitando que você perca sua seleção ao voltar ao site."] },
          { title: "Dados do pedido", body: ["Nome e endereço informados na sacola ou no contato servem apenas para montar a mensagem de atendimento e não ficam armazenados em servidor próprio."] },
          { title: "Envio pelo WhatsApp", body: ["O texto preparado abre no WhatsApp e o envio depende da sua confirmação. O site não coleta dados de cartão nem processa pagamentos."] },
          { title: "Direitos do titular (LGPD)", body: ["Você pode solicitar acesso, correção ou exclusão de dados compartilhados com nossa equipe a qualquer momento pela página de contato."] },
        ],
      },
      cookies: {
        title: "Política de",
        accent: "cookies.",
        lead: "O que fica salvo no seu navegador enquanto você monta o pedido na Sushi Kaisō — sem rastreamento oculto.",
        sections: [
          { title: "Sem cookies de anúncios", body: ["O site Sushi Kaisō não instala cookies publicitários, pixels de redes sociais nem rastreadores comportamentais de terceiros."] },
          { title: "Armazenamento local", body: ["Usamos o localStorage do seu navegador apenas para guardar os itens da sacola e o idioma escolhido."] },
          { title: "Como limpar", body: ["Você pode limpar os dados a qualquer momento esvaziando a sacola ou apagando os dados do site nas configurações do navegador."] },
        ],
      },
    },
    notFound: {
      title: "Página não encontrada",
      lead: "Esse caminho não existe, mas o cardápio da Kaisō está logo ali.",
      cta: "Voltar para o início",
    },
  },

  en: {
    langAttr: "en",
    code: "EN",
    label: "English",
    nav: {
      home: "Home",
      menu: "Menu",
      builder: "Build your board",
      about: "About Kaisō",
      contact: "Contact",
      openMenu: "Menu",
      close: "Close",
      cartLabel: "Open order",
      tagline: "Sushi Kaisō · round after round",
      hours: "Tue to Sun · 6pm to 11:30pm",
      address: "Address",
      langAria: "Select language",
    },
    preloader: [
      "Seasoning the shari",
      "Sharpening the yanagiba",
      "Plating each piece",
      "Rolling to order",
      "Serving the round",
    ],
    hero: {
      leadBold: "Sushi Kaisō.",
      leadRest: "Fish sliced to order, warm seasoned rice, and a table always ready for one more round.",
      orderNow: "Order now",
      buildRound: "Build your board",
    },
    marquee: [
      "SUSHI KAISŌ",
      "ROUND AFTER ROUND",
      "SLICED TO ORDER",
      "WARM SHARI",
      "ONE MORE ROUND?",
    ],
    kaiten: {
      titleA: "Passed in front,",
      titleEm: "grab it.",
      addAria: "Add",
    },
    anatomy: {
      titleA: "Four layers,",
      titleEm: "zero shortcuts.",
      layers: [
        { title: "Toasted sesame", text: "White and black seeds lightly toasted in a dry pan before coating the rice." },
        { title: "Warm shari", text: "Japanese short-grain rice seasoned with rice vinegar at body temperature." },
        { title: "Crisp nori", text: "Whole roasted seaweed sheets that keep their snap right to the bite." },
        { title: "Salmon cut", text: "Thick loin sliced fresh on the yanagiba alongside cool cream cheese." },
      ],
    },
    editorial: {
      manifesto:
        "At Kaisō, Japanese craft meets effortless flavor. Sharp blades, warm rice, clean cuts, and a table always asking for one more round.",
      capKnife: "Clean slice on the yanagiba",
      capCounter: "Counter lit until the last order",
      noteA: "Less ceremony.",
      noteB: "More",
      noteEm: "flavor.",
      noteBody:
        "We respect the cut, the shari temperature, and the crispness of the nori. Everything else is good conversation, balanced soy, and plates moving across the table.",
      noteLink: "Discover Kaisō",
    },
    deck: {
      titleA: "Favorites at",
      titleEm: "Kaisō.",
      viewAll: "View full menu",
    },
    reviews: {
      titleA: "One taste,",
      titleEm: "hooked.",
      meta: "Real Google reviews",
      viewAll: "See all on Google",
      items: [
        {
          name: "Raquel Castro",
          order: "Google · Porto Alegre",
          quote:
            "Excellent service! Impeccable sushi, outstanding quality, fresh ingredients, and impressive piece sizes. Currently my #1 in Porto Alegre. Highly recommended!",
        },
        {
          name: "Patricia Petroski",
          order: "Google · Kaisō Lovers Combo",
          quote:
            "Perfect sushi and sashimi! I love the Kaiso Lovers combo! Masterful seasoning and preparation — simply delicious, and everything arrives impeccably packed.",
        },
        {
          name: "Samu Gonçalves",
          order: "Google · Local Guide",
          quote:
            "I absolutely love it — for me, the best sushi in town! Generous pieces with wonderful flavor and flawless service. Never regretted a single order.",
        },
        {
          name: "Juliana Carvalho",
          order: "Google · Poke & Delivery",
          quote:
            "One of the best sushis in Porto Alegre. Great service, fast delivery, and super polite couriers. The Poke bowl is insanely good!",
        },
        {
          name: "Lisiane Bizarro",
          order: "Google · Salmon Platter",
          quote:
            "Authentic, fresh sushi with generous platters. My favorite is the Salmon Platter, and the Poke is a complete, wonderful meal.",
        },
        {
          name: "Daniela Hiromi Okido",
          order: "Google · Verified Review",
          quote:
            "Kaisō is undoubtedly one of the best sushi spots in the city. The care and ingredient quality are incredible, and the owners are so kind and attentive. 100% recommend!",
        },
      ],
    },
    footer: {
      titleA: "One more",
      titleEm: "round?",
      cta: "Open menu",
      hours: "Hours",
      address: "Address",
      terms: "Terms",
      privacy: "Privacy",
      cookies: "Cookies",
    },
    card: {
      grab: "Add",
      flipFront: "Show front",
      flipBack: "View ingredients",
    },
    cart: {
      title: "Order",
      empty: "Your bag is empty.",
      viewMenu: "Browse menu",
      delivery: "Delivery",
      pickup: "Pickup",
      name: "Your name",
      address: "Delivery address",
      total: "Total",
      whatsapp: "Send via WhatsApp",
      clear: "Clear bag",
      waIntro: "Hi Sushi Kaisō! I'd like to place an order:",
      waTotal: "Total",
      waType: "Type",
      waName: "Name",
      waAddress: "Address",
      customRound: "Custom board",
      piecesUnit: "pcs",
    },
    menuPage: {
      title: "Menu",
      lead: "Platters, combos, sushi portions, temaki, poke bowls, hot dishes, sides, and chilled drinks from Sushi Kaisō.",
      all: "All",
      search: "Search platter, salmon, yakisoba, temaki...",
      empty: "No items found for",
      reset: "Show full menu",
      categories: menuTranslations.en.categories,
      categoryNotes: menuTranslations.en.categoryNotes,
      barca: menuTranslations.en.barca,
    },
    products: menuTranslations.en.products,
    roundPieces: menuTranslations.en.roundPieces,
    builderPage: {
      titleA: "Build your",
      titleEm: "board",
      lead: "Pick up to 12 individual pieces. Each tap drops onto the wooden geta board — tap a piece to remove it.",
      piecesLabel: "pcs",
      emptyBoard: "Tap any piece on the right to start building your board.",
      clear: "Clear board",
      commit: "Add board to order",
      removeTitle: "Remove",
    },
    aboutPage: {
      titleA: "Sushi",
      titleEm: "Kaisō.",
      lead: "At Sushi Kaisō, we pair traditional Japanese technique with generous cuts built to share around the table.",
      rules: [
        { title: "Rice at hand temperature", text: "Cold shari dulls the fish. Ours is served warm, airy, and freshly seasoned with rice vinegar." },
        { title: "One clean slice", text: "The yanagiba glides once through the loin, keeping the texture intact and glossy." },
        { title: "Nori that snaps", text: "Soggy seaweed never leaves the counter. Temaki and gunkan are assembled last for crunch." },
        { title: "Always room for one more", text: "Every round is crafted to order — fresh fish, balance, and flavor meant to be shared." },
      ],
      boxTitle: "No fuss, pure precision.",
      boxBody: "Eat with chopsticks or by hand, order a full wooden boat or craft your exact board piece by piece. The only thing we never compromise is the cut.",
      cta: "Explore the menu",
    },
    contactPage: {
      titleA: "Contact &",
      titleEm: "orders",
      lead: "Delivery, counter pickup, or custom boats prepared for your gathering.",
      hours: "Hours",
      counter: "Counter",
      directTitle: "Direct support",
      directBody: "We prepare your round fresh to order. Reach us directly on WhatsApp.",
      openWa: "Open WhatsApp",
      nameLabel: "Your name",
      namePlaceholder: "What should we call you?",
      topicLabel: "Topic",
      topics: ["Order / Event", "Group boat", "Counter booking", "Other"],
      msgLabel: "Message",
      msgPlaceholder: "Tell us party size, date, or questions...",
      submit: "Open in WhatsApp",
      sentNote: "Your message opened in WhatsApp. If it didn't open, use the direct link.",
      waHello: "Hi Sushi Kaisō!",
      waTopic: "Topic",
      waMsg: "Message",
    },
    bio: {
      tagline: "Round after round · Delivery & Counter",
      delivery: "ORDER DELIVERY",
      menu: "KAISŌ MENU",
      event: "BOOK AN EVENT",
      siteLink: "Visit full website",
      copied: "Link copied!",
      waDelivery: "Hi Sushi Kaisō! I'd like to order delivery.",
    },
    legal: {
      tabs: { terms: "Terms of use", privacy: "Privacy", cookies: "Cookies" },
      footPrefix: "Need to talk to our team? Visit our",
      footLink: "contact page",
      terms: {
        title: "Terms of",
        accent: "use.",
        lead: "Clear terms covering the Sushi Kaisō menu, order confirmation, delivery, and pickup.",
        sections: [
          { title: "Menu & availability", body: ["Menu photos are illustrative and presentation may vary with the day's catch. Pricing and availability are confirmed directly by our team."] },
          { title: "Order confirmation", body: ["Adding items to your bag or opening WhatsApp does not automatically complete a purchase. Orders are confirmed directly with our team.", "Delivery fees are shared before confirmation and no online payment is charged on this site."] },
          { title: "Delivery & pickup", body: ["Delivery coverage, pickup timing, and preparation windows are confirmed during WhatsApp service."] },
          { title: "Allergens", body: ["Our dishes contain raw fish, shellfish, sesame, soy, gluten, and dairy prepared in shared spaces. Let us know about any allergy before confirming."] },
        ],
      },
      privacy: {
        title: "Privacy",
        accent: "policy.",
        lead: "How Sushi Kaisō handles bag storage, order details, and WhatsApp communication.",
        sections: [
          { title: "Stored on your device", body: ["Your bag uses browser localStorage to preserve selected items and quantities across visits."] },
          { title: "Order details", body: ["Your name and delivery address are only used to compose your WhatsApp order message and are not stored on our servers."] },
          { title: "WhatsApp messaging", body: ["Messages only send when you confirm inside WhatsApp. We never collect card numbers on this website."] },
          { title: "Your rights", body: ["You may request access, correction, or deletion of shared information at any time via our contact page."] },
        ],
      },
      cookies: {
        title: "Cookie",
        accent: "policy.",
        lead: "Full transparency on local browser storage at Sushi Kaisō — zero hidden tracking.",
        sections: [
          { title: "No ad trackers", body: ["Sushi Kaisō does not place advertising cookies, social tracking pixels, or third-party behavioral analytics."] },
          { title: "Local storage", body: ["We only use localStorage to keep your order bag and chosen display language."] },
          { title: "Clearing data", body: ["Clear your bag anytime or erase site data in your browser privacy settings."] },
        ],
      },
    },
    notFound: {
      title: "Page not found",
      lead: "That route doesn't exist, but the Kaisō menu is right around the corner.",
      cta: "Back to home",
    },
  },

  ja: {
    langAttr: "ja",
    code: "日本語",
    label: "日本語",
    nav: {
      home: "ホーム",
      menu: "メニュー",
      builder: "お好みボード",
      about: "海層について",
      contact: "お問い合わせ",
      openMenu: "メニュー",
      close: "閉じる",
      cartLabel: "注文を開く",
      tagline: "Sushi Kaisō · 握りたての一貫",
      hours: "火〜日 · 18:00〜23:30",
      address: "住所",
      langAria: "言語を選択",
    },
    preloader: [
      "シャリを整えています",
      "柳刃を研いでいます",
      "一貫ずつ握っています",
      "海苔を巻いています",
      "まもなくご提供します",
    ],
    hero: {
      leadBold: "Sushi Kaisō.",
      leadRest: "切りたての鮮魚、人肌のシャリ。もう一皿を頼みたくなる食卓へ。",
      orderNow: "今すぐ注文",
      buildRound: "お好みボードを作る",
    },
    marquee: [
      "SUSHI KAISŌ",
      "握りたての一貫",
      "切りたての鮮魚",
      "人肌のシャリ",
      "もう一皿いかが？",
    ],
    kaiten: {
      titleA: "流れてきたら、",
      titleEm: "迷わず一皿。",
      addAria: "注文に追加",
    },
    anatomy: {
      titleA: "四つの層、",
      titleEm: "妥協なし。",
      layers: [
        { title: "焙煎ごま", text: "白ごまと黒ごまを乾煎りし、香り高くシャリを包みます。" },
        { title: "人肌のシャリ", text: "米酢で丁寧に仕上げた、ほどよい温もりの日本米。" },
        { title: "パリッとした海苔", text: "噛んだ瞬間に香ばしく弾ける、全形焼き海苔を使用。" },
        { title: "厚切りサーモン", text: "注文ごとに柳刃で引くサーモンと、滑らかなクリームチーズ。" },
      ],
    },
    editorial: {
      manifesto:
        "海層では、日本の職人の技を気取らず楽しめます。研ぎ澄ました包丁、人肌のシャリ、美しい切り付け。食卓にはいつも次の一皿が並びます。",
      capKnife: "柳刃による美しい切り付け",
      capCounter: "最後の一貫まで灯るカウンター",
      noteA: "気取らず、",
      noteB: "もっと",
      noteEm: "美味しく。",
      noteBody:
        "ネタの切り付け、シャリの温度、海苔の食感だけは妥協しません。あとは心地よい会話と、次々届くお寿司を楽しむだけです。",
      noteLink: "海層のこだわりを見る",
    },
    deck: {
      titleA: "海層の",
      titleEm: "定番人気。",
      viewAll: "全メニューを見る",
    },
    reviews: {
      titleA: "一度食べたら、",
      titleEm: "また来たくなる。",
      meta: "Googleのリアルな口コミ",
      viewAll: "Googleですべて見る",
      items: [
        {
          name: "Raquel Castro",
          order: "Google · ポルトアレグレ",
          quote:
            "接客も最高！お寿司は完璧でネタも新鮮、一貫のサイズ感にも感動。今のところポルトアレグレで私の中のNo.1です。心からおすすめ！",
        },
        {
          name: "Patricia Petroski",
          order: "Google · 海層ラバーズ盛り",
          quote:
            "お寿司もお刺身も完璧！海層ラバーズコンボが大好きです。味付けも仕込みも丁寧で本当に美味しく、梱包もとても綺麗です。",
        },
        {
          name: "Samu Gonçalves",
          order: "Google · ローカルガイド",
          quote:
            "街で一番美味しいお寿司！ネタが大きくて味も抜群、対応も完璧です。何度頼んでも毎回大満足。",
        },
        {
          name: "Juliana Carvalho",
          order: "Google · ポケ＆デリバリー",
          quote:
            "ポルトアレグレ屈指のお寿司。対応も配達も迅速で丁寧。ポケ丼が驚くほど美味しいです！",
        },
        {
          name: "Lisiane Bizarro",
          order: "Google · サーモン盛り合わせ",
          quote:
            "本格的で新鮮、盛り合わせもボリューム満点。お気に入りはサーモン盛り合わせ。ポケも満足感たっぷりで絶品です。",
        },
        {
          name: "Daniela Hiromi Okido",
          order: "Google · 口コミ",
          quote:
            "間違いなく街で最高レベルのお寿司屋さん。素材の質と丁寧な仕事ぶりが素晴らしく、オーナーご夫妻も親切で温かいです。100%おすすめ！",
        },
      ],
    },
    footer: {
      titleA: "もう一皿、",
      titleEm: "いかが？",
      cta: "メニューを開く",
      hours: "営業時間",
      address: "住所",
      terms: "利用規約",
      privacy: "プライバシー",
      cookies: "クッキー",
    },
    card: {
      grab: "追加する",
      flipFront: "表を見る",
      flipBack: "食材を見る",
    },
    cart: {
      title: "ご注文",
      empty: "まだ商品が選ばれていません。",
      viewMenu: "メニューを見る",
      delivery: "デリバリー",
      pickup: "テイクアウト",
      name: "お名前",
      address: "お届け先住所",
      total: "合計",
      whatsapp: "WhatsAppで注文する",
      clear: "カートを空にする",
      waIntro: "こんにちは、Sushi Kaisō！注文をお願いします：",
      waTotal: "合計",
      waType: "受取方法",
      waName: "お名前",
      waAddress: "住所",
      customRound: "お好みボード",
      piecesUnit: "貫",
    },
    menuPage: {
      title: "メニュー",
      lead: "盛り合わせ、コンボ、単品寿司、手巻き、ポケ、焼きそば・春巻き、サイドメニュー、ドリンクまで。",
      all: "すべて",
      search: "サーモン、盛り合わせ、焼きそば、手巻きを検索...",
      empty: "該当するメニューがありません：",
      reset: "すべて表示",
      categories: menuTranslations.ja.categories,
      categoryNotes: menuTranslations.ja.categoryNotes,
      barca: menuTranslations.ja.barca,
    },
    products: menuTranslations.ja.products,
    roundPieces: menuTranslations.ja.roundPieces,
    builderPage: {
      titleA: "お好み",
      titleEm: "ボード",
      lead: "最大12貫まで自由に選べます。タップで寿司下駄にのり、もう一度タップで外せます。",
      piecesLabel: "貫",
      emptyBoard: "右のネタをタップして下駄に並べてください。",
      clear: "リセット",
      commit: "このボードを注文へ",
      removeTitle: "外す",
    },
    aboutPage: {
      titleA: "Sushi",
      titleEm: "Kaisō.",
      lead: "Sushi Kaisōでは、伝統的な江戸前の丁寧さと、食卓を囲む楽しさを大切にしています。",
      rules: [
        { title: "人肌のシャリ", text: "冷たい酢飯は魚の旨味を閉じ込めてしまいます。ほぐれる温かさで握ります。" },
        { title: "一刀で引く切り付け", text: "柳刃を一度で滑らせることで、魚の繊維を壊さず艶やかに仕上げます。" },
        { title: "パリッと香る海苔", text: "手巻きと軍艦は提供直前に仕立て、心地よい歯切れを守ります。" },
        { title: "もう一皿の余韻", text: "注文ごとに一貫ずつ。鮮度とバランスで、何度でも食べたくなる味を届けます。" },
      ],
      boxTitle: "気取らず、まっすぐに。",
      boxBody: "お箸でも手でも、舟盛りでもお好みの一貫ずつでも。変わらないのは、切り付けと鮮度へのこだわりだけです。",
      cta: "メニューを見る",
    },
    contactPage: {
      titleA: "お問い合わせ・",
      titleEm: "ご注文",
      lead: "デリバリー、テイクアウト、パーティー用の舟盛り予約はこちらから。",
      hours: "営業時間",
      counter: "店舗",
      directTitle: "直接のご相談",
      directBody: "ご注文やご相談はWhatsAppから直接承ります。",
      openWa: "WhatsAppを開く",
      nameLabel: "お名前",
      namePlaceholder: "お名前をご入力ください",
      topicLabel: "ご用件",
      topics: ["ご注文・イベント", "グループ向け舟盛り", "カウンター予約", "その他"],
      msgLabel: "メッセージ",
      msgPlaceholder: "人数やご希望の日時をご記入ください...",
      submit: "WhatsAppで送る",
      sentNote: "WhatsAppが開きました。開かない場合は横のリンクをご利用ください。",
      waHello: "こんにちは、Sushi Kaisō！",
      waTopic: "ご用件",
      waMsg: "メッセージ",
    },
    bio: {
      tagline: "握りたての一貫 · デリバリー＆店頭",
      delivery: "デリバリーを注文",
      menu: "KAISŌ メニュー",
      event: "イベント・ケータリング",
      siteLink: "公式サイトへ",
      copied: "リンクをコピーしました！",
      waDelivery: "こんにちは、Sushi Kaisō！デリバリーを注文したいです。",
    },
    legal: {
      tabs: { terms: "利用規約", privacy: "プライバシー", cookies: "クッキー" },
      footPrefix: "ご不明な点は",
      footLink: "お問い合わせページ",
      terms: {
        title: "利用",
        accent: "規約。",
        lead: "Sushi Kaisōのメニュー、注文確定、配達およびテイクアウトに関するご案内です。",
        sections: [
          { title: "メニューと在庫", body: ["写真はイメージです。仕入れ状況により内容や盛り付けが変わる場合があります。価格と在庫は注文時にスタッフがご案内します。"] },
          { title: "注文の確定", body: ["カートへの追加やWhatsApp起動時点では注文は確定しません。スタッフからの返信・確認をもって確定となります。", "本サイト上でのオンライン決済は行いません。"] },
          { title: "配達とテイクアウト", body: ["配達エリア、受取時間、調理時間はWhatsAppにて直接調整いたします。"] },
          { title: "アレルギーについて", body: ["同一キッチンで生魚、甲殻類、ごま、大豆、小麦、乳製品を扱っています。アレルギーがある場合はご注文前にお知らせください。"] },
        ],
      },
      privacy: {
        title: "プライバシー",
        accent: "ポリシー。",
        lead: "Sushi Kaisōにおけるカート情報およびお問い合わせ情報の取り扱いについて。",
        sections: [
          { title: "端末内への保存", body: ["カートの選択内容と言語設定は、お使いのブラウザのlocalStorageにのみ保存されます。"] },
          { title: "注文情報", body: ["ご入力いただいたお名前や住所はWhatsAppメッセージ作成のみに使用し、独自サーバーには保存しません。"] },
          { title: "WhatsAppでの送信", body: ["送信はアプリ上でのご本人の操作によって行われます。クレジットカード情報は収集しません。"] },
          { title: "お問い合わせ", body: ["個人情報の確認・削除のご希望はお問い合わせページよりご連絡ください。"] },
        ],
      },
      cookies: {
        title: "クッキー",
        accent: "ポリシー。",
        lead: "Sushi Kaisōのブラウザ保存データの利用方針 — 広告トラッキングは行いません。",
        sections: [
          { title: "広告トラッキングなし", body: ["広告用CookieやSNSピクセル、第三者の行動追跡ツールは一切使用していません。"] },
          { title: "ローカルストレージ", body: ["カートの内容と選択した表示言語を保持するためだけにlocalStorageを使用します。"] },
          { title: "データの削除", body: ["カートを空にするか、ブラウザの設定からサイトデータを削除できます。"] },
        ],
      },
    },
    notFound: {
      title: "ページが見つかりません",
      lead: "お探しのページは存在しませんが、海層のメニューはすぐそこです。",
      cta: "ホームに戻る",
    },
  },
};
