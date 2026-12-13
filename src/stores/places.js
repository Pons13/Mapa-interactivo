import { defineStore } from "pinia";
import { seedPlaces } from "../data/seedPlaces";
const key = "mapa-lugares-resenas-v1";
function read() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (
      Array.isArray(data) &&
      data.every((p) => p?.id && Array.isArray(p.reviews))
    )
      return data;
  } catch {}
  return structuredClone(seedPlaces);
}
export const usePlaces = defineStore("places", {
  state: () => ({
    places: read(),
    selected: "",
    query: "",
    category: "",
    min: 0,
  }),
  actions: {
    resetFilters() {
      this.query = "";
      this.category = "";
      this.min = 0;
    },
    persist(next) {
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        alert(
          "No se pudo guardar. Revisa el espacio disponible o usa una foto más pequeña.",
        );
        return false;
      }
      this.places = next;
      return true;
    },
    save(p) {
      return this.persist([p, ...this.places.filter((x) => x.id !== p.id)]);
    },
    remove(p) {
      return p.isOwn && this.persist(this.places.filter((x) => x.id !== p.id));
    },
  },
});
