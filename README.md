# Tu Ruta N · Manual de Bienvenida (prototipo)

Landing tipo libro del Manual de Bienvenida de Ruta N: portada cerrada, índice, pestañas de capítulo, paso de página en 3D, buscador, lectura continua y versión móvil.

- **Contenido:** `src/data/manual.ts`. Los textos son copia exacta del documento *Manual del empleado*. No se corrigen sin aprobación.
- **Interruptores** (`config` en `manual.ts`):
  - `paso_de_pagina`: `false` cambia el giro 3D por un cambio simple.
  - `colores_por_capitulo`: `false` deja todos los capítulos en verde #253d36.
- **Estilos y tokens:** `src/styles/globals.css` (paleta del Manual de Marca 2025).
- **Pendiente:** logo oficial (recuadros "Logo Ruta N") y fotos reales (recuadros "Imagen: …").

Teclado: ← → cambian de página · Inicio y Fin van a la portada y a la contraportada · Escape cierra el índice.
