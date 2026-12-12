import { defineStore } from "pinia";

export const usePlaces = defineStore("places", {
  state: () => ({
    places: [
      {
        id: "1",
        name: "Centro Cultural Tijuana",
        category: "Cultura",
        coords: [32.5304, -117.0232],
        color: "#b04725",
        description:
          "Busca la esfera del CECUT en la Zona Río y explora sus exposiciones.",
      },
      {
        id: "2",
        name: "Parque Morelos",
        category: "Parque",
        coords: [32.494, -116.936],
        color: "#087863",
        description:
          "Un espacio para caminar entre árboles y pasar la tarde en familia.",
      },
      {
        id: "3",
        name: "Mercado Hidalgo",
        category: "Mercado",
        coords: [32.527, -117.024],
        color: "#6043ae",
        description:
          "Recorre los pasillos de frutas, especias y dulces tradicionales.",
      },
    ],
  }),
});
