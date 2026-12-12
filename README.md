# Rumbo · Mapa interactivo de Tijuana

Base del equipo con Vue 3, Vite, Vue Router, Pinia y Leaflet. Los tres lugares son ejemplos con coordenadas aproximadas. Los mapas de OpenStreetMap requieren conexión a internet.

## Desarrollo local

Usa Node.js 22.12 o superior de la rama 22, o Node 24. Desde la carpeta que contiene package.json ejecuta:

```sh
npm ci
npm run dev
```

Abre la URL que muestra Vite. Para probar la versión de producción ejecuta npm run build y después npm run preview.

## Estructura

- src/main.js registra Pinia y Vue Router.
- src/router/index.js define / y /place/:id.
- src/views/Explore.vue muestra el listado y el mapa.
- src/views/Place.vue busca por ID y maneja lugares inexistentes.
- src/components/MapPanel.vue dibuja los marcadores por categoría.
- src/stores/places.js contiene los datos de ejemplo. Los ID son cadenas y coords usa [latitud, longitud].

## Trabajo en equipo

Después del primer commit en main, cada integrante crea su rama desde main actualizada, sube sus cambios y abre un Pull Request hacia main. Revisar la compilación antes de integrar los cambios aprobados. Quedan para las siguientes contribuciones el formulario de alta, las fotos, las reseñas y la persistencia.

## Vercel

Importar Pons13/Mapa-interactivo desde GitHub. Seleccionar Vite, raíz del repositorio, comando npm run build y salida dist. Usar main para producción. vercel.json permite abrir rutas internas directamente.

Comprobar que / muestra tres marcadores, que al seleccionar uno se abre su detalle, que /place/1 funciona al recargar y que /place/999 permite volver al listado. Compartir la URL de producción después de integrar los cambios del equipo.
