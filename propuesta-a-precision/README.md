# Milímetro — Propuesta A · «Precisión»

Landing de una página para una barbería ficticia con cita puntual. El objetivo es que el visitante **reserve por WhatsApp**.

La dirección visual es editorial y suiza: fondo papel, tinta negra, un solo acento naranja señal, retícula asimétrica de 12 columnas y una tipografía de anchura variable. La jerarquía sale de la tipografía y el espaciado, no de las fotos.

Está hecha con HTML, CSS y JS puros, sin dependencias. Todas las rutas son relativas, así que funciona en GitHub Pages dentro de un subdirectorio.

## Archivos
```
index.html                 Página; cada bloque marcado con <!-- SECCIÓN: ... -->
assets/css/variables.css   Tokens: paleta, tipografías, escalas, espaciado
assets/css/style.css       Diseño completo (importa variables.css)
assets/js/main.js          Menú, reloj en vivo, abierto/cerrado, regla animada, WhatsApp por servicio
assets/img/                Tus fotos (vacía)
```

## Qué cambiar
1. **WhatsApp.** Busca y reemplaza `503XXXXXXXX` en `index.html` y en `CONFIG.whatsapp` de `main.js`. Los enlaces «Reservar» de la tabla y del equipo generan su mensaje desde `main.js`. Los demás llevan el texto en `?text=`, codificado para URL (`%20` es un espacio).
2. **Horario.** Edita la tabla `.timetable` en `index.html` **y** `CONFIG.hours` en `main.js`. El reloj y el estado abierto/cerrado usan la zona horaria `America/El_Salvador`. Si el local está en otro país, cambia `CONFIG.timeZone`.
3. **Paleta.** Solo se edita `variables.css`. El naranja tiene dos tonos:
   - `--color-signal` se usa como fondo de botones, con texto tinta encima.
   - `--color-signal-ink`, más oscuro, se usa como texto sobre papel para cumplir el contraste AA.
   Si cambias uno, revisa el otro en <https://webaim.org/resources/contrastchecker/>.
4. **Tipografías.** Son Archivo, con eje de anchura de 62 % a 125 %, y JetBrains Mono. Si cambias Archivo, elige una fuente con eje `wdth`, porque los titulares dependen de `font-stretch`. Actualiza también el `<link>` de Google Fonts.
5. **Fotos.** Las láminas del muestrario (`.plate__img`) son planos técnicos hechos con CSS. Para usar una foto, sustituye el `<div ... role="img" aria-label="...">` por `<img src="assets/img/trabajo-1.jpg" alt="..." loading="lazy" style="width:100%;height:100%;object-fit:cover">` y pasa el `aria-label` al `alt`.
6. **Mapa.** Reemplaza `.map-sheet` por el `<iframe>` de Google Maps (Compartir → Insertar mapa) y añade `title="Mapa de ubicación"` y `loading="lazy"`.
7. **Textos.** Nombre, dirección, barberos, precios, garantía y FAQ están en `index.html`, cada uno en su `SECCIÓN`.

## Publicar en GitHub Pages
Sube la carpeta al repositorio. Luego ve a Settings → Pages → Deploy from a branch y elige `main` con `/root`. Las rutas relativas funcionan sin cambios.

## Notas
- Es mobile-first, con cortes en 768 px y 1200 px. En móvil, la tabla de precios se convierte en fichas apiladas.
- Con `prefers-reduced-motion` se desactivan la regla animada, el parpadeo del reloj y las apariciones. Sin JS todo el contenido sigue visible.
- La ficha de la portada muestra datos reales: la hora del local y si está abierto según `CONFIG.hours`. No inventa disponibilidad.


## Fotos de stock (temporales)
Las fotos son de [Unsplash](https://unsplash.com) (licencia gratuita, sin atribución obligatoria; se acredita por cortesía). Ya están recortadas a la proporción de cada espacio. **Sustitúyelas por fotos reales del negocio** con el mismo nombre de archivo y proporción. Si falta un archivo, la página vuelve a mostrar el marcador de color.

| Archivo | Proporción | Foto | Autor |
|---|---|---|---|
| `assets/img/trabajo-1.jpg` | 4:3 | https://unsplash.com/photos/S3GxGKyGPWM | Ahmad Ebadi |
| `assets/img/trabajo-2.jpg` | 4:3 | https://unsplash.com/photos/4k60yfGy7fU | Mr Shave |
| `assets/img/trabajo-3.jpg` | 4:3 | https://unsplash.com/photos/JnBFuqiW3SE | Bob Seppala |
| `assets/img/trabajo-4.jpg` | 4:3 | https://unsplash.com/photos/oQspbwv1fmo | Josh Marty |
| `assets/img/servicio-corte-barba.jpg` | 4:3 | https://unsplash.com/photos/DrG4V5skbMY | Gulom Nazarov |
| `assets/img/servicio-clasico.jpg` | 4:3 | https://unsplash.com/photos/z0Cyh9nGLFY | André Reis |
| `assets/img/servicio-fade.jpg` | 4:3 | https://unsplash.com/photos/xO8OpsasyZA | Mitchell Orr |
| `assets/img/servicio-perfilado.jpg` | 4:3 | https://unsplash.com/photos/iDbTDUzQTxY | Mitchell Orr |
| `assets/img/servicio-junior.jpg` | 4:3 | https://unsplash.com/photos/4brY7Bwss1I | Ibrahim guetar |
| `assets/img/barbero-ricardo.jpg` y `barbero-ricardo-mini.jpg` | 4:5 | https://unsplash.com/photos/-LZKulytHbs | Kawê Rodrigues |
| `assets/img/barbero-mauricio.jpg` y `barbero-mauricio-mini.jpg` | 4:5 | https://unsplash.com/photos/iGf2nAz7QZg | Kawê Rodrigues |
| `assets/img/barbero-kevin.jpg` y `barbero-kevin-mini.jpg` | 4:5 | https://unsplash.com/photos/-ucnC7PMDqE | Chris Knight |
