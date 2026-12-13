/* =====================================================================
   AJUSTES GENERALES DEL SITIO
   ---------------------------------------------------------------------
   Este es el archivo donde cambias tu nombre, tu correo, tus redes,
   el video de portada y los textos de "Sobre mí".

   REGLAS SENCILLAS:
   - Cambia solo lo que está entre comillas "...".
   - No borres las comillas, las comas ni las llaves { }.
   - Si no quieres usar algo, déjalo vacío: ""
   ===================================================================== */

const SITE = {

  /* ---------- 1. TU NOMBRE ----------
     Aparece en la cabecera, en la portada y en el pie de página.
     Cuando lo definas, reemplaza "Nombre del cineasta" por tu nombre. */
  name: "David Bastidas",

  /* Profesión que aparece bajo el nombre en la portada. */
  tagline_es: "Director y realizador audiovisual",
  tagline_en: "Director and filmmaker",

  /* ---------- 2. PORTADA (HOME) ----------
     home_image: imagen de portada. Se usa siempre como alternativa.
     home_video: deja "" si no tienes video. Si tienes uno, copia el archivo
                 a assets/videos/ y escribe, por ejemplo: "assets/videos/portada.mp4"
                 (recomendado: MP4 H.264, 1280x720, sin audio o con audio,
                 de 10 a 30 segundos y menos de 8 MB).
     El video SIEMPRE empieza sin sonido; el visitante decide si lo activa. */
  home_image: "assets/images/home/hero.jpg",
  home_video: "",

  /* ---------- 3. CONTACTO Y REDES ----------
     Si dejas una dirección vacía "", ese enlace no se muestra. */
  email: "david.bastidas2206@gmail.com",          // <- escribe aquí tu correo real
  links: [
    { label: "Instagram", url: "https://www.instagram.com/" },   // <- pega tu perfil
    { label: "Vimeo",     url: "https://vimeo.com/" },           // <- pega tu perfil
    { label: "YouTube",   url: "https://www.youtube.com/" },     // <- pega tu canal
    // Puedes añadir más (FilmFreeway, IMDb, LinkedIn...). Copia esta línea:
    // { label: "FilmFreeway", url: "https://filmfreeway.com/tu-perfil" },
  ],

  /* ---------- 4. SOBRE MÍ ----------
     Todo lo que está entre [corchetes] es un marcador: reemplázalo por tu
     texto real. Para separar párrafos, deja una línea en blanco usando \n\n */

  about_photo: "assets/images/about/portrait-placeholder.jpeg",   // tu fotografía
  about_photo_alt_es: "Fotografía personal (imagen de ejemplo)",
  about_photo_alt_en: "Personal photograph (placeholder image)",

  bio_es: "[Escribe aquí tu biografía. Cuéntala con tus propias palabras: de dónde vienes, cómo llegaste al cine, qué te mueve.]\n\n[Segundo párrafo opcional.]",
  bio_en: "[Write your biography here. Tell it in your own words: where you come from, how you came to cinema, what moves you.]\n\n[Optional second paragraph.]",

  statement_es: "[Texto de ejemplo — reemplázalo] La imagen como territorio de exploración: lo que se insinúa, lo que permanece fuera de campo, el tiempo como material.",
  statement_en: "[Sample text — replace it] The image as a territory of exploration: what is hinted at, what stays off-screen, time as material.",

  vision_es: "[Texto de ejemplo — reemplázalo] Describe aquí tu visión cinematográfica: cómo miras, qué te interesa filmar y por qué.",
  vision_en: "[Sample text — replace it] Describe your cinematic vision here: how you look, what you want to film and why.",

  /* Disciplinas y especialidades (puedes añadir o quitar líneas). */
  disciplines_es: [
    "Cine experimental",
    "Cine de autor",
    "Narrativa visual",
    "Exploración de la imagen",
    "Fotografía cinematográfica",
    "Experimentación audiovisual"
  ],
  disciplines_en: [
    "Experimental film",
    "Auteur cinema",
    "Visual storytelling",
    "Exploration of the image",
    "Cinematic photography",
    "Audiovisual experimentation"
  ]
};
