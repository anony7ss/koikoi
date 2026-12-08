export type Suit = "sakura" | "matsu" | "momiji" | "tsuki" | "nami" | "kiku";
export type Plate = "shu" | "kin" | "ai" | "washi" | "matsu";
export type Category = "Nigiri" | "Rolls" | "Temaki" | "Sashimi" | "Barcas";

export type Product = {
  id: string;
  name: string;
  jp: string;
  kana: string;
  category: Category;
  price: number;
  pieces: string;
  description: string;
  ingredients: string[];
  image: string;
  suit: Suit;
  plate: Plate;
  month: string;
  tag?: string;
};

export const categories: Category[] = ["Nigiri", "Rolls", "Temaki", "Sashimi", "Barcas"];

export const products: Product[] = [
  {
    id: "sake-nigiri", name: "Sake Nigiri", jp: "鮭", kana: "サーモン", category: "Nigiri", price: 1890, pieces: "2 peças",
    description: "Fatia grossa de salmão sobre arroz morno. A carta que abre qualquer rodada.",
    ingredients: ["Salmão", "Shari (arroz temperado)", "Toque de wasabi"], image: "/images/sushi/nigiri-salmao.webp",
    suit: "sakura", plate: "shu", month: "壱", tag: "A primeira carta",
  },
  {
    id: "maguro-nigiri", name: "Maguro Nigiri", jp: "鮪", kana: "マグロ", category: "Nigiri", price: 2290, pieces: "2 peças",
    description: "Atum vermelho, corte limpo, sabor profundo. Para quem joga sério.",
    ingredients: ["Atum", "Shari", "Wasabi", "Shoyu pincelado"], image: "/images/sushi/nigiri-atum.webp",
    suit: "momiji", plate: "ai", month: "弐",
  },
  {
    id: "ebi-nigiri", name: "Ebi Nigiri", jp: "海老", kana: "エビ", category: "Nigiri", price: 1990, pieces: "2 peças",
    description: "Camarão aberto em borboleta, cozido no ponto, doce e firme.",
    ingredients: ["Camarão", "Shari", "Wasabi"], image: "/images/sushi/nigiri-ebi.webp",
    suit: "nami", plate: "kin", month: "参",
  },
  {
    id: "gunkan-ikura", name: "Gunkan Ikura", jp: "軍艦", kana: "イクラ", category: "Nigiri", price: 2990, pieces: "2 peças",
    description: "Barquinho de nori com ovas de salmão que estouram na boca.",
    ingredients: ["Ovas de salmão", "Nori", "Shari"], image: "/images/sushi/gunkan-ikura.webp",
    suit: "tsuki", plate: "matsu", month: "四", tag: "Carta rara",
  },
  {
    id: "uramaki-philadelphia", name: "Uramaki Philadelphia", jp: "裏巻", kana: "ウラマキ", category: "Rolls", price: 3490, pieces: "8 peças",
    description: "Arroz por fora, gergelim tostado, salmão e cream cheese no centro.",
    ingredients: ["Salmão", "Cream cheese", "Nori", "Shari", "Gergelim"], image: "/images/sushi/uramaki-philadelphia.webp",
    suit: "matsu", plate: "washi", month: "五",
  },
  {
    id: "hot-roll", name: "Hot Roll da Casa", jp: "揚", kana: "ホット", category: "Rolls", price: 3290, pieces: "10 peças",
    description: "Empanado no panko, frito na hora, crocante por fora e cremoso por dentro. Tarê por cima.",
    ingredients: ["Salmão", "Cream cheese", "Panko", "Molho tarê"], image: "/images/sushi/hot-roll.webp",
    suit: "momiji", plate: "shu", month: "六", tag: "O queridinho",
  },
  {
    id: "temaki-salmao", name: "Temaki Salmão", jp: "手巻", kana: "テマキ", category: "Temaki", price: 3190, pieces: "1 cone",
    description: "Cone de nori crocante com salmão picado, pepino e cebolinha. Come com a mão.",
    ingredients: ["Salmão", "Nori", "Shari", "Pepino", "Cebolinha"], image: "/images/sushi/temaki-salmao.webp",
    suit: "kiku", plate: "kin", month: "七",
  },
  {
    id: "sashimi-salmao", name: "Sashimi de Salmão", jp: "刺身", kana: "サシミ", category: "Sashimi", price: 3990, pieces: "9 fatias",
    description: "Só o peixe, em leque, com folha de shissô. Nada para esconder.",
    ingredients: ["Salmão", "Shissô", "Nabo ralado"], image: "/images/sushi/sashimi-trio.webp",
    suit: "nami", plate: "ai", month: "八",
  },
  {
    id: "barca-koikoi", name: "Barca Koi Koi", jp: "舟", kana: "コイコイ", category: "Barcas", price: 16990, pieces: "40 peças",
    description: "A mão completa: nigiris, uramakis, hossomakis, sashimi e temaki numa barca de madeira para a mesa toda.",
    ingredients: ["Nigiris variados", "Uramaki", "Hossomaki", "Sashimi", "Temaki", "Gengibre e wasabi"],
    image: "/images/sushi/barca-koikoi.webp", suit: "tsuki", plate: "shu", month: "九", tag: "Mão vencedora",
  },
];

export const plateColors: Record<Plate, string> = {
  shu: "#E5412D", kin: "#E9B44C", ai: "#1E2B4A", washi: "#F2E9D8", matsu: "#2D5B45",
};

export const money = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);

export const productById = (id: string) => products.find((p) => p.id === id);

/** Peças avulsas para o "Monte sua rodada" — preço por unidade. */
export const roundPieces = [
  { id: "p-sake", name: "Nigiri salmão", image: "/images/sushi/nigiri-salmao.webp", price: 950 },
  { id: "p-maguro", name: "Nigiri atum", image: "/images/sushi/nigiri-atum.webp", price: 1150 },
  { id: "p-ebi", name: "Nigiri camarão", image: "/images/sushi/nigiri-ebi.webp", price: 990 },
  { id: "p-ikura", name: "Gunkan ikura", image: "/images/sushi/gunkan-ikura.webp", price: 1490 },
  { id: "p-ura", name: "Uramaki", image: "/images/sushi/uramaki-philadelphia.webp", price: 450 },
  { id: "p-hot", name: "Hot roll", image: "/images/sushi/hot-roll.webp", price: 340 },
] as const;
