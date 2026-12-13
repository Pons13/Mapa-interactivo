# Rumbo | Mapa de Tijuana
Vue 3, Vue Router, Pinia, Leaflet y Vite. Usa Node 22.12+ o 24.
Ejecuta npm ci y luego npm run dev. Para producción usa npm run build y npm run preview.

## Funciones
En / busca entre 32 lugares de ejemplo, filtra por categoría o promedio, selecciona un resultado o marcador y abre sus reseñas. Toca un punto libre para agregar un lugar con foto por URL o archivo. En /place/:id puedes publicar reseñas de 1 a 5 estrellas, editar o eliminar lugares propios. Las fotos de ejemplo son ilustrativas. Los mapas y las imágenes externas requieren internet.

## Estructura
- src/views contiene Explore.vue y Place.vue.
- src/components contiene el mapa y el formulario.
- src/stores/places.js gestiona datos con Pinia. Se conserva la clave mapa-lugares-resenas-v1 de localStorage. Usa el mismo navegador, protocolo, dominio y puerto para recuperar datos. Los registros no se sincronizan entre dispositivos.
- src/data/seedPlaces.js conserva los datos del equipo.
- src/router configura las dos rutas.

## Integración desde la versión de React
Guarda primero cualquier cambio local. En una rama nueva desde main, sustituye src por la carpeta src de esta entrega, copia los archivos de la raíz y conserva .git. Ejecuta npm ci y npm run build. Revisa git status y git diff antes de confirmar. Publica la rama y abre un Pull Request a main.
En Vercel selecciona Vite, salida dist. vercel.json permite recargar la página de detalle.
