const rawPhone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
const phone = rawPhone && /^[1-9]\d{9,14}$/.test(rawPhone) ? rawPhone : undefined;

export const brand = {
  name: "KOI KOI",
  kana: "こいこい",
  tagline: "Sushi por rodadas",
  description:
    "KOI KOI — sushi por rodadas. Nigiris, rolls, temakis e barcas montados na hora. Monte sua rodada e peça pelo WhatsApp.",
  whatsapp: phone ?? "5511900000000",
  whatsappConfigured: Boolean(phone),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined,
  address: process.env.NEXT_PUBLIC_ADDRESS?.trim() || undefined,
  hours: process.env.NEXT_PUBLIC_OPENING_HOURS?.trim() || "Ter a Dom · 18h às 23h30",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || undefined,
};

export const navigation = [
  { href: "/", label: "Início", jp: "始" },
  { href: "/cardapio", label: "Cardápio", jp: "札" },
  { href: "/rodada", label: "Monte sua rodada", jp: "回" },
  { href: "/sobre", label: "Regras da casa", jp: "掟" },
  { href: "/contato", label: "Contato", jp: "便" },
];

export const whatsappLink = (text: string) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;
