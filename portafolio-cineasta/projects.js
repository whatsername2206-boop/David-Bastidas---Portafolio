/* =====================================================================
   PROYECTOS DEL PORTAFOLIO
   ---------------------------------------------------------------------
   CÓMO AÑADIR UNA PELÍCULA / OBRA NUEVA (3 pasos):

     1. Crea una carpeta en assets/images/ con el nombre de tu proyecto,
        por ejemplo:  assets/images/mi-pelicula/
        y copia allí tu portada y tus fotogramas (JPG, ancho 1600 px).

     2. COPIA uno de los bloques de abajo (desde la llave { hasta la
        llave }, incluida la coma final), pégalo al final de la lista
        y cambia los datos.

     3. Guarda el archivo. ¡Listo! No hay que tocar el diseño.

   REGLAS SENCILLAS:
   - El orden de la lista es el orden en que aparecen las obras.
   - Cada "id" debe ser único, sin espacios ni tildes (ej: "mi-pelicula").
   - Cada línea termina con coma ",".
   - Si un campo no lo tienes aún, déjalo vacío: ""  (o [] en listas).
   - Si falta la traducción a un idioma, el sitio mostrará un aviso
     editable ("[Traducción pendiente]").

   CATEGORÍAS permitidas (escríbelas exactamente así):
     "short film"          -> Cortometraje
     "documentary"   -> Documental
     "videoclip and live sessions"      -> Videoclip y Sesiones en Vivo
     "photography"   -> Fotografía
     "other"         -> Otros trabajos

   VIDEO (video_url): pega el enlace normal de YouTube o Vimeo, o la ruta
   de un MP4 propio (ej: "assets/videos/mi-pelicula.mp4"). Déjalo "" si
   aún no hay video.

   DISEÑO DE LA PÁGINA (layout), opcional — cambia la composición:
     "editorial" -> texto en dos columnas y fotogramas en mosaico asimétrico
     "split"     -> texto fijo a la izquierda, imágenes grandes a la derecha
     "centered"  -> texto centrado con mucho espacio y fotogramas alternados
   Si no lo pones, se usa "editorial".

   CRÉDITOS: lista de pares ["Cargo", "Nombre"].
   TEXTOS LARGOS: para separar párrafos escribe \n\n

   GALERÍA: lista de fotogramas. Puede ser solo la ruta de la imagen, o un
   bloque con texto alternativo para accesibilidad:
     "assets/images/mi-pelicula/frame-01.jpg",
     { src: "assets/images/mi-pelicula/frame-02.jpg",
       alt_es: "Descripción breve", alt_en: "Short description" },

   demo: true  -> muestra la etiqueta "Ejemplo ficticio". BÓRRALO (o pon
                  false) en tus obras reales.
   ===================================================================== */

const PROJECTS = [

  /* ------------------------------------------------------------------
     EJEMPLO 1 — Cine (composición "editorial")
     ------------------------------------------------------------------ */
  {
    id: "Quebranto del Ruin",
    demo: false,
    layout: "editorial",

    title_es: "Quebranto del Ruin",
    title_en: "The ruin's breakdown",
    year: "2026",
    category: "film",
    role_es: "Dirección y Guion",
    role_en: "Direction and Screenplay",

    cover_image: "assets/images/project-01/cover.PNG",
    video_url: "",

    description_es: "Director del cortometraje Quebranto, producción que aborda diversas tematicas relacionadas a las calles de Bogota y su estrecha relacion con las muestras de arte callejero como el rap y el grafitti.\n\n El proyecto hace parte de una trilogía conformada por el documental El Quebranto del Ruin y el videoclip Quebranto del Ruin, integrando ficción, documental y videoclip en una misma propuesta audiovisual",
    description_en: "Director of the short film Quebranto, production that addresses various themes related to the streets of Bogota and its close relationship with street art samples such as rap and graffiti.\n\n The project is part of a trilogy consisting of the documentary The Ruin's Breakdown and the video clip The Ruin's Breakdown, integrating fiction, documentary and video clip in a single audiovisual proposal.",

    synopsis_es: "Martin, un joven de la localidad de San Cristobal en Bogota, recorre la ciudad durante un dia con un solo objetivo; conseguir el dinero suficiente para darle un regalo de cumpleaños a su hermana. Cada decision que toma y obstaculo en el camino le obligara a enfrentarse a la realidad que cuestiona la establidad de su entorno.",
    synopsis_en: "Martin, a young man from the San Cristobal neighborhood in Bogota, walks the city during a day with a single objective: to earn enough money to buy a gift for his sister. Each decision he makes and obstacle on the way will force him to face the reality that questions the stability of his environment.",

    credits_es: [
      ["Dirección", "David Bastidas y Oscar Chala"],
      ["Fotografía", "Steven Rivas"],
      ["Montaje", "Oscar Chala"],
      ["Sonido", "Samuel Beltran"]
    ],
    credits_en: [
      ["Direction", "David Bastidas and Oscar Chala"],
      ["Cinematography", "Steven Rivas"],
      ["Editing", "Oscar Chala"],  
      ["Sound", "Samuel Beltran"] 
    ],

    gallery: [
      "assets/images/project-01/frame-07.JPEG",
      "assets/images/project-01/frame-05.JPEG",
      "assets/images/project-01/frame-01.PNG",
      "assets/images/project-01/frame-08.JPEG",
      "assets/images/project-01/frame-06.JPEG",
      "assets/images/project-01/frame-03.PNG"
    ]
  },

  /* ------------------------------------------------------------------
     EJEMPLO 2 — Experimental (composición "split")
     ------------------------------------------------------------------ */
  {
    id: "ejemplo-02-interferencia",
    demo: false,
    layout: "split",

    title_es: "Ejemplo II — Interferencia",
    title_en: "Example II — Interference",
    year: "2026",
    category: "experimental",
    role_es: "Realización [ejemplo]",
    role_en: "Production [example]",

    cover_image: "assets/images/project-02/cover.jpg",
    video_url: "",

    description_es: "OBRA FICTICIA DE DEMOSTRACIÓN. Aquí se muestra una composición distinta: el texto permanece fijo a la izquierda mientras los fotogramas se desplazan a la derecha.\n\nÚtil para piezas de videoarte o experimentación donde la imagen manda.",
    description_en: "FICTIONAL DEMO WORK. This shows a different composition: the text stays fixed on the left while the stills scroll on the right.\n\nUseful for video art or experimental pieces where the image leads.",

    synopsis_es: "[Sinopsis de ejemplo] Ondas, ruido y luz: una imagen que se descompone para volver a formarse.",
    synopsis_en: "[Sample synopsis] Waves, noise and light: an image that breaks apart to form itself again.",

    credits_es: [
      ["Realización", "[Nombre]"],
      ["Sonido", "[Nombre]"]
    ],
    credits_en: [
      ["Production", "[Name]"],
      ["Sound", "[Name]"]
    ],

    gallery: [
      "assets/images/project-02/frame-01.jpg",
      "assets/images/project-02/frame-02.jpg",
      "assets/images/project-02/frame-03.jpg",
      "assets/images/project-02/frame-04.jpg",
      "assets/images/project-02/frame-05.jpg",
      "assets/images/project-02/frame-06.jpg"
    ]
  },

  /* ------------------------------------------------------------------
     EJEMPLO 3 — Fotografía (composición "centered")
     ------------------------------------------------------------------ */
  {
    id: "ejemplo-03-habitacion",
    demo: true,
    layout: "centered",

    title_es: "Ejemplo III — Habitación",
    title_en: "Example III — Room",
    year: "2025",
    category: "photography",
    role_es: "Fotografía [ejemplo]",
    role_en: "Photography [example]",

    cover_image: "assets/images/project-03/cover.jpg",
    video_url: "",

    description_es: "OBRA FICTICIA DE DEMOSTRACIÓN. Una tercera composición: título centrado, mucho espacio negativo y fotogramas alternados.\n\nPensada para series fotográficas o piezas contemplativas.",
    description_en: "FICTIONAL DEMO WORK. A third composition: centered title, plenty of negative space and alternating stills.\n\nDesigned for photographic series or contemplative pieces.",

    synopsis_es: "[Sinopsis de ejemplo] La luz entra por una ventana y recorre una habitación vacía durante un día.",
    synopsis_en: "[Sample synopsis] Light enters through a window and travels across an empty room over a day.",

    credits_es: [
      ["Fotografía", "[Nombre]"]
    ],
    credits_en: [
      ["Photography", "[Name]"]
    ],

    gallery: [
      "assets/images/project-03/frame-01.jpg",
      "assets/images/project-03/frame-02.jpg",
      "assets/images/project-03/frame-03.jpg",
      "assets/images/project-03/frame-04.jpg",
      "assets/images/project-03/frame-05.jpg",
      "assets/images/project-03/frame-06.jpg"
    ]
  },

  // ------------------------------------------------------------------
  // PLANTILLA EN BLANCO — PARA AÑADIR UN PROYECTO NUEVO:
  // 1) Copia desde la línea "{" hasta "}," (todas las líneas de abajo).
  // 2) Pégalas debajo de esta explicación, quitando los "//" del inicio.
  // 3) Cambia los datos.
  // ------------------------------------------------------------------
  // {
  //   id: "mi-pelicula",
  //   layout: "editorial",
  //
  //   title_es: "Título en español",
  //   title_en: "Title in English",
  //   year: "2026",
  //   category: "shortfilm",
  //   role_es: "Dirección",
  //   role_en: "Direction",
  //
  //   cover_image: "assets/images/mi-pelicula/cover.jpg",
  //   video_url: "https://vimeo.com/000000000",
  //
  //   description_es: "Descripción artística.",
  //   description_en: "Artistic description.",
  //
  //   synopsis_es: "Sinopsis.",
  //   synopsis_en: "Synopsis.",
  //
  //   credits_es: [["Dirección", "Tu nombre"]],
  //   credits_en: [["Direction", "Your name"]],
  //
  //   gallery: [
  //     "assets/images/mi-pelicula/frame-01.jpg",
  //     "assets/images/mi-pelicula/frame-02.jpg"
  //   ]
  // },

];
