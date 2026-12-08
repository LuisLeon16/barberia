# Navaja & Co. — Plantilla de landing para barbería

Landing page de una sola página para una barbería con cita puntual. Su objetivo es que el visitante **reserve por WhatsApp**. Hay un botón flotante siempre visible y un botón secundario **«Reservar en línea»** para negocios que ya usan una plataforma de citas.

Está hecha con HTML, CSS y JavaScript puros, sin dependencias ni build. Funciona en GitHub Pages dentro de un subdirectorio porque todas las rutas son relativas.

## Estructura

```
index.html                 Página (cada bloque marcado con <!-- SECCIÓN: ... -->)
assets/css/variables.css   Tokens: colores, tipografía, espaciado, radios, sombras
assets/css/style.css       Diseño completo (importa variables.css)
assets/js/main.js          Menú móvil, animaciones, WhatsApp por servicio, horario
assets/img/                Coloca aquí tus fotos (hoy vacía)
referencias/               Imágenes de inspiración (NO se usan en la página)
```

## Personalización rápida

### 1. Número de WhatsApp
Busca y reemplaza `503XXXXXXXX` por tu número (código de país + número, sin `+` ni espacios) en:
- `index.html`: todos los enlaces `wa.me` y `tel:`
- `assets/js/main.js`: `CONFIG.whatsapp`

Para cambiar el mensaje predefinido, edita el parámetro `?text=` de cada enlace. Debe ir codificado para URL: un espacio es `%20`, una coma es `%2C` y `&` es `%26`. Los mensajes de cada servicio en la lista de precios se generan solos desde `main.js`.

### 2. Enlace de «Reservar en línea»
Reemplaza `https://example.com/reservas` (aparece 2 veces en `index.html`) por el enlace de tu plataforma: Booksy, Fresha, Calendly, AgendaPro, etc. Si no usas ninguna, borra esos botones.

### 3. Colores y tipografía
Edita **solo** `assets/css/variables.css`:

| Variable | Uso |
|---|---|
| `--color-bg`, `--color-bg-alt` | Fondos oscuros |
| `--color-light` | Secciones claras (crema) |
| `--color-primary` | Botones y acentos sobre oscuro |
| `--color-primary-ink` | Acentos sobre crema (más oscuro para cumplir contraste) |
| `--color-text`, `--color-text-muted` | Texto sobre oscuro |
| `--color-text-dark`, `--color-text-dark-muted` | Texto sobre crema |
| `--font-display`, `--font-body` | Títulos y cuerpo |

Si cambias la fuente, actualiza también el `<link>` de Google Fonts en `index.html`. Al cambiar colores, verifica el contraste (mínimo 4.5:1 para texto) en <https://webaim.org/resources/contrastchecker/>.

### 4. Fotos
No hay imágenes reales. Las fotos son placeholders hechos con CSS (`.placeholder`), así que la página nunca se ve rota. Para poner tus fotos:

1. Copia tus imágenes a `assets/img/` (por ejemplo `hero.jpg`, `barbero-1.jpg` o `trabajo-1.jpg`). Usa JPG o WebP de 1200 px como máximo y menos de 250 KB.
2. Sustituye el `<div class="placeholder ..." role="img" aria-label="...">` por:
   ```html
   <img src="assets/img/hero.jpg" alt="Descripción de la foto" loading="lazy"
        style="width:100%;height:100%;object-fit:cover">
   ```
   En el hero quita `loading="lazy"`. Pasa el texto del `aria-label` al `alt`.

Tamaños sugeridos: hero en 4:5 (960×1200), barberos en 1:1 aproximado (800×840) y galería en 4:3 o 3:4.

### 5. Textos, precios y horario
- Precios y servicios: sección `SECCIÓN: Servicios y precios`. Cada `<a class="price-item" data-service="...">` arma su propio mensaje de WhatsApp.
- Horario: actualiza la tabla en `index.html` **y** `CONFIG.hours` en `main.js`. El JS resalta el día actual y muestra «Abierto ahora» o «Cerrado ahora».
- Dirección y mapa: en `SECCIÓN: Horario y ubicación`. Para usar un mapa real, reemplaza `.map-placeholder` por el `<iframe>` que te da Google Maps (Compartir → Insertar mapa) y añádele `title="Mapa de ubicación"` y `loading="lazy"`.
- Nombre del negocio: busca `Navaja` en `index.html` y `CONFIG.businessName` en `main.js`.

### 6. Reutilizar en otro giro
Cada bloque está comentado con `<!-- SECCIÓN: nombre -->`. Puedes borrar o duplicar secciones completas sin afectar a las demás, porque los estilos están agrupados con el mismo nombre en `style.css`.

## Publicar en GitHub Pages
1. Sube la carpeta a un repositorio.
2. Ve a *Settings → Pages → Deploy from a branch* y elige `main` y `/root`.
3. La página quedará en `https://usuario.github.io/repositorio/`. Las rutas relativas funcionan sin cambios.

## Notas técnicas
- Es mobile-first, con puntos de quiebre en **768 px** y **1200 px**. La base está probada desde 360 px.
- Las animaciones usan IntersectionObserver y se desactivan con `prefers-reduced-motion`. Sin JavaScript, todo el contenido sigue visible.
- Las FAQ usan `<details>/<summary>`, que es accesible con teclado sin JS.
- No usa Bootstrap ni jQuery: con CSS Grid basta y así se evita el aspecto de plantilla genérica.


## Fotos de stock (temporales)
Las fotos son de [Unsplash](https://unsplash.com) (licencia gratuita, sin atribución obligatoria; se acredita por cortesía). Ya están recortadas a la proporción de cada espacio. **Sustitúyelas por fotos reales del negocio** con el mismo nombre de archivo y proporción. Si falta un archivo, la página vuelve a mostrar el marcador de color.

| Archivo | Proporción | Foto | Autor |
|---|---|---|---|
| `assets/img/hero.jpg` | 4:5 | https://unsplash.com/photos/X03HwElKqfM | Mitchell Orr |
| `assets/img/barbero-1.jpg` | 4:4.2 | https://unsplash.com/photos/taZSJ6xmt48 | Eugene Chystiakov |
| `assets/img/barbero-2.jpg` | 4:4.2 | https://unsplash.com/photos/_DJz2MWO40g | Dwayne joe |
| `assets/img/barbero-3.jpg` | 4:4.2 | https://unsplash.com/photos/GJyn4iKlSJM | syahmi syahir |
| `assets/img/trabajo-1.jpg` | 4:5 | https://unsplash.com/photos/5st86wYikQQ | Damian Barczak |
| `assets/img/trabajo-2.jpg` | 4:5 | https://unsplash.com/photos/1Pmp9uxK8X8 | Agustin Fernandez |
| `assets/img/trabajo-3.jpg` | 4:5 | https://unsplash.com/photos/JnBFuqiW3SE | Bob Seppala |
| `assets/img/trabajo-4.jpg` | 4:5 | https://unsplash.com/photos/wE-GAKR9WaY | Amritpal Singh |
| `assets/img/trabajo-5.jpg` | 4:5 | https://unsplash.com/photos/1Ig9rw7aC5g | Antonio Reynoso |
