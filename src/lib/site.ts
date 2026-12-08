export const SITE = {
  name: "Estética Pet Luciano Freire",
  short: "Estética Pet",
  origin: "https://estetica-pet-luciano-freire.vercel.app",
  phoneDisplay: "(11) 96228-1908",
  phoneE164: "5511962281908",
  instagram: "https://www.instagram.com/esteticapetlucianofreire/",
  instagramHandle: "@esteticapetlucianofreire",
  facebook: "https://www.facebook.com/esteticapetlucianofreire",
  google: "https://www.google.com/maps/place/?q=place_id:ChIJtzhIaiH1zpQROaT6dgPdMRY",
  placeId: "ChIJtzhIaiH1zpQROaT6dgPdMRY",
  addressLines: ["R. Maria Artoni Rossi, 126", "Jardim Cocaia, Guarulhos — SP", "07130-440"],
  mapsQuery: "R. Maria Artoni Rossi, 126 - Jardim Cocaia, Guarulhos",
  mapsHref: "https://www.google.com/maps/place/?q=place_id:ChIJtzhIaiH1zpQROaT6dgPdMRY",
  geo: { lat: -23.4440754, lng: -46.5216413 },
} as const;

/** Keyless Google embed. `q=place_id:` is ignored by output=embed and falls back to a world map. */
export const MAPS_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(
  `${SITE.name}, ${SITE.mapsQuery}`,
)}&ll=${SITE.geo.lat},${SITE.geo.lng}&z=16&hl=pt-BR&t=m&output=embed`;

export const HOURS = [
  ["Segunda a sexta", "9h às 17h"],
  ["Sábado", "9h às 16h"],
  ["Domingo", "Fechado"],
] as const;

export const FAQ = [
  {
    q: "Como eu agendo?",
    a: "Pelo WhatsApp. Conte o nome do pet, o porte e se é a primeira vez. O horário é confirmado por lá.",
  },
  {
    q: "Quais serviços vocês fazem?",
    a: "Banho, tosa e táxi dog. Não fazemos atendimento veterinário nem exames.",
  },
  {
    q: "Onde fica a Estética Pet Luciano Freire?",
    a: "Na R. Maria Artoni Rossi, 126, Jardim Cocaia, Guarulhos — SP, 07130-440.",
  },
  {
    q: "Qual é o horário de atendimento?",
    a: "De segunda a sexta, das 9h às 17h. Sábado, das 9h às 16h. Domingo, fechado.",
  },
  {
    q: "O táxi dog chega no meu bairro?",
    a: "A região muda conforme a agenda do dia. Pergunte no WhatsApp antes de confirmar o horário.",
  },
  {
    q: "Vocês passam o valor antes?",
    a: "Sim. O valor é combinado no WhatsApp, depois de entender o porte e a pelagem. Não publicamos tabela no site.",
  },
] as const;

export function whatsappHref(message: string) {
  return `https://wa.me/${SITE.phoneE164}?text=${encodeURIComponent(message)}`;
}

export const WA_BOOK = whatsappHref(
  "Olá! Quero agendar um horário na Estética Pet Luciano Freire. Meu pet se chama ",
);

export function absoluteUrl(path: string) {
  return path === "/" ? `${SITE.origin}/` : `${SITE.origin}${path}`;
}
