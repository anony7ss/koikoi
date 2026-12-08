const rawPhone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim();
const phone = rawPhone && /^[1-9]\d{9,14}$/.test(rawPhone) ? rawPhone : undefined;

export const brand = {
  name: "Sushi Kaisō",
  shortName: "KAISŌ",
  handle: "@sushikaiso",
  tagline: "Sushi por rodadas",
  description:
    "Sushi Kaisō — peixe cortado na hora, arroz morno, rolls autorais e barcas. Monte sua rodada e peça pelo WhatsApp.",
  whatsapp: phone ?? "5511900000000",
  whatsappConfigured: Boolean(phone),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined,
  address: process.env.NEXT_PUBLIC_ADDRESS?.trim() || undefined,
  hours: process.env.NEXT_PUBLIC_OPENING_HOURS?.trim() || "Ter a Dom · 18h às 23h30",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "https://www.instagram.com/sushikaiso",
  googleReviews:
    "https://www.google.com.br/maps/place/Sushi+Kais%C3%B4+-+Delivery+de+Sushi,+Temaki,+Yakisoba,+Poke/@-30.0132918,-51.2004368,17z/data=!4m17!1m8!3m7!1s0x95197904213202db:0x691cc68659d98450!2sSushi+Kais%C3%B4+-+Delivery+de+Sushi,+Temaki,+Yakisoba,+Poke!8m2!3d-30.0132918!4d-51.1978619!10e9!16s%2Fg%2F11fhrwrgcr!3m7!1s0x95197904213202db:0x691cc68659d98450!8m2!3d-30.0132918!4d-51.1978619!9m1!1b1!16s%2Fg%2F11fhrwrgcr?hl=pt-PT&entry=ttu",
};

export const navigation = [
  { href: "/", label: "Início" },
  { href: "/cardapio", label: "Cardápio" },
  { href: "/rodada", label: "Monte sua rodada" },
  { href: "/sobre", label: "A Kaisō" },
  { href: "/contato", label: "Contato" },
];

export const whatsappLink = (text: string) =>
  `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;
