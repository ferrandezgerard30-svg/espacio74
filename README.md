# Espacio74 — Sitio web

Peluquería de autor en Pamplona (Plaza del Castillo 42). Sitio estático, sin dependencias ni build: HTML + CSS + JS vanilla. Listo para Vercel + GitHub.

## Estructura
```
.
├── index.html         # Inicio
├── nosotras.html      # Equipo, valores, salón
├── servicios.html     # Catálogo + precios (anclas: #corte #color #tratamientos #novias #talleres #formaciones)
├── galeria.html       # Galería con lightbox
├── contacto.html      # Info, formulario (→ WhatsApp) y mapa
├── css/style.css
├── js/main.js
├── img/               # Imágenes (galería + local)
├── vercel.json        # cleanUrls + cache de imágenes
├── robots.txt · sitemap.xml
```

## Publicar en Vercel (paso a paso)
1. Crea un repositorio en GitHub y sube esta carpeta:
   ```bash
   git init
   git add .
   git commit -m "Espacio74 — nueva web"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/espacio74.git
   git push -u origin main
   ```
2. Entra en vercel.com → **Add New → Project** → importa el repo.
3. Framework Preset: **Other** (no requiere build). Pulsa **Deploy**.
4. Para el dominio espacio74.com: Project → **Settings → Domains** → añade el dominio y apunta los DNS según indique Vercel.

## Personalizar
- **Teléfono / WhatsApp:** busca `623165782` y `34623165782` y reemplaza si cambia.
- **Reservas online:** el botón "Reservar" llama por teléfono. Para usar Booksy/Fresha/Treatwell, sustituye `href="tel:+34623165782"` por la URL de reservas.
- **Fotos del equipo:** en `nosotras.html`, dentro de cada `<div class="team-card__photo">` reemplaza el `<div class="team-card__ph">N</div>` por `<img src="img/equipo-X.webp" alt="Nombre">`.
- **Reseñas de Google:** el bloque de testimonio es estático. Para un widget en vivo puedes integrar Elfsight / Google Reviews.
- **Colores y tipografías:** todo está en variables CSS al inicio de `css/style.css`.

## Notas
- Optimizado para móvil y escritorio, con animaciones suaves, `prefers-reduced-motion`, foco visible y datos estructurados (Schema HairSalon).
- El formulario de contacto no usa servidor: abre WhatsApp con el mensaje. Si quieres recibir emails, conecta Formspree o similar.

## Novedades de esta versión
- **Diseño autocontenido:** cada `.html` lleva el CSS y el JS embebidos dentro del propio archivo. Puedes abrir cualquier página haciendo **doble clic** (sin servidor) y se verá con todo el diseño. Las carpetas `css/` y `js/` se conservan solo como fuente editable.
- **Reseñas de Google:** bloque de reseñas en la home y página dedicada `resenas.html`, con badge 4,9★, tarjetas y botón **"Escribir una reseña"**.

## Enlazar el botón "Escribir una reseña" (importante)
Ahora mismo el botón usa un marcador: `placeid=REEMPLAZAR_PLACE_ID`. Para que abra directamente el formulario de reseña de tu ficha:
1. Entra en https://developers.google.com/maps/documentation/places/web-service/place-id (o busca "Place ID Finder").
2. Busca **Espacio74, Plaza del Castillo 42, Pamplona** y copia su **Place ID** (algo como `ChIJ...`).
3. En `index.html` y `resenas.html`, reemplaza todas las apariciones de `REEMPLAZAR_PLACE_ID` por ese ID.
   - El enlace final queda: `https://search.google.com/local/writereview?placeid=ChIJ...`
4. Mientras tanto, el botón "Ver en Google Maps / Ver todas en Google" ya funciona buscando el negocio por nombre.

> Atajo: si no quieres buscar el Place ID, puedes dejar ambos botones apuntando a
> `https://www.google.com/maps/search/?api=1&query=Espacio74%20Plaza%20del%20Castillo%2042%20Pamplona`
> (abre la ficha, donde está el botón "Escribir una reseña").

## Editar el diseño después de embeber
Si cambias `css/style.css` o `js/main.js`, vuelve a embeberlos en los HTML con este comando (necesita Python):
```bash
python3 - << 'PY'
css=open('css/style.css').read(); js=open('js/main.js').read()
import re
for f in ['index.html','servicios.html','nosotras.html','galeria.html','contacto.html','resenas.html']:
    h=open(f).read()
    h=re.sub(r'<style>.*?</style>', '<style>\n'+css+'\n</style>', h, count=1, flags=re.S)
    h=re.sub(r'<script>\n//.*?</script>', '<script>\n'+js+'\n</script>', h, count=1, flags=re.S)
    open(f,'w').write(h)
print('reembebido')
PY
```
