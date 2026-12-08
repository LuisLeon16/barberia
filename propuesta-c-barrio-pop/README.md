# Fresco — Propuesta C · «Barrio Pop»

Landing de una página para una barbería ficticia de público joven y urbano. El objetivo es que el visitante **reserve por WhatsApp**.

La dirección visual es gráfica y ruidosa a propósito: cobalto saturado, crema, negro y amarillo ácido. Tiene bordes gruesos, sombras duras sin desenfoque, stickers con parallax, una marquesina de precios y un sello giratorio de garantía.

Está hecha con HTML, CSS y JS puros, sin dependencias. Todas las rutas son relativas, así que funciona en GitHub Pages dentro de un subdirectorio.

## Archivos
```
index.html                 Página; cada bloque marcado con <!-- SECCIÓN: ... -->
assets/css/variables.css   Tokens: paleta, tipografías, escalas, sombras, velocidades
assets/css/style.css       Diseño completo (importa variables.css)
assets/js/main.js          Menú, parallax de stickers, WhatsApp por servicio, abierto/cerrado
assets/img/                Tus fotos (vacía)
```

## Qué cambiar
1. **WhatsApp.** Busca y reemplaza `503XXXXXXXX` en `index.html` y en `CONFIG.whatsapp` de `main.js`. Las tarjetas del menú generan su mensaje desde `main.js`.
2. **Precios.** Cámbialos en las tarjetas `.card` **y** en la marquesina `.marquee`. La marquesina repite su contenido dos veces para el bucle infinito, así que edita ambas mitades.
3. **Horario.** Edita la lista `.hours` en `index.html`. Ahí el atributo `data-days` indica qué días cubre cada fila (0 = domingo). Cambia también `CONFIG.hours` en `main.js`.
4. **Paleta.** Solo se edita `variables.css`. Contrastes verificados:
   - Crema sobre cobalto: 6.2:1
   - Ácido sobre cobalto: 6:1
   - Negro sobre ácido o sobre rosa: más de 10:1
   El rosa `--color-pink` es decorativo y siempre lleva texto negro encima.
5. **Velocidades.** `--marquee-speed` y `--stamp-speed` en `variables.css`.
6. **Fotos.** La polaroid de portada (`.snap__img`), los retratos (`.crew__photo`) y la galería (`.tile__img`) son patrones CSS. Para usar fotos, sustituye cada `<div ... role="img" aria-label="...">` por `<img src="assets/img/archivo.jpg" alt="..." style="width:100%;height:100%;object-fit:cover">` y pasa el `aria-label` al `alt`.
7. **Mapa.** Reemplaza `.map-card` por el `<iframe>` de Google Maps y añade `title="Mapa de ubicación"` y `loading="lazy"`.

## Publicar en GitHub Pages
Sube la carpeta al repositorio. Luego ve a Settings → Pages → Deploy from a branch y elige `main` con `/root`.

## Notas
- Es mobile-first, con cortes en 768 px y 1200 px. En táctil, los stickers derivan con el scroll en lugar de seguir el cursor.
- Con `prefers-reduced-motion` se detienen la marquesina (queda como lista estática), el sello, el parallax y las apariciones. Los mensajes del chat se muestran de inmediato.
- Los stickers y la marquesina son decorativos (`aria-hidden`). La misma información está en texto en la página.


## Fotos de stock (temporales)
Las fotos son de [Unsplash](https://unsplash.com) (licencia gratuita, sin atribución obligatoria; se acredita por cortesía). Ya están recortadas a la proporción de cada espacio. **Sustitúyelas por fotos reales del negocio** con el mismo nombre de archivo y proporción. Si falta un archivo, la página vuelve a mostrar el marcador de color.

| Archivo | Proporción | Foto | Autor |
|---|---|---|---|
| `assets/img/hero.jpg` | 4:5 | https://unsplash.com/photos/g4lupAofR9c | John Rodriguez |
| `assets/img/barbero-1.jpg` | 1:1 | https://unsplash.com/photos/T_gTN3Po9RQ | Jeppe Mønster |
| `assets/img/barbero-2.jpg` | 1:1 | https://unsplash.com/photos/9gb8V2p1c-k | Daria Andriianova |
| `assets/img/barbero-3.jpg` | 1:1 | https://unsplash.com/photos/5st86wYikQQ | Damian Barczak |
| `assets/img/corte-1.jpg` | 3:4 | https://unsplash.com/photos/wE-GAKR9WaY | Amritpal Singh |
| `assets/img/corte-2.jpg` | 3:4 | https://unsplash.com/photos/Q82AM6BWBPM | Michael DeMoya |
| `assets/img/corte-3.jpg` | 3:4 | https://unsplash.com/photos/1Pmp9uxK8X8 | Agustin Fernandez |
| `assets/img/corte-4.jpg` | 3:4 | https://unsplash.com/photos/-sRVfY0f2d8 | Obi |
