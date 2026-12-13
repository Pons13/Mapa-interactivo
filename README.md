# Mapa de lugares con reseñas — Frontend II

Proyecto en **React + Vite** con **Leaflet** y tiles de **OpenStreetMap**.

## Cómo correrlo en VS Code

1. Descomprime el archivo ZIP.
2. En VS Code abre la carpeta `frontend-ii-mapa-lugares` con **Archivo > Abrir carpeta**.
3. Abre **una sola terminal** en VS Code con `Ctrl + ñ` o `Terminal > New Terminal`.
4. En esa misma terminal, dentro de la carpeta del proyecto, ejecuta:

```bash
npm install
npm run dev
```

5. Abre en tu navegador la dirección que muestre Vite, normalmente:

```text
http://localhost:5173
```

6. Para detener el servidor, regresa a la misma terminal y presiona `Ctrl + C`.

> No necesitas una terminal nueva para cada comando. Solo usa la misma terminal y asegúrate de estar dentro de la carpeta del proyecto.

## Requisitos cumplidos

- [x] Mapa interactivo con Leaflet y tiles de OpenStreetMap.
- [x] Marcadores con color e ícono según la categoría: restaurante, parque, museo, café, playa e histórico.
- [x] Agregar un lugar haciendo clic en el mapa.
- [x] Formulario con nombre, categoría, descripción y foto por URL o archivo convertido a base64.
- [x] Panel lateral con listado sincronizado:
  - Al seleccionar una tarjeta, el mapa se centra en el lugar.
  - Al seleccionar un marcador, la tarjeta correspondiente se desplaza a la vista.
- [x] Reseñas por lugar con autor, calificación, comentario, fecha y promedio calculado.
- [x] Filtros por categoría, calificación mínima y texto.
- [x] Vista de detalle en la ruta `/place/:id`, con foto, ubicación, promedio y reseñas.
- [x] Editar y eliminar lugares propios.
  - Los lugares precargados están protegidos.
  - Los lugares que agregues aparecen como **“Mi lugar”** y sí se pueden editar/eliminar.
- [x] Persistencia en `localStorage`.
- [x] **32 lugares precargados** de Tijuana y alrededores, cada uno con reseñas iniciales.

## Estructura principal

```text
frontend-ii-mapa-lugares/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── data/
        └── seedPlaces.js
```

## Notas para la exposición

- La foto por archivo se reduce en el navegador y se guarda como **base64** dentro de `localStorage`, para no llenar el almacenamiento con imágenes enormes.
- El botón **Restablecer datos** vuelve a cargar los 32 lugares precargados y borra los cambios guardados.
- La ruta de detalle usa React Router: por ejemplo, `/place/cecut`.
