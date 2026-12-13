<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { usePlaces } from "../stores/places";
import { averageRating } from "../data/seedPlaces";
import MapPanel from "../components/MapPanel.vue";
import Editor from "../components/Editor.vue";
const props = defineProps(["id"]);
const s = usePlaces(),
  router = useRouter();
const p = computed(() => s.places.find((x) => x.id === props.id));
const editing = ref(false),
  author = ref(""),
  comment = ref(""),
  rating = ref(5);
function review() {
  if (!comment.value.trim()) return;
  const item = {
    id: "review-" + Date.now(),
    date: new Date().toLocaleDateString("sv-SE"),
    author: author.value || "Anónimo",
    comment: comment.value,
    rating: rating.value,
  };
  if (s.save({ ...p.value, reviews: [item, ...p.value.reviews] })) {
    author.value = "";
    comment.value = "";
    rating.value = 5;
  }
}
function remove() {
  if (confirm("¿Eliminar el lugar y sus reseñas?") && s.remove(p.value)) {
    s.selected = "";
    router.push("/");
  }
}
</script>
<template>
  <div class="detail">
    <RouterLink to="/">← Volver al mapa</RouterLink>
    <h1 v-if="!p">Lugar no encontrado</h1>
    <div v-else class="columns">
      <section>
        <img
          class="hero"
          v-if="p.photo"
          :src="p.photo"
          :alt="p.name"
          @error="$event.target.hidden = true"
        />
        <small
          >{{ p.category }} · ★ {{ averageRating(p).toFixed(1) }} / 5</small
        >
        <h1>{{ p.name }}</h1>
        <p>{{ p.description }}</p>
        <div v-if="p.isOwn" class="row">
          <button @click="editing = true">Editar lugar</button
          ><button class="light" @click="remove">Eliminar</button>
        </div>
        <MapPanel detail :places="[p]" :selected="p.id" />
        <small>{{ p.lat.toFixed(5) }}, {{ p.lng.toFixed(5) }}</small>
      </section>
      <section>
        <form @submit.prevent="review">
          <h2>Escribir una reseña</h2>
          <input
            placeholder="Nombre (opcional)"
            aria-label="Nombre"
            maxlength="60"
            v-model.trim="author"
          />
          <select aria-label="Calificación" v-model="rating">
            <option v-for="n in 5" :key="n" :value="n">
              {{ "★".repeat(n) }} ({{ n }}/5)
            </option>
          </select>
          <textarea
            required
            maxlength="800"
            placeholder="¿Cómo fue tu visita?"
            aria-label="Comentario"
            v-model.trim="comment"
          ></textarea>
          <button>Publicar reseña</button>
        </form>
        <h2>Reseñas ({{ p.reviews.length }})</h2>
        <div class="review" v-for="r in p.reviews" :key="r.id">
          <b>{{ r.author }}</b> · {{ r.rating }} ★ · {{ r.date }}
          <p>{{ r.comment }}</p>
        </div>
      </section>
      <Editor
        v-if="editing"
        :point="p"
        @close="editing = false"
        @saved="editing = false"
      />
    </div>
  </div>
</template>
