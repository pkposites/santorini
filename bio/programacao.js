/*
 * PROGRAMAÇÃO DA CASA — edite só este arquivo para mudar a página.
 *
 * dia: 1 = segunda, 2 = terça, 3 = quarta, 4 = quinta, 5 = sexta, 6 = sábado, 7 = domingo
 *
 * Campos de cada dia:
 *   nome        título da noite (obrigatório)
 *   estilo      ritmo/tema curto, aparece abaixo do nome
 *   horario     ex.: "a partir das 17h"
 *   resumo      1 frase que aparece no card fechado
 *   destaque    true = card dourado, aberto por padrão
 *   detalhes    lista de itens que aparecem ao abrir o card (o "como funciona")
 *   atracoes    shows com data: { data: "AAAA-MM-DD", nome: "Artista" } — somem sozinhos depois da data
 *   cta         texto do botão de WhatsApp dentro do card (mensagem pronta usa o nome da noite)
 *
 * Dias que não estão na lista aparecem como "Fechado".
 */
window.SANTORINI = {
  pixel: "35334406829517813",
  whatsapp: "552139557222",
  cardapio: "https://drive.google.com/file/d/1IuSnX2lAFwt8XXcX-0xRK73gwQWey-j3/view",
  comunidadeVip: "https://chat.whatsapp.com/BzK4VmCe8JS80nRKBFPyt8",
  instagram: "https://www.instagram.com/santorini.oficiall/",
  endereco: "R. Olegário Mariano, 41 – Centro, São João de Meriti – RJ",
  mapa: "https://www.google.com/maps/search/?api=1&query=R.+Oleg%C3%A1rio+Mariano,+41+-+Centro,+S%C3%A3o+Jo%C3%A3o+de+Meriti+-+RJ,+25510-350",
  funcionamento: "Quarta a domingo",

  programacao: [
    {
      dia: 3,
      nome: "Me Leva pro Santorini",
      estilo: "Pagode",
      horario: "a partir das 17h",
      resumo: "A quarta-feira com cara de fim de semana: pagode ao vivo, drinks e petiscos.",
      detalhes: [
        "Pagode ao vivo a partir das 17h",
        "Drinks e gastronomia para curtir no meio da semana",
      ],
      cta: "Reservar mesa para quarta",
    },
    {
      dia: 4,
      nome: "Quinta das Patroas",
      estilo: "A noite delas",
      horario: "bebida liberada das 20h às 22h",
      resumo: "Toda mulher que chegar das 20h às 22h ganha bebida liberada nesse período.",
      destaque: true,
      detalhes: [
        "Bebida liberada para mulheres que chegarem das 20h às 22h",
        "No open: caipirinha de limão, gin tropical e melancita",
        "Chegue cedo: o open vale só nesse horário",
        "Entrada para maiores de 18 anos, com documento com foto",
        "Música ao vivo, drinks e aquele clima de amigas reunidas",
      ],
      cta: "Reservar mesa para as amigas",
    },
    {
      dia: 5,
      nome: "Sextorini",
      estilo: "Modão sertanejo",
      horario: "",
      resumo: "A sexta-feira tem nome: música ao vivo, sertanejo e casa cheia.",
      detalhes: [
        "Shows ao vivo toda sexta",
        "Sertanejo e modão para cantar junto",
        "Reserve lounge ou camarote para o seu grupo",
      ],
      atracoes: [
        { data: "2026-12-11", nome: "Farias" },
      ],
      cta: "Reservar para a Sextorini",
    },
    {
      dia: 6,
      nome: "Santo Sábado",
      estilo: "Almoço + pagode e sertanejo",
      horario: "almoço a partir das 11h30",
      resumo: "Almoço para reunir a família e, à noite, pagode e sertanejo com casa lotada.",
      detalhes: [
        "Almoço a partir das 11h30, com pratos para compartilhar",
        "À noite: pagode e sertanejo ao vivo",
        "Comemore seu aniversário com a gente",
      ],
      cta: "Reservar para sábado",
    },
    {
      dia: 7,
      nome: "Samba do Santorini",
      estilo: "Almoço + samba",
      horario: "almoço a partir das 11h30",
      resumo: "O fim de semana termina em grande estilo: almoço e samba ao vivo.",
      detalhes: [
        "Almoço a partir das 11h30, com pratos para compartilhar",
        "Samba ao vivo para fechar o fim de semana",
        "Drinks e gastronomia de primeira",
      ],
      cta: "Reservar para domingo",
    },
  ],
};
