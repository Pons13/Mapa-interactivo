<script setup>
import { usePlaces } from "../stores/places";
import MapPanel from "../components/MapPanel.vue";
const store = usePlaces();
</script>
<template>
  <main>
    <section>
      <small>GUÍA LOCAL</small>
      <h1>Explora Tijuana</h1>
      <RouterLink v-for="p in store.places" :key="p.id" :to="'/place/' + p.id">
        <small :style="{ color: p.color }">{{ p.category }}</small>
        <strong>{{ p.name }} ↗</strong>
      </RouterLink>
    </section>
    <MapPanel :places="store.places" />
  </main>
</template>
