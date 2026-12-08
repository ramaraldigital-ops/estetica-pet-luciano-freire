export const SITE = {
  name: "Estética Pet Luciano Freire",
  short: "Estética Pet",
  phoneDisplay: "(11) 96228-1908",
  phoneE164: "5511962281908",
  instagram: "https://www.instagram.com/esteticapetlucianofreire/",
  instagramHandle: "@esteticapetlucianofreire",
  addressLines: ["R. Maria Artoni Rossi, 126", "Jardim Cocaia, Guarulhos — SP", "07130-440"],
  mapsQuery: "R. Maria Artoni Rossi, 126 - Jardim Cocaia, Guarulhos",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Estetica+Pet+Luciano+Freire+R.+Maria+Artoni+Rossi+126+Guarulhos",
} as const;

export function whatsappHref(message: string) {
  return `https://wa.me/${SITE.phoneE164}?text=${encodeURIComponent(message)}`;
}

export const WA_BOOK = whatsappHref(
  "Olá! Quero agendar um horário na Estética Pet Luciano Freire. Meu pet se chama ",
);
