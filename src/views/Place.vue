<script setup>
import { computed } from "vue";
import { usePlaces } from "../stores/places";
import MapPanel from "../components/MapPanel.vue";
const props = defineProps({ id: String });
const store = usePlaces();
const place = computed(() => store.places.find((p) => p.id === props.id));
</script>
<template>
  <main>
    <section>
      <RouterLink to="/">← Todos los lugares</RouterLink>
      <template v-if="place">
        <small>{{ place.category }}</small>
        <h1>{{ place.name }}</h1>
        <p>{{ place.description }}</p>
      </template>
      <h1 v-else>Lugar no encontrado</h1>
    </section>
    <MapPanel v-if="place" :places="[place]" />
  </main>
</template>
