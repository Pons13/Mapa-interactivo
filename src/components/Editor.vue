<script setup>
import { ref, onMounted } from "vue";
import { CATEGORIES } from "../data/seedPlaces";
import { usePlaces } from "../stores/places";
const props = defineProps(["point"]);
const emit = defineEmits(["close", "saved"]);
const store = usePlaces();
const dialog = ref(),
  busy = ref(false);
onMounted(() => dialog.value.showModal());
const draft = ref({
  id: "place-" + Date.now(),
  name: "",
  description: "",
  photo: "",
  reviews: [],
  category: "Restaurante",
  isOwn: true,
  createdAt: new Date().toISOString(),
  ...props.point,
});
const url = ref(
  draft.value.photo?.startsWith("data:") ? "" : draft.value.photo,
);
async function fileToResizedBase64(file) {
  const originalDataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  // Reducir la imagen antes de guardarla evita llenar localStorage.
  const image = await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = originalDataUrl;
  });

  const maxSide = 900;
  const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
  if (scale === 1 && file.size < 350_000) return originalDataUrl;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.82);
}

async function upload(e) {
  const f = e.target.files[0];
  if (!f) return;
  busy.value = true;
  try {
    draft.value.photo = await fileToResizedBase64(f);
    url.value = "";
  } catch {
    alert("Selecciona una imagen válida.");
  } finally {
    busy.value = false;
  }
}
function submit() {
  if (busy.value) return;
  const p = draft.value;
  if (!p.name.trim() || !p.description.trim())
    return alert("Completa nombre y descripción.");
  if (url.value && !/^https?:\/\//i.test(url.value))
    return alert("Usa un enlace HTTP o HTTPS.");
  if (
    store.save({
      ...p,
      photo: url.value || (p.photo?.startsWith("data:") ? p.photo : ""),
    })
  )
    emit("saved", p.id);
}
</script>
<template>
  <dialog ref="dialog" @cancel="emit('close')">
    <form @submit.prevent="submit">
      <h2>{{ point.id ? "Editar lugar" : "Agregar lugar" }}</h2>
      <label
        >Nombre<input required maxlength="90" v-model.trim="draft.name"
      /></label>
      <label
        >Categoría<select v-model="draft.category">
          <option v-for="(c, k) in CATEGORIES" :key="k">{{ k }}</option>
        </select></label
      >
      <label
        >Descripción<textarea
          required
          maxlength="1000"
          v-model.trim="draft.description"
        ></textarea>
      </label>
      <label>Foto por URL<input type="url" v-model.trim="url" /></label>
      <label
        >O elige una foto<input
          type="file"
          accept="image/*"
          :disabled="busy"
          @change="upload"
      /></label>
      <small v-if="draft.photo?.startsWith('data:') && !url"
        >Foto adjunta</small
      >
      <div class="row">
        <button :disabled="busy">Guardar</button
        ><button class="light" type="button" @click="emit('close')">
          Cancelar
        </button>
      </div>
    </form>
  </dialog>
</template>
