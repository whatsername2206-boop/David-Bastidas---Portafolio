# Portafolio de cineasta — Guía en español

Sitio web estático (HTML + CSS + JavaScript puro). **No necesitas instalar nada ni saber programar**: solo editar unos pocos archivos de texto y copiar imágenes.

---

## 1. ¿Qué hay dentro?

```
portafolio-cineasta/
├─ index.html            Portada (video/imagen a pantalla completa)
├─ portfolio.html        Cuadrícula de obras con filtros
├─ project.html          Página de cada proyecto (se genera sola desde projects.js)
├─ about.html            Sobre mí
├─ contact.html          Contacto
├─ 404.html              Página de "no encontrada"
│
├─ site-config.js   ◄── TU NOMBRE, correo, redes, video de portada, textos de "Sobre mí"
├─ projects.js      ◄── TUS PROYECTOS (aquí añades películas)
├─ translations.js  ◄── Menús y textos fijos en español / inglés
│
├─ styles.css            Diseño (colores y fuentes arriba del archivo)
├─ script.js             Funcionamiento (no hace falta tocarlo)
├─ netlify.toml          Ajustes para publicar en Netlify (no tocar)
└─ assets/
   ├─ images/
   │  ├─ home/            Imagen de portada
   │  ├─ about/           Tu fotografía
   │  ├─ project-01/ …    Una carpeta por proyecto (portada + fotogramas)
   │  └─ ...
   ├─ videos/             Video de portada (opcional)
   └─ fonts/              Tipografías propias (opcional)
```

Los **3 proyectos de ejemplo** (`project-01`, `project-02`, `project-03`) son **ficticios**, con imágenes generadas artificialmente y libres de derechos. Están ahí para mostrar cómo se verá el sitio; bórralos cuando tengas tu obra (ver sección 6).

---

## 2. Verlo en tu computadora

Descomprime el ZIP y haz **doble clic en `index.html`**. Se abrirá en tu navegador. Cada vez que edites un archivo, guarda y recarga la página (F5).

Para editar usa cualquier editor de texto (Bloc de notas, TextEdit en modo texto plano, o el gratuito [VS Code](https://code.visualstudio.com/)). **Guarda siempre en formato UTF-8** para que las tildes y la ñ se vean bien.

---

## 3. Cambiar el nombre del cineasta

Abre **`site-config.js`** y busca:

```js
name: "Nombre del cineasta",
```

Cámbialo por tu nombre, por ejemplo `name: "Ana Rivera",`. Se actualiza solo en la cabecera, la portada, la pestaña del navegador y el pie de página.

En el mismo archivo puedes cambiar: la profesión bajo el nombre (`tagline_es` / `tagline_en`), tu correo (`email`), tus redes (`links`), el video de portada (`home_video`) y todos los textos de "Sobre mí".

> Lo que está entre `[corchetes]` son marcadores: reemplázalos por tu texto real.
> No borres comillas, comas ni llaves. Si algo deja de funcionar, revisa que no falte una coma.

---

## 4. Cambiar fotografías y videos

### Reglas de oro para las imágenes
- Formato **JPG**. Ancho recomendado: **1600 px** (portadas de proyecto: 1280 px de ancho).
- Peso: idealmente **menos de 300 KB** por imagen. Puedes comprimirlas gratis en [squoosh.app](https://squoosh.app) (calidad 75–80 %).
- Usa nombres **sin espacios, sin tildes y en minúscula**: `frame-01.jpg`, no `Fotograma Uno.JPG`. *(Netlify distingue mayúsculas de minúsculas: `Foto.jpg` y `foto.jpg` son archivos distintos.)*

### Portada de inicio
- **Imagen:** reemplaza `assets/images/home/hero.jpg` por la tuya (mismo nombre), o cambia `home_image` en `site-config.js`. Tamaño ideal 1920×1080.
- **Video de fondo (opcional):** copia tu MP4 a `assets/videos/` y en `site-config.js` escribe:
  ```js
  home_video: "assets/videos/portada.mp4",
  ```
  - Empieza **siempre sin sonido**; el visitante lo activa con el botón de volumen. También hay botón de pausa.
  - Si no se puede reproducir (o el visitante tiene "ahorro de datos" / movimiento reducido), se muestra la imagen.
  - Recomendado: MP4 H.264, 1280×720, 10–30 s, menos de 8 MB.
  - Para volver a solo imagen: `home_video: "",`

### Fotografía personal ("Sobre mí")
Reemplaza `assets/images/about/portrait-placeholder.jpg` o cambia `about_photo` en `site-config.js`. Proporción ideal 4:5 (vertical), p. ej. 900×1125 px.

### Videos de tus películas
**No los subas al sitio** (pesan demasiado). Súbelos a **Vimeo o YouTube** y pega el enlace normal en `video_url` dentro de `projects.js`. El reproductor solo se carga cuando el visitante pulsa play, así el sitio sigue siendo rápido. También funciona un MP4 propio pequeño (`video_url: "assets/videos/corto.mp4"`).

---

## 5. Añadir un proyecto nuevo (sin tocar el diseño)

1. **Crea una carpeta** en `assets/images/`, por ejemplo `assets/images/mi-pelicula/`, y copia allí la portada (`cover.jpg`) y los fotogramas (`frame-01.jpg`, `frame-02.jpg`…).
2. Abre **`projects.js`**, copia un bloque completo (desde `{` hasta `},`), pégalo antes del cierre `];` y cambia los datos:

```js
{
  id: "mi-pelicula",                  // único, sin espacios ni tildes
  layout: "editorial",                // editorial | split | centered (opcional)

  title_es: "Mi película",
  title_en: "My film",
  year: "2027",
  category: "film",                   // film | experimental | documentary | videoart | photography | other
  role_es: "Dirección y guion",
  role_en: "Direction and screenplay",

  cover_image: "assets/images/mi-pelicula/cover.jpg",
  video_url: "https://vimeo.com/123456789",

  description_es: "Descripción artística...",
  description_en: "Artistic description...",
  synopsis_es: "Sinopsis...",
  synopsis_en: "Synopsis...",

  credits_es: [["Dirección", "Tu nombre"], ["Fotografía", "Nombre"]],
  credits_en: [["Direction", "Your name"], ["Cinematography", "Name"]],

  gallery: [
    "assets/images/mi-pelicula/frame-01.jpg",
    "assets/images/mi-pelicula/frame-02.jpg"
  ]
},
```

3. Guarda. ¡Listo! Aparecerá en la cuadrícula, en su filtro de categoría y tendrá su propia página (`project.html?id=mi-pelicula`) con botones de anterior/siguiente.

**Consejos**
- El **orden** de los bloques es el orden en que se muestran las obras (pon la más reciente o importante primero).
- Para separar párrafos en un texto largo escribe `\n\n`.
- Los campos que no tengas aún pueden quedar vacíos (`""` o `[]`): esa sección simplemente no se muestra.
- Si falta una traducción (por ejemplo `synopsis_en`), el sitio muestra **`[Traducción pendiente]`** (puedes cambiar ese texto en `translations.js`, en `missing`).
- `layout` cambia la composición de la página: `editorial` (texto en columnas + mosaico), `split` (texto fijo a la izquierda, imágenes a la derecha) o `centered` (título centrado con mucho espacio). Alterna entre ellas según la obra.
- Para accesibilidad puedes describir un fotograma así: `{ src: "assets/images/mi-pelicula/frame-02.jpg", alt_es: "Una mujer en la ventana", alt_en: "A woman at the window" }`.
- Si tras guardar la cuadrícula muestra un aviso sobre `projects.js`, falta una coma, comilla o llave en lo último que escribiste.

---

## 6. Quitar los ejemplos ficticios

1. En `projects.js`, borra los tres bloques de ejemplo (de `{ id: "ejemplo-01-niebla"` … hasta su `},`).
2. Borra las carpetas `assets/images/project-01`, `project-02`, `project-03`.
3. Cuando añadas obras reales, no pongas `demo: true` (esa línea muestra la etiqueta "Ejemplo ficticio").

---

## 7. Idiomas (ES / EN)

- Selector **ES / EN** arriba a la derecha. El idioma elegido se mantiene al navegar por todo el sitio.
- Textos fijos (menús, categorías, botones): `translations.js`.
- Textos de "Sobre mí" y contacto: `site-config.js` (`bio_es`/`bio_en`, etc.).
- Textos de cada obra: `projects.js` (`title_es`/`title_en`, etc.).
- No se usa traducción automática: tú escribes ambas versiones.

---

## 8. Publicar gratis en Netlify (la forma más fácil: arrastrar y soltar)

1. Crea una cuenta gratuita en <https://app.netlify.com/signup> (puedes usar tu correo o Google).
2. Descomprime el ZIP en tu computadora. Debes tener **una carpeta** (`portafolio-cineasta`) con `index.html` directamente dentro.
3. Entra a <https://app.netlify.com/drop> y **arrastra la carpeta completa** a la zona indicada.
4. En unos segundos Netlify te da una dirección pública tipo `https://nombre-aleatorio.netlify.app`.
5. **Cambiar la dirección:** en Netlify → *Site configuration* → *Change site name* (por ejemplo `tunombre.netlify.app`, si está libre).
6. **Actualizar el sitio después:** en Netlify abre tu sitio → pestaña **Deploys** → arrastra de nuevo la carpeta actualizada sobre el recuadro "Drag and drop your site output folder here".
7. **Dominio propio (opcional):** *Domain management* → *Add a domain*. El dominio se compra aparte; el alojamiento en Netlify sigue siendo gratuito.

Las páginas de proyecto funcionan escribiendo su dirección directamente (por ejemplo `https://tusitio.netlify.app/project.html?id=mi-pelicula`) y se pueden compartir.

---

## 9. Personalizar colores y tipografías

Al inicio de `styles.css`, en `:root`, están los colores (`--black`, `--charcoal`, `--paper`, `--grey`) y las familias tipográficas (`--serif`, `--sans`). Por defecto se usan tipografías ya instaladas en cada dispositivo (no se descarga nada, así el sitio es más rápido y no depende de servicios externos). Para usar una fuente propia, sigue el bloque comentado "FUENTES PROPIAS" al principio de `styles.css`.

---

## 10. Solución de problemas

| Síntoma | Causa probable |
|---|---|
| La cuadrícula está vacía o muestra un aviso | Error de escritura en `projects.js` (falta una coma, comilla o llave). Revisa el último bloque editado. |
| Una imagen muestra "Imagen no disponible" | La ruta o el nombre no coinciden (mayúsculas, espacios, `.jpg` vs `.jpeg`). Compáralo con el nombre real del archivo. |
| Las tildes se ven raras | Guarda el archivo en codificación **UTF-8**. |
| Un proyecto nuevo no aparece | Revisa que el `id` sea único y que `category` esté escrita exactamente como en la lista. |
| El video de portada no se ve | Revisa la ruta en `home_video`; el sitio mostrará la imagen mientras tanto. |
| Cambié algo y en Netlify no se ve | Vuelve a arrastrar la carpeta en *Deploys* y recarga con Ctrl+F5. |

---

## 11. Notas técnicas

- 100 % estático: sin base de datos, sin servidor, sin suscripciones, sin librerías ni servicios externos obligatorios. Funciona sin conexión a internet (salvo los videos de YouTube/Vimeo).
- Los reproductores de YouTube (modo `nocookie`) y Vimeo (`dnt`) se cargan **solo al pulsar play**.
- Accesible: navegación por teclado, enlace "Saltar al contenido", textos alternativos, respeto a "reducir movimiento", etiquetas para lectores de pantalla.
- Limitación conocida: como cada proyecto se genera en el navegador, al compartir un enlace de proyecto en redes la vista previa mostrará el título genérico del sitio.
- Las imágenes de ejemplo se generaron por código; no son fotografías de terceros.
