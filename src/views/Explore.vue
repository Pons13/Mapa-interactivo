<script setup>
import { ref, computed, nextTick } from "vue";
import { usePlaces } from "../stores/places";
import { CATEGORIES, averageRating } from "../data/seedPlaces";
import MapPanel from "../components/MapPanel.vue";
import Editor from "../components/Editor.vue";
const s = usePlaces(),
  point = ref(null);
const norm = (t) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const list = computed(() =>
  s.places
    .filter(
      (p) =>
        (!s.category || s.category === p.category) &&
        averageRating(p) >= s.min &&
        norm([p.name, p.description, p.category].join(" ")).includes(
          norm(s.query),
        ),
    )
    .sort(
      (a, b) =>
        averageRating(b) - averageRating(a) || a.name.localeCompare(b.name),
    ),
);
async function select(id) {
  s.selected = id;
  await nextTick();
  document.getElementById("item-" + id)?.scrollIntoView({ block: "nearest" });
}
function saved(id) {
  point.value = null;
  s.resetFilters();
  select(id);
}
</script>
<template>
  <main>
    <aside>
      <section>
        <h1>Explora Tijuana</h1>
        <input
          type="search"
          placeholder="Buscar lugares"
          aria-label="Buscar lugares"
          v-model.trim="s.query"
        />
        <div class="row">
          <select v-model="s.category" aria-label="Categoría">
            <option value="">Categorías</option>
            <option v-for="(c, k) in CATEGORIES" :key="k">{{ k }}</option>
          </select>
          <select v-model="s.min" aria-label="Calificación mínima">
            <option :value="0">Estrellas</option>
            <option v-for="n in 5" :value="n" :key="n">{{ n }} ★ o más</option>
          </select>
        </div>
        <div class="row">
          <b>{{ list.length }} lugares</b
          ><button class="light" @click="s.resetFilters()">Limpiar</button>
        </div>
      </section>
      <div class="list">
        <article
          v-for="p in list"
          :id="'item-' + p.id"
          :key="p.id"
          :class="{ active: s.selected === p.id }"
          @click="select(p.id)"
        >
          <span class="thumb"
            >{{ CATEGORIES[p.category]?.icon
            }}<img
              v-if="p.photo"
              :src="p.photo"
              loading="lazy"
              alt=""
              @error="$event.target.hidden = true"
          /></span>
          <div>
            <small
              >{{ p.category }} · ★ {{ averageRating(p).toFixed(1) }}</small
            >
            <button class="name">{{ p.name }}</button>
            <RouterLink @click.stop="s.selected = p.id" :to="'/place/' + p.id"
              >Reseñas ({{ p.reviews.length }}) →</RouterLink
            >
          </div>
        </article>
        <p v-if="!list.length">Sin resultados. Prueba otros filtros.</p>
      </div>
    </aside>
    <div class="canvas">
      <MapPanel
        :places="list"
        :selected="s.selected"
        @select="select"
        @add="point = $event"
      /><b class="hint">Toca el mapa para agregar un lugar</b>
    </div>
  </main>
  <Editor v-if="point" :point="point" @close="point = null" @saved="saved" />
</template>
