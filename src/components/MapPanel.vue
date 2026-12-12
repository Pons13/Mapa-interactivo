<script setup>
import L from "leaflet";
import { onMounted, onBeforeUnmount, ref } from "vue";
import { useRouter } from "vue-router";
const props = defineProps({ places: Array });
const container = ref(null);
const router = useRouter();
let map;
onMounted(() => {
  map = L.map(container.value).setView([32.51, -117], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);
  for (const p of props.places) {
    const label = document.createElement("span");
    label.textContent = p.name;
    L.circleMarker(p.coords, {
      radius: 10,
      color: "white",
      fillColor: p.color,
      fillOpacity: 1,
    })
      .addTo(map)
      .bindTooltip(label)
      .on("click", () => router.push("/place/" + p.id));
  }
  if (props.places.length)
    map.fitBounds(
      props.places.map((p) => p.coords),
      { padding: [35, 35], maxZoom: 16 },
    );
});
onBeforeUnmount(() => map?.remove());
</script>
<template>
  <div ref="container" class="map" aria-label="Mapa de lugares"></div>
</template>
