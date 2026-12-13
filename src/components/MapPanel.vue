<script setup>
import L from "leaflet";
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import { CATEGORIES, averageRating } from "../data/seedPlaces";
const props = defineProps(["places", "selected", "detail"]);
const emit = defineEmits(["select", "add"]);
const el = ref();
let map, group, observer;
function draw() {
  group.clearLayers();
  for (const p of props.places) {
    const c = CATEGORIES[p.category] || CATEGORIES.Parque;
    const icon = L.divIcon({
      className: "",
      iconSize: [34, 34],
      html:
        '<span class="pin" style="background:' +
        c.color +
        '">' +
        c.icon +
        "</span>",
    });
    const label = document.createElement("b");
    label.textContent = p.name + " · " + averageRating(p).toFixed(1) + " ★";
    const marker = L.marker([p.lat, p.lng], { icon, title: p.name })
      .addTo(group)
      .bindTooltip(label, { direction: "top", offset: [0, -16] });
    marker.on("click", () => emit("select", p.id));
    if (p.id === props.selected) {
      map.setView([p.lat, p.lng], 16, { animate: false });
      marker.setZIndexOffset(1000); marker.openTooltip(marker.getLatLng());
    }
  }
  if (!props.places.some((p) => p.id === props.selected) && props.places.length)
    map.fitBounds(group.getBounds(), { padding: [30, 30], maxZoom: 15 });
}
onMounted(() => {
  map = L.map(el.value, {zoomAnimation:false, fadeAnimation:false}).setView([32.51, -117], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  group = L.featureGroup().addTo(map);
  if (!props.detail)
    map.on("click", (e) =>
      emit("add", { lat: e.latlng.lat, lng: e.latlng.lng }),
    );
  observer = new ResizeObserver(() => map.invalidateSize());
  observer.observe(el.value);
  draw();
});
watch(() => [props.places, props.selected], draw);
onBeforeUnmount(() => {
  observer?.disconnect();
  map?.remove();
});
</script>
<template>
  <div ref="el" class="map" aria-label="Mapa de Tijuana"></div>
</template>
