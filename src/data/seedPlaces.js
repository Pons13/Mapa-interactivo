export const CATEGORIES = {
  Restaurante: { color: "#dc2626", icon: "🍽️", label: "Restaurante" },
  Parque: { color: "#16a34a", icon: "🌳", label: "Parque" },
  Museo: { color: "#7c3aed", icon: "🏛️", label: "Museo" },
  Café: { color: "#d97706", icon: "☕", label: "Café" },
  Playa: { color: "#0284c7", icon: "🏖️", label: "Playa" },
  Histórico: { color: "#db2777", icon: "⭐", label: "Histórico" },
};

const photo = (seed) => `https://picsum.photos/seed/${seed}/900/560`;
const review = (id, author, rating, comment, date = "2026-11-15") => ({
  id,
  author,
  rating,
  comment,
  date,
});

// 32 lugares precargados en Tijuana y alrededores.
// isOwn: false significa que es un lugar precargado y no se puede editar/eliminar.
// Los lugares que agregue el usuario se guardan con isOwn: true.
export const seedPlaces = [
  {
    id: "cecut",
    name: "CECUT",
    category: "Museo",
    description:
      "Centro Cultural Tijuana, con museo, cine IMAX, exposiciones y actividades culturales.",
    lat: 32.5306,
    lng: -117.0235,
    photo: photo("cecut-tijuana"),
    isOwn: false,
    reviews: [
      review(
        "r1",
        "Mariana",
        5,
        "Excelente para pasar la tarde y ver una exposición.",
      ),
      review(
        "r2",
        "Diego",
        4,
        "Muy completo, aunque el estacionamiento se llena.",
      ),
    ],
  },
  {
    id: "museo-trompo",
    name: "Museo El Trompo",
    category: "Museo",
    description:
      "Museo interactivo de ciencia y tecnología ideal para niñas, niños y familias.",
    lat: 32.5009,
    lng: -116.9254,
    photo: photo("museo-trompo"),
    isOwn: false,
    reviews: [
      review("r3", "Sofía", 5, "Muy divertido e interactivo."),
      review("r4", "Carlos", 4, "Buen plan familiar de fin de semana."),
    ],
  },
  {
    id: "parque-morelos",
    name: "Parque Morelos",
    category: "Parque",
    description:
      "Parque urbano amplio con lago, áreas verdes, juegos y espacios para picnic.",
    lat: 32.4939,
    lng: -116.9388,
    photo: photo("parque-morelos"),
    isOwn: false,
    reviews: [
      review("r5", "Ana", 4, "Amplio y agradable para caminar."),
      review("r6", "Luis", 4, "Bueno para ir en familia."),
    ],
  },
  {
    id: "parque-amistad",
    name: "Parque de la Amistad",
    category: "Parque",
    description:
      "Parque en Otay con lago, áreas deportivas y espacios recreativos.",
    lat: 32.5366,
    lng: -116.9336,
    photo: photo("parque-amistad"),
    isOwn: false,
    reviews: [
      review("r7", "Valeria", 4, "Bonito para correr y pasear."),
      review("r8", "Jorge", 3, "Necesita un poco más de mantenimiento."),
    ],
  },
  {
    id: "playas-tijuana",
    name: "Malecón de Playas de Tijuana",
    category: "Playa",
    description:
      "Malecón frente al océano Pacífico, ideal para caminar, comer y ver el atardecer.",
    lat: 32.5337,
    lng: -117.1195,
    photo: photo("playas-tijuana"),
    isOwn: false,
    reviews: [
      review("r9", "Fernanda", 5, "El atardecer es espectacular."),
      review("r10", "Miguel", 4, "Muy buen ambiente los fines de semana."),
    ],
  },
  {
    id: "faro-playas",
    name: "Faro de Playas",
    category: "Histórico",
    description:
      "Punto emblemático junto al muro fronterizo y el inicio del malecón.",
    lat: 32.5349,
    lng: -117.1235,
    photo: photo("faro-playas"),
    isOwn: false,
    reviews: [
      review("r11", "Paola", 5, "Un lugar muy representativo de Tijuana."),
      review("r12", "Andrés", 4, "Bueno para fotos al atardecer."),
    ],
  },
  {
    id: "avenida-revolucion",
    name: "Avenida Revolución",
    category: "Histórico",
    description:
      "La avenida turística más conocida del centro, con tiendas, bares y restaurantes.",
    lat: 32.5331,
    lng: -117.0387,
    photo: photo("avenida-revolucion"),
    isOwn: false,
    reviews: [
      review("r13", "Karla", 4, "Mucho ambiente y lugares para comer."),
      review("r14", "Raúl", 3, "Muy concurrida, pero vale la pena conocerla."),
    ],
  },
  {
    id: "arco-reloj",
    name: "Arco y Reloj Monumental",
    category: "Histórico",
    description:
      "Ícono del centro de Tijuana, punto de referencia para visitantes.",
    lat: 32.5345,
    lng: -117.0383,
    photo: photo("arco-tijuana"),
    isOwn: false,
    reviews: [
      review("r15", "Elena", 4, "Perfecto para una foto de recuerdo."),
      review("r16", "Hugo", 4, "Está en pleno centro, fácil de llegar."),
    ],
  },
  {
    id: "mercado-hidalgo",
    name: "Mercado Hidalgo",
    category: "Restaurante",
    description:
      "Mercado tradicional con productos regionales, dulces, quesos y comida mexicana.",
    lat: 32.5233,
    lng: -117.0181,
    photo: photo("mercado-hidalgo"),
    isOwn: false,
    reviews: [
      review("r17", "Rosa", 5, "Encuentras de todo y a buen precio."),
      review("r18", "Tomás", 4, "Ideal para probar productos de la región."),
    ],
  },
  {
    id: "telefonica-gastro",
    name: "Telefónica Gastro Park",
    category: "Restaurante",
    description:
      "Colectivo gastronómico con food trucks y propuestas culinarias variadas.",
    lat: 32.5254,
    lng: -117.0125,
    photo: photo("telefonica-gastro"),
    isOwn: false,
    reviews: [
      review("r19", "Daniela", 5, "Muchas opciones para todos los gustos."),
      review("r20", "Iván", 4, "Ambiente relajado y buena comida."),
    ],
  },
  {
    id: "mercado-20-noviembre",
    name: "Mercado 20 de Noviembre",
    category: "Restaurante",
    description:
      "Mercado popular para comer antojitos y comprar productos frescos.",
    lat: 32.5174,
    lng: -117.0306,
    photo: photo("mercado-20"),
    isOwn: false,
    reviews: [
      review("r21", "Lucía", 4, "Comida rica y tradicional."),
      review("r22", "Marco", 4, "Muy buen lugar para desayunar."),
    ],
  },
  {
    id: "tacos-el-franc",
    name: "Tacos El Franc",
    category: "Restaurante",
    description:
      "Taquería muy conocida por sus tacos de carne asada y adobada.",
    lat: 32.5186,
    lng: -117.0334,
    photo: photo("tacos-franc"),
    isOwn: false,
    reviews: [
      review("r23", "Alejandro", 5, "De los mejores tacos de la ciudad."),
      review("r24", "Natalia", 5, "La salsa y la carne son excelentes."),
    ],
  },
  {
    id: "cafe-de-la-flor",
    name: "Café de la Flor",
    category: "Café",
    description:
      "Cafetería y restaurante popular para desayunos, café y pasteles.",
    lat: 32.5269,
    lng: -117.0155,
    photo: photo("cafe-flor"),
    isOwn: false,
    reviews: [
      review("r25", "Camila", 4, "Muy bueno para desayunar con calma."),
      review("r26", "Sergio", 4, "El café y los pasteles valen la pena."),
    ],
  },
  {
    id: "dass-cortez",
    name: "DASS Cortez Coffee",
    category: "Café",
    description:
      "Café de especialidad en el centro, ideal para trabajar o platicar.",
    lat: 32.5315,
    lng: -117.0348,
    photo: photo("dass-cortez"),
    isOwn: false,
    reviews: [
      review("r27", "Renata", 5, "Excelente café de especialidad."),
      review("r28", "Omar", 4, "Tranquilo y con buen internet."),
    ],
  },
  {
    id: "baristi",
    name: "Baristi",
    category: "Café",
    description: "Cafetería local reconocida por su café y ambiente acogedor.",
    lat: 32.5198,
    lng: -117.0256,
    photo: photo("baristi-cafe"),
    isOwn: false,
    reviews: [
      review("r29", "Isabel", 5, "Mi café favorito para estudiar."),
      review("r30", "Pablo", 4, "Muy buen servicio."),
    ],
  },
  {
    id: "parque-teniente-guerrero",
    name: "Parque Teniente Guerrero",
    category: "Parque",
    description:
      "Parque histórico del centro con quiosco, árboles y ambiente familiar.",
    lat: 32.5296,
    lng: -117.0342,
    photo: photo("parque-guerrero"),
    isOwn: false,
    reviews: [
      review("r31", "Martha", 4, "Un clásico del centro."),
      review("r32", "Víctor", 3, "Pequeño, pero con mucha historia."),
    ],
  },
  {
    id: "jardin-botanico",
    name: "Jardín Botánico de Tijuana",
    category: "Parque",
    description:
      "Espacio verde para conocer plantas de la región y caminar con tranquilidad.",
    lat: 32.4945,
    lng: -116.9362,
    photo: photo("jardin-botanico"),
    isOwn: false,
    reviews: [
      review("r33", "Laura", 4, "Muy tranquilo y educativo."),
      review("r34", "Ernesto", 4, "Ideal para una caminata corta."),
    ],
  },
  {
    id: "museo-cera",
    name: "Museo de Cera de Tijuana",
    category: "Museo",
    description:
      "Museo con figuras de cera de personajes históricos y de la cultura popular.",
    lat: 32.5323,
    lng: -117.0365,
    photo: photo("museo-cera"),
    isOwn: false,
    reviews: [
      review("r35", "Brenda", 4, "Entretenido para visitar una vez."),
      review("r36", "Fabián", 3, "Es pequeño, pero curioso."),
    ],
  },
  {
    id: "casa-cultura",
    name: "Casa de la Cultura de Tijuana",
    category: "Museo",
    description:
      "Edificio histórico con talleres, exposiciones y actividades artísticas.",
    lat: 32.5217,
    lng: -117.0434,
    photo: photo("casa-cultura"),
    isOwn: false,
    reviews: [
      review("r37", "Adriana", 4, "Muy bonita arquitectura."),
      review("r38", "Rubén", 4, "Buenas actividades culturales."),
    ],
  },
  {
    id: "estadio-caliente",
    name: "Estadio Caliente",
    category: "Histórico",
    description:
      "Casa de los Xolos de Tijuana y uno de los estadios más conocidos de la ciudad.",
    lat: 32.5078,
    lng: -117.0145,
    photo: photo("estadio-caliente"),
    isOwn: false,
    reviews: [
      review("r39", "Kevin", 5, "Gran ambiente en día de partido."),
      review("r40", "Diana", 4, "Fácil de ubicar y con buen ambiente."),
    ],
  },
  {
    id: "plaza-rio",
    name: "Plaza Río Tijuana",
    category: "Histórico",
    description:
      "Centro comercial emblemático de la Zona Río, con tiendas y restaurantes.",
    lat: 32.5265,
    lng: -117.0158,
    photo: photo("plaza-rio"),
    isOwn: false,
    reviews: [
      review("r41", "Monica", 4, "Tiene de todo y está muy céntrico."),
      review("r42", "Alfonso", 3, "Se llena mucho el fin de semana."),
    ],
  },
  {
    id: "food-garden",
    name: "Food Garden Plaza Río",
    category: "Restaurante",
    description: "Espacio gastronómico con varias cocinas y ambiente familiar.",
    lat: 32.5259,
    lng: -117.0167,
    photo: photo("food-garden"),
    isOwn: false,
    reviews: [
      review("r43", "Gabriela", 4, "Buenas opciones para comer en grupo."),
      review("r44", "Rodrigo", 4, "Cómodo y variado."),
    ],
  },
  {
    id: "birria-simon",
    name: "Birriería Simón",
    category: "Restaurante",
    description: "Lugar tradicional para probar birria estilo Tijuana.",
    lat: 32.5148,
    lng: -117.0395,
    photo: photo("birria-simon"),
    isOwn: false,
    reviews: [
      review("r45", "Patricia", 5, "La birria está deliciosa."),
      review("r46", "Manuel", 4, "Muy buen consomé."),
    ],
  },
  {
    id: "cafe-sospeso",
    name: "Café Sospeso",
    category: "Café",
    description: "Cafetería con propuesta social y café de buena calidad.",
    lat: 32.5165,
    lng: -117.0288,
    photo: photo("cafe-sospeso"),
    isOwn: false,
    reviews: [
      review("r47", "Verónica", 5, "Buen café y una causa bonita."),
      review("r48", "Arturo", 4, "Ambiente muy agradable."),
    ],
  },
  {
    id: "parque-heroes",
    name: "Parque de los Héroes",
    category: "Parque",
    description:
      "Parque en la zona este con áreas verdes y espacios deportivos.",
    lat: 32.4798,
    lng: -116.8875,
    photo: photo("parque-heroes"),
    isOwn: false,
    reviews: [
      review("r49", "Claudia", 4, "Bueno para ejercitarse."),
      review("r50", "Israel", 3, "Le falta sombra en algunas áreas."),
    ],
  },
  {
    id: "presa-rodriguez",
    name: "Presa Abelardo L. Rodríguez",
    category: "Parque",
    description:
      "Zona natural y mirador en el este de Tijuana, ideal para fotos.",
    lat: 32.4458,
    lng: -116.9108,
    photo: photo("presa-rodriguez"),
    isOwn: false,
    reviews: [
      review("r51", "Sandra", 4, "La vista es muy bonita."),
      review("r52", "Héctor", 4, "Buen paseo corto."),
    ],
  },
  {
    id: "playa-punta-bandera",
    name: "Punta Bandera",
    category: "Playa",
    description:
      "Playa al sur de Playas de Tijuana, más tranquila para caminar.",
    lat: 32.5056,
    lng: -117.1219,
    photo: photo("punta-bandera"),
    isOwn: false,
    reviews: [
      review("r53", "Lorena", 4, "Más tranquila que el malecón."),
      review("r54", "César", 4, "Buena para caminar junto al mar."),
    ],
  },
  {
    id: "rancho-casino",
    name: "Antiguo Casino de Agua Caliente",
    category: "Histórico",
    description:
      "Sitio histórico relacionado con el antiguo complejo turístico Agua Caliente.",
    lat: 32.5089,
    lng: -117.0116,
    photo: photo("agua-caliente"),
    isOwn: false,
    reviews: [
      review("r55", "Beatriz", 4, "Mucha historia de Tijuana."),
      review("r56", "Gerardo", 4, "Vale la pena conocerlo."),
    ],
  },
  {
    id: "museo-historia",
    name: "Museo de Historia de Tijuana",
    category: "Museo",
    description:
      "Museo ubicado en el antiguo Palacio Municipal, dedicado a la historia local.",
    lat: 32.5302,
    lng: -117.0355,
    photo: photo("museo-historia"),
    isOwn: false,
    reviews: [
      review("r57", "Alicia", 5, "Aprendí mucho de la ciudad."),
      review("r58", "Ramón", 4, "Pequeño pero muy interesante."),
    ],
  },
  {
    id: "cafe-republica",
    name: "Café República",
    category: "Café",
    description:
      "Cafetería en el centro con desayunos, café y ambiente relajado.",
    lat: 32.5308,
    lng: -117.0329,
    photo: photo("cafe-republica"),
    isOwn: false,
    reviews: [
      review("r59", "Mariana", 4, "Ideal para platicar sin prisa."),
      review("r60", "Diego", 4, "Buenos desayunos."),
    ],
  },
  {
    id: "mariscos-negro-durazo",
    name: "Mariscos Negro Durazo",
    category: "Restaurante",
    description: "Restaurante de mariscos muy conocido en Tijuana.",
    lat: 32.5241,
    lng: -117.0301,
    photo: photo("mariscos-durazo"),
    isOwn: false,
    reviews: [
      review("r61", "Fernanda", 4, "Mariscos frescos y buena atención."),
      review("r62", "Miguel", 4, "Clásico para comer mariscos."),
    ],
  },
  {
    id: "parque-benito-juarez",
    name: "Parque Benito Juárez",
    category: "Parque",
    description:
      "Parque de barrio en la Zona Centro para descansar y convivir.",
    lat: 32.5212,
    lng: -117.0417,
    photo: photo("parque-juarez"),
    isOwn: false,
    reviews: [
      review("r63", "Elena", 3, "Sencillo y tranquilo."),
      review("r64", "Hugo", 4, "Bueno para una pausa en el centro."),
    ],
  },
];

export const averageRating = (place) => {
  if (!place.reviews?.length) return 0;
  const total = place.reviews.reduce(
    (sum, item) => sum + Number(item.rating || 0),
    0,
  );
  return total / place.reviews.length;
};
