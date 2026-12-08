export type Plate = "shu" | "kin" | "ai" | "washi" | "matsu";
export type Category =
  | "Combinados"
  | "Combos"
  | "Peças"
  | "Temakis"
  | "Poke"
  | "Pratos Quentes"
  | "Acompanhamentos"
  | "Bebidas";

export type Product = {
  id: string;
  name: string;
  category: Category;
  price: number;
  pieces: string;
  description: string;
  ingredients: string[];
  image?: string;
  plate: Plate;
  tag?: string;
};

export const categories: Category[] = [
  "Combinados",
  "Combos",
  "Peças",
  "Temakis",
  "Poke",
  "Pratos Quentes",
  "Acompanhamentos",
  "Bebidas",
];

export const products: Product[] = [
  /* ===================== COMBINADOS ===================== */
  {
    id: "combinado-executivo-especial",
    name: "Combinado Executivo Especial",
    category: "Combinados",
    price: 6199,
    pieces: "17 peças",
    description:
      "Sashimi Salmão (4), Niguiri (2 Salmão e 2 Camarão), Uramaki Filadélfia (5) & Hosomaki Salmão (4). Acompanha 1 kit hashi + molheira.",
    ingredients: [
      "Sashimi Salmão (4)",
      "Niguiri Salmão (2)",
      "Niguiri Camarão (2)",
      "Uramaki Filadélfia (5)",
      "Hosomaki Salmão (4)",
      "1 kit hashi + molheira",
    ],
    image: "/images/sushi/barca-combinado.webp",
    plate: "shu",
  },
  {
    id: "combinado-executivo",
    name: "Combinado Executivo",
    category: "Combinados",
    price: 5999,
    pieces: "18 peças",
    description:
      "Sashimi Salmão (6), Niguiri (2 Salmão e 2 Salmão Maçaricado com Cream Cheese), Uramaki Filadélfia (4) & Hosomaki Kani Kama (4). Acompanha 1 kit hashi + molheira.",
    ingredients: [
      "Sashimi Salmão (6)",
      "Niguiri Salmão (2)",
      "Niguiri Maçaricado c/ Cream Cheese (2)",
      "Uramaki Filadélfia (4)",
      "Hosomaki Kani Kama (4)",
      "1 kit hashi + molheira",
    ],
    image: "/images/sushi/barca-combinado.webp",
    plate: "ai",
  },
  {
    id: "combinado-simples",
    name: "Combinado Simples",
    category: "Combinados",
    price: 5039,
    pieces: "20 peças",
    description:
      "Niguiri (2 Kani Kama e 2 Skin), Uramaki (4 Filadélfia e 4 Califórnia) & Hosomaki (4 Kani Kama e 4 Pepino). Acompanha 1 kit hashi + molheira.",
    ingredients: [
      "Niguiri Kani Kama (2)",
      "Niguiri Skin (2)",
      "Uramaki Filadélfia (4)",
      "Uramaki Califórnia (4)",
      "Hosomaki Kani Kama (4)",
      "Hosomaki Pepino (4)",
    ],
    image: "/images/sushi/barca-combinado.webp",
    plate: "washi",
  },
  {
    id: "combinado-shake-ebi",
    name: "Combinado Shakê Ebí",
    category: "Combinados",
    price: 9399,
    pieces: "26 peças",
    description:
      "Gunkan Salmão (4), Niguiri Salmão (4), Monte Fuji (4), Uramaki Filadélfia Especial (4), Sashimi Salmão (6) & Camarão Grelhado no espetinho (4). Acompanha 1 kit hashi + molheira.",
    ingredients: [
      "Gunkan Salmão (4)",
      "Niguiri Salmão (4)",
      "Monte Fuji (4)",
      "Uramaki Filadélfia Especial (4)",
      "Sashimi Salmão (6)",
      "Camarão Grelhado no espetinho (4)",
    ],
    image: "/images/sushi/barca-koikoi.webp",
    plate: "kin",
    tag: "Especial",
  },
  {
    id: "combinado-salmao",
    name: "Combinado Salmão",
    category: "Combinados",
    price: 9399,
    pieces: "34 peças",
    description:
      "Sashimi (4 Salmão e 4 Salmão Maçaricado), Gunkan Salmão Maçaricado com Cream Cheese (4), Niguiri (2 Salmão e 2 Skin), Uramaki (4 Filadélfia e 4 Salad) & Hosomaki (4 Salmão e 4 Filadélfia). Acompanha 2 kits hashi + molheira.",
    ingredients: [
      "Sashimi Salmão (4)",
      "Sashimi Maçaricado (4)",
      "Gunkan Maçaricado c/ Cream Cheese (4)",
      "Niguiri Salmão (2) & Skin (2)",
      "Uramaki Filadélfia (4) & Salad (4)",
      "Hosomaki Salmão (4) & Filadélfia (4)",
    ],
    image: "/images/sushi/barca-combinado.webp",
    plate: "shu",
  },
  {
    id: "combinado-kaiso-lovers",
    name: "Combinado Kaisō Lovers",
    category: "Combinados",
    price: 12299,
    pieces: "40 peças",
    description:
      "Sashimi Salmão (8), Gunkan Salmão com Cream Cheese (4), Niguiri (4 Salmão, 2 Skin e 2 Camarão), Uramaki (4 Filadélfia, 4 Salad e 4 Especial) & Hosomaki Filadélfia (8). Acompanha 2 kits hashi + molheira.",
    ingredients: [
      "Sashimi Salmão (8)",
      "Gunkan Salmão c/ Cream Cheese (4)",
      "Niguiri Salmão (4), Skin (2) & Camarão (2)",
      "Uramaki Filadélfia (4), Salad (4) & Especial (4)",
      "Hosomaki Filadélfia (8)",
      "2 kits hashi + molheira",
    ],
    image: "/images/sushi/barca-koikoi.webp",
    plate: "shu",
    tag: "Mais pedido",
  },

  /* ===================== COMBOS ===================== */
  {
    id: "combo-temaki-10",
    name: "Combo Temaki Filadélfia + 10 Peças",
    category: "Combos",
    price: 5099,
    pieces: "1 temaki + 10 peças",
    description:
      "Temaki Filadélfia, Niguiri (1 Salmão e 1 Skin), Hosomaki (2 Filadélfia, 2 Salmão, 1 Pepino e 1 Kani Kama) & Uramaki Filadélfia (2). Acompanha 1 kit hashi + molheira.",
    ingredients: [
      "Temaki Filadélfia (1)",
      "Niguiri Salmão (1) & Skin (1)",
      "Hosomaki Filadélfia (2) & Salmão (2)",
      "Hosomaki Pepino (1) & Kani Kama (1)",
      "Uramaki Filadélfia (2)",
    ],
    image: "/images/sushi/temaki-salmao.webp",
    plate: "kin",
  },
  {
    id: "combo-poke-10",
    name: "Combo Poke + 10 Peças",
    category: "Combos",
    price: 5599,
    pieces: "1 poke + 10 peças",
    description:
      "Poke Salmão, Niguiri (1 Salmão e 1 Skin), Hosomaki (2 Filadélfia, 2 Salmão, 1 Pepino e 1 Kani Kama) & Uramaki Filadélfia (2). Acompanha 1 kit hashi + molheira.",
    ingredients: [
      "Poke Salmão (1)",
      "Niguiri Salmão (1) & Skin (1)",
      "Hosomaki Filadélfia (2) & Salmão (2)",
      "Hosomaki Pepino (1) & Kani Kama (1)",
      "Uramaki Filadélfia (2)",
    ],
    image: "/images/sushi/barca-combinado.webp",
    plate: "matsu",
  },
  {
    id: "combo-temaki-10-hot",
    name: "Combo Temaki Filadélfia + 10 Peças + Hot Filadélfia",
    category: "Combos",
    price: 6399,
    pieces: "1 temaki + 20 peças",
    description:
      "Temaki Filadélfia, Niguiri (1 Salmão e 1 Skin), Hosomaki (2 Filadélfia, 2 Salmão, 1 Pepino e 1 Kani Kama), Uramaki Filadélfia (2) & Hot Fila (10). Acompanha 1 kit hashi + molheira.",
    ingredients: [
      "Temaki Filadélfia (1)",
      "Niguiri Salmão (1) & Skin (1)",
      "Hosomaki variados (6)",
      "Uramaki Filadélfia (2)",
      "Hot Filadélfia (10)",
    ],
    image: "/images/sushi/hot-roll.webp",
    plate: "shu",
  },
  {
    id: "combo-salmao-34-hot",
    name: "Combo Salmão 34 Peças + Hot Filadélfia + Sunomono",
    category: "Combos",
    price: 10499,
    pieces: "44 peças + sunomono",
    description:
      "Sashimi (4 Salmão e 4 Salmão Maçaricado), Gunkan Salmão Maçaricado com Cream Cheese (4), Niguiri (2 Salmão e 2 Skin), Uramaki (4 Filadélfia e 4 Salad), Hosomaki (4 Salmão e 4 Filadélfia), Hot Filadélfia (10) & Sunomono. Acompanha 2 kits hashi + molheira.",
    ingredients: [
      "Combinado Salmão (34 peças)",
      "Hot Filadélfia (10)",
      "Sunomono",
      "2 kits hashi + molheira",
    ],
    image: "/images/sushi/barca-combinado.webp",
    plate: "ai",
  },
  {
    id: "combo-kaiso-lovers-hot",
    name: "Combo Kaisō Lovers + Hot Filadélfia + Sunomono",
    category: "Combos",
    price: 14699,
    pieces: "50 peças + sunomono",
    description:
      "Sashimi Salmão (8), Gunkan Salmão com Cream Cheese (4), Niguiri (4 Salmão, 2 Skin e 2 Camarão), Uramaki (4 Filadélfia, 4 Salad e 4 Especial), Hosomaki Filadélfia (8), Hot Filadélfia (10) & Sunomono. Acompanha 2 kits hashi + molheira.",
    ingredients: [
      "Combinado Kaisō Lovers (40 peças)",
      "Hot Filadélfia (10)",
      "Sunomono",
      "2 kits hashi + molheira",
    ],
    image: "/images/sushi/barca-koikoi.webp",
    plate: "shu",
    tag: "Completo",
  },

  /* ===================== PEÇAS ===================== */
  {
    id: "hot-filadelfia",
    name: "Hot Filadélfia",
    category: "Peças",
    price: 3199,
    pieces: "10 peças",
    description:
      "Porção com 10 peças de Hot Filadélfia empanado e crocante com salmão e cream cheese. Acompanha wasabi, gengibre & molho shoyu.",
    ingredients: ["Salmão", "Cream cheese", "Arroz shari", "Nori", "Empanado crocante"],
    image: "/images/sushi/hot-roll.webp",
    plate: "shu",
    tag: "Mais pedido",
  },
  {
    id: "niguiri-salmao",
    name: "Niguiri Salmão",
    category: "Peças",
    price: 3299,
    pieces: "6 peças",
    description:
      "Porção com 6 peças de Niguiri de salmão fresco cortado na hora sobre arroz temperado. Acompanha wasabi, gengibre & molho shoyu.",
    ingredients: ["Salmão fresco", "Arroz shari", "Wasabi", "Gengibre", "Shoyu"],
    image: "/images/sushi/nigiri-salmao.webp",
    plate: "shu",
    tag: "Clássico",
  },
  {
    id: "niguiri-camarao",
    name: "Niguiri Camarão",
    category: "Peças",
    price: 3799,
    pieces: "6 peças",
    description:
      "Porção com 6 peças de Niguiri de camarão cozido no ponto sobre arroz shari. Acompanha wasabi, gengibre & molho shoyu.",
    ingredients: ["Camarão", "Arroz shari", "Wasabi", "Gengibre", "Shoyu"],
    image: "/images/sushi/nigiri-ebi.webp",
    plate: "kin",
  },
  {
    id: "gunkan-salmao",
    name: "Gunkan Salmão",
    category: "Peças",
    price: 5099,
    pieces: "8 peças",
    description:
      "Porção com 8 peças de Gunkan de salmão com cobertura cremosa. Acompanha wasabi, gengibre & molho shoyu.",
    ingredients: ["Salmão", "Cream cheese", "Arroz shari", "Cebolinha"],
    image: "/images/sushi/gunkan-ikura.webp",
    plate: "matsu",
  },
  {
    id: "uramaki-alaska",
    name: "Uramaki Alaska",
    category: "Peças",
    price: 3999,
    pieces: "10 peças",
    description:
      "Porção com 10 peças de Uramaki Alaska com arroz por fora e gergelim tostado. Acompanha wasabi, gengibre & molho shoyu.",
    ingredients: ["Salmão", "Arroz shari", "Nori", "Gergelim"],
    image: "/images/sushi/uramaki-philadelphia.webp",
    plate: "washi",
  },
  {
    id: "hosomaki-filadelfia",
    name: "Hosomaki Filadélfia",
    category: "Peças",
    price: 3099,
    pieces: "8 peças",
    description:
      "Porção com 8 peças de Hosomaki Filadélfia enrolado na alga nori com salmão e cream cheese. Acompanha wasabi, gengibre & molho shoyu.",
    ingredients: ["Salmão", "Cream cheese", "Nori", "Arroz shari"],
    image: "/images/sushi/uramaki-philadelphia.webp",
    plate: "ai",
  },
  {
    id: "monte-fuji",
    name: "Monte Fuji",
    category: "Peças",
    price: 5399,
    pieces: "10 peças",
    description:
      "Porção com 10 peças especiais Monte Fuji, assinatura da casa. Acompanha wasabi, gengibre & molho shoyu.",
    ingredients: ["Salmão", "Cream cheese", "Arroz shari", "Finalização especial Kaisō"],
    image: "/images/sushi/sashimi-trio.webp",
    plate: "shu",
    tag: "Especial",
  },

  /* ===================== TEMAKIS ===================== */
  {
    id: "temaki-filadelfia",
    name: "Temaki Filadélfia",
    category: "Temakis",
    price: 3199,
    pieces: "1 unidade",
    description: "Alga, arroz, salmão, cream cheese & cebolinha verde. Acompanha molho shoyu.",
    ingredients: ["Alga nori", "Arroz", "Salmão", "Cream cheese", "Cebolinha verde"],
    image: "/images/sushi/temaki-salmao.webp",
    plate: "shu",
    tag: "Clássico",
  },
  {
    id: "temaki-salmao",
    name: "Temaki Salmão",
    category: "Temakis",
    price: 3099,
    pieces: "1 unidade",
    description: "Alga, arroz & salmão fresco. Acompanha molho shoyu.",
    ingredients: ["Alga nori", "Arroz", "Salmão"],
    image: "/images/sushi/temaki-salmao.webp",
    plate: "kin",
  },
  {
    id: "temaki-california",
    name: "Temaki Califórnia",
    category: "Temakis",
    price: 3099,
    pieces: "1 unidade",
    description: "Alga, arroz, manga, pepino, kani kama & gergelim. Acompanha molho shoyu.",
    ingredients: ["Alga nori", "Arroz", "Manga", "Pepino", "Kani kama", "Gergelim"],
    image: "/images/sushi/temaki-salmao.webp",
    plate: "matsu",
  },

  /* ===================== POKE ===================== */
  {
    id: "poke-salmao-cru",
    name: "Poke Salmão Cru",
    category: "Poke",
    price: 3999,
    pieces: "480 g",
    description:
      "120g de salmão cru. Arroz, cenoura, manga, kani kama, sunomono, gergelim & molho tarê. Acompanha molho shoyu.",
    ingredients: ["Salmão cru (120g)", "Arroz", "Cenoura", "Manga", "Kani kama", "Sunomono", "Gergelim", "Molho tarê"],
    plate: "shu",
  },
  {
    id: "poke-salmao-grelhado",
    name: "Poke Salmão Grelhado",
    category: "Poke",
    price: 4099,
    pieces: "480 g",
    description:
      "120g de salmão grelhado. Arroz, cenoura, manga, kani kama, sunomono, gergelim & molho tarê. Acompanha molho shoyu.",
    ingredients: ["Salmão grelhado (120g)", "Arroz", "Cenoura", "Manga", "Kani kama", "Sunomono", "Gergelim", "Molho tarê"],
    plate: "kin",
  },

  /* ===================== PRATOS QUENTES ===================== */
  {
    id: "yakisoba-bovina",
    name: "Yakisoba Carne Bovina",
    category: "Pratos Quentes",
    price: 3899,
    pieces: "450 g",
    description: "Macarrão, repolho, couve chinesa, cenoura, brócolis & carne bovina.",
    ingredients: ["Macarrão", "Carne bovina", "Repolho", "Couve chinesa", "Cenoura", "Brócolis"],
    plate: "shu",
  },
  {
    id: "yakisoba-suina",
    name: "Yakisoba Carne Suína",
    category: "Pratos Quentes",
    price: 3799,
    pieces: "450 g",
    description: "Macarrão, repolho, couve chinesa, cenoura, brócolis & carne suína.",
    ingredients: ["Macarrão", "Carne suína", "Repolho", "Couve chinesa", "Cenoura", "Brócolis"],
    plate: "kin",
  },
  {
    id: "yakisoba-frango",
    name: "Yakisoba Carne de Frango",
    category: "Pratos Quentes",
    price: 3799,
    pieces: "450 g",
    description: "Macarrão, repolho, couve chinesa, cenoura, brócolis & frango.",
    ingredients: ["Macarrão", "Frango", "Repolho", "Couve chinesa", "Cenoura", "Brócolis"],
    plate: "ai",
  },
  {
    id: "yakisoba-vegetais",
    name: "Yakisoba Só Vegetais",
    category: "Pratos Quentes",
    price: 3699,
    pieces: "450 g",
    description: "Macarrão, repolho, couve chinesa, cenoura & brócolis.",
    ingredients: ["Macarrão", "Repolho", "Couve chinesa", "Cenoura", "Brócolis"],
    plate: "matsu",
  },
  {
    id: "combo-yakisoba-harumaki",
    name: "Adicional Harumaki p/ Yakisoba",
    category: "Pratos Quentes",
    price: 1900,
    pieces: "5 unidades",
    description: "Acrescente ao seu pedido de Yakisoba uma porção (5 unidades) de Harumaki Salgado.",
    ingredients: ["Harumaki Salgado (5 un)", "Adicional para Yakisoba"],
    plate: "shu",
    tag: "Combo",
  },
  {
    id: "harumaki-salgado",
    name: "Harumaki Salgado",
    category: "Pratos Quentes",
    price: 2899,
    pieces: "5 unidades",
    description: "Recheado com frango, repolho & cenoura. Acompanha molho agridoce.",
    ingredients: ["Frango", "Repolho", "Cenoura", "Molho agridoce"],
    plate: "kin",
  },
  {
    id: "harumaki-romeu-julieta",
    name: "Harumaki Doce — Romeu & Julieta",
    category: "Pratos Quentes",
    price: 3099,
    pieces: "5 unidades",
    description: "Porção com 5 unidades de Harumaki Doce sabor Romeu & Julieta.",
    ingredients: ["Queijo", "Goiabada", "Massa crocante"],
    plate: "shu",
  },
  {
    id: "harumaki-chocolate",
    name: "Harumaki Doce — Chocolate Preto",
    category: "Pratos Quentes",
    price: 3099,
    pieces: "5 unidades",
    description: "Porção com 5 unidades de Harumaki Doce recheado com chocolate preto.",
    ingredients: ["Chocolate preto", "Massa crocante"],
    plate: "ai",
  },
  {
    id: "harumaki-maca-canela",
    name: "Harumaki Doce — Maçã com Canela",
    category: "Pratos Quentes",
    price: 3099,
    pieces: "5 unidades",
    description: "Porção com 5 unidades de Harumaki Doce recheado com maçã e canela.",
    ingredients: ["Maçã", "Canela", "Massa crocante"],
    plate: "matsu",
  },

  /* ===================== ACOMPANHAMENTOS ===================== */
  {
    id: "sunomono-150",
    name: "Sunomono 150 ml",
    category: "Acompanhamentos",
    price: 630,
    pieces: "150 ml",
    description: "Salada agridoce de pepino japonês com gergelim.",
    ingredients: ["Pepino japonês", "Molho agridoce", "Gergelim"],
    plate: "matsu",
  },
  {
    id: "sunomono-250",
    name: "Sunomono 250 ml",
    category: "Acompanhamentos",
    price: 1155,
    pieces: "250 ml",
    description: "Porção grande de salada agridoce de pepino japonês com gergelim.",
    ingredients: ["Pepino japonês", "Molho agridoce", "Gergelim"],
    plate: "matsu",
  },
  {
    id: "wasabi-10g",
    name: "Wasabi 10 g",
    category: "Acompanhamentos",
    price: 399,
    pieces: "10 g",
    description: "Porção extra de wasabi.",
    ingredients: ["Wasabi"],
    plate: "matsu",
  },
  {
    id: "gengibre-15g",
    name: "Gengibre em Conserva 15 g",
    category: "Acompanhamentos",
    price: 399,
    pieces: "15 g",
    description: "Porção extra de gengibre em conserva (gari).",
    ingredients: ["Gengibre em conserva"],
    plate: "washi",
  },
  {
    id: "shoyu-sache",
    name: "Shoyu (sachê normal/light)",
    category: "Acompanhamentos",
    price: 50,
    pieces: "1 sachê",
    description: "Sachê individual de molho shoyu (normal ou light).",
    ingredients: ["Molho shoyu"],
    plate: "ai",
  },
  {
    id: "agridoce-sache",
    name: "Molho Agridoce (sachê)",
    category: "Acompanhamentos",
    price: 50,
    pieces: "1 sachê",
    description: "Sachê individual de molho agridoce.",
    ingredients: ["Molho agridoce"],
    plate: "shu",
  },
  {
    id: "tare-pote",
    name: "Molho Tarê Pote",
    category: "Acompanhamentos",
    price: 399,
    pieces: "1 pote",
    description: "Pote extra de molho tarê.",
    ingredients: ["Molho tarê"],
    plate: "ai",
  },
  {
    id: "tare-sache",
    name: "Molho Tarê (sachê)",
    category: "Acompanhamentos",
    price: 50,
    pieces: "1 sachê",
    description: "Sachê individual de molho tarê.",
    ingredients: ["Molho tarê"],
    plate: "ai",
  },
  {
    id: "molheira-shoyu",
    name: "Molheira de Shoyu",
    category: "Acompanhamentos",
    price: 105,
    pieces: "1 unidade",
    description: "Molheira descartável para shoyu.",
    ingredients: ["Molheira"],
    plate: "washi",
  },
  {
    id: "hashi-extra",
    name: "Hashi",
    category: "Acompanhamentos",
    price: 40,
    pieces: "1 par",
    description: "Par extra de hashi.",
    ingredients: ["Hashi"],
    plate: "washi",
  },
  {
    id: "adaptador-hashi",
    name: "Adaptador de Hashi",
    category: "Acompanhamentos",
    price: 105,
    pieces: "1 unidade",
    description: "Adaptador para facilitar o uso do hashi.",
    ingredients: ["Adaptador de hashi"],
    plate: "washi",
  },

  /* ===================== BEBIDAS ===================== */
  {
    id: "agua-sem-gas",
    name: "Água sem Gás",
    category: "Bebidas",
    price: 599,
    pieces: "500 ml",
    description: "Água mineral sem gás gelada.",
    ingredients: ["Água mineral sem gás"],
    plate: "washi",
  },
  {
    id: "agua-com-gas",
    name: "Água com Gás",
    category: "Bebidas",
    price: 599,
    pieces: "500 ml",
    description: "Água mineral com gás gelada.",
    ingredients: ["Água mineral com gás"],
    plate: "washi",
  },
  {
    id: "coca-lata",
    name: "Coca-Cola Lata",
    category: "Bebidas",
    price: 799,
    pieces: "350 ml",
    description: "Refrigerante Coca-Cola original lata 350 ml.",
    ingredients: ["Coca-Cola 350 ml"],
    plate: "shu",
  },
  {
    id: "coca-zero-lata",
    name: "Coca-Cola Lata Zero",
    category: "Bebidas",
    price: 799,
    pieces: "350 ml",
    description: "Refrigerante Coca-Cola sem açúcar lata 350 ml.",
    ingredients: ["Coca-Cola Zero 350 ml"],
    plate: "ai",
  },
  {
    id: "fruki-lata",
    name: "Guaraná Fruki Lata",
    category: "Bebidas",
    price: 799,
    pieces: "350 ml",
    description: "Refrigerante Guaraná Fruki lata 350 ml.",
    ingredients: ["Guaraná Fruki 350 ml"],
    plate: "matsu",
  },
];

export const plateColors: Record<Plate, string> = {
  shu: "#E5392A",
  kin: "#E8B54A",
  ai: "#172136",
  washi: "#FFFFFF",
  matsu: "#2D5B45",
};

export const money = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

export const productById = (id: string) => products.find((p) => p.id === id);

/** Peças avulsas para o "Monte sua rodada" — baseadas nas peças reais do cardápio Kaisō. */
export const roundPieces = [
  { id: "p-niguiri-salmao", name: "Niguiri Salmão", image: "/images/sushi/nigiri-salmao.webp", price: 550 },
  { id: "p-niguiri-camarao", name: "Niguiri Camarão", image: "/images/sushi/nigiri-ebi.webp", price: 635 },
  { id: "p-gunkan-salmao", name: "Gunkan Salmão", image: "/images/sushi/gunkan-ikura.webp", price: 640 },
  { id: "p-hot-filadelfia", name: "Hot Filadélfia", image: "/images/sushi/hot-roll.webp", price: 320 },
  { id: "p-uramaki-alaska", name: "Uramaki Alaska", image: "/images/sushi/uramaki-philadelphia.webp", price: 400 },
  { id: "p-monte-fuji", name: "Monte Fuji", image: "/images/sushi/sashimi-trio.webp", price: 540 },
] as const;
