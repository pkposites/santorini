/*
 * PROGRAMAÇÃO DA CASA — edite só este arquivo para mudar a página.
 *
 * dia: 1 = segunda, 2 = terça, 3 = quarta, 4 = quinta, 5 = sexta, 6 = sábado, 7 = domingo
 * Campos opcionais: horario, descricao, destaque (true = card dourado), link, linkTexto
 * Dias sem nenhum evento não aparecem na lista.
 */
window.SANTORINI = {
  pixel: "35334406829517813",
  whatsapp: "552139557222",
  listaVip: "https://santorini-listavip.netlify.app/",
  cardapio: "https://drive.google.com/file/d/1IuSnX2lAFwt8XXcX-0xRK73gwQWey-j3/view",
  comunidadeVip: "https://chat.whatsapp.com/BzK4VmCe8JS80nRKBFPyt8",
  instagram: "https://www.instagram.com/santorini.oficiall/",
  endereco: "R. Olegário Mariano, 41 – Centro, São João de Meriti – RJ",
  mapa: "https://www.google.com/maps/search/?api=1&query=R.+Oleg%C3%A1rio+Mariano,+41+-+Centro,+S%C3%A3o+Jo%C3%A3o+de+Meriti+-+RJ,+25510-350",

  programacao: [
    {
      dia: 4,
      titulo: "Quinta das Patroas",
      descricao: "Open de caipirinha de limão, gin tropical e melancita para as 100 primeiras mulheres que chegarem das 20h às 22h.",
      destaque: true,
      lista: true, // mostra o status da Lista VIP (abre seg 17h, fecha qui 19h)
      link: "https://santorini-listavip.netlify.app/",
      linkTexto: "Colocar nome na lista",
    },
    {
      dia: 6,
      titulo: "Almoço de sábado",
      descricao: "Gastronomia mediterrânea e drinks para curtir o fim de semana.",
    },
    {
      dia: 7,
      titulo: "Almoço de domingo",
      descricao: "Gastronomia mediterrânea e drinks para curtir o fim de semana.",
    },
  ],
};
