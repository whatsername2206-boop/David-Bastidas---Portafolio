/* =====================================================================
   TEXTOS DEL SITIO EN ESPAÑOL (es) E INGLÉS (en)
   ---------------------------------------------------------------------
   Aquí están los textos fijos: menús, botones, categorías, títulos de
   sección. Para cambiar una palabra, edita el texto entre comillas.
   Los textos de "Sobre mí" están en site-config.js y los de cada
   película en projects.js.
   ===================================================================== */

const I18N = {

  /* Marcador que se muestra cuando falta una traducción.
     Puedes cambiar el texto si lo prefieres. */
  missing: {
    es: "[Traducción pendiente]",
    en: "[Translation pending]"
  },

  es: {
    "meta.home": "Director y realizador audiovisual",
    "nav.portfolio": "Portafolio",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",
    "nav.menu": "Menú",
    "nav.close": "Cerrar",
    "nav.skip": "Saltar al contenido",
    "nav.language": "Idioma",
    "home.enter": "Ver portafolio",
    "home.scroll": "Desplazar",
    "video.pause": "Pausar video",
    "video.play": "Reproducir video",
    "video.mute": "Silenciar",
    "video.unmute": "Activar sonido",

    "portfolio.title": "Portafolio",
    "portfolio.filters": "Filtrar por categoría",
    "portfolio.empty": "Todavía no hay obras en esta categoría.",
    "portfolio.count.one": "1 obra",
    "portfolio.count.many": "{n} obras",
    "portfolio.open": "Abrir proyecto",

    "cat.all": "Todos",
    "cat.short film": "Cortometraje",
    "cat.documentary": "Documental",
    "cat.videoclip and live sessions": "Videoclip y Sesiones en Vivo",
    "cat.photography": "Fotografía",
    "cat.other": "Otros trabajos",

    "project.year": "Año",
    "project.category": "Categoría",
    "project.role": "Función",
    "project.description": "Descripción",
    "project.synopsis": "Sinopsis",
    "project.credits": "Créditos",
    "project.gallery": "Fotogramas",
    "project.back": "Volver al portafolio",
    "project.prev": "Anterior",
    "project.next": "Siguiente",
    "project.demo": "Ejemplo ficticio — reemplázalo por tu obra",
    "project.novideo": "El video de este proyecto todavía no está disponible.",
    "project.playvideo": "Reproducir video",
    "project.notfound.title": "Proyecto no encontrado",
    "project.notfound.text": "Esta obra no existe o fue retirada.",

    "gallery.open": "Ampliar imagen",
    "gallery.close": "Cerrar",
    "gallery.prev": "Imagen anterior",
    "gallery.next": "Imagen siguiente",
    "img.missing": "Imagen no disponible",

    "about.title": "Sobre mí",
    "about.bio": "Biografía",
    "about.statement": "Intereses artísticos",
    "about.vision": "Visión cinematográfica",
    "about.disciplines": "Disciplinas",
    "about.contact": "Contacto",

    "contact.title": "Contacto",
    "contact.intro": "Para proyectos, colaboraciones, proyecciones o simplemente para conversar sobre imagen.",
    "contact.email": "Correo electrónico",
    "contact.elsewhere": "En otros lugares",

    "footer.rights": "Todos los derechos reservados.",
    "footer.top": "Volver arriba",

    "404.title": "Página no encontrada",
    "404.text": "La página que buscas no existe.",
    "404.back": "Volver al inicio"
  },

  en: {
    "meta.home": "Director and filmmaker",
    "nav.portfolio": "Portfolio",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.close": "Close",
    "nav.skip": "Skip to content",
    "nav.language": "Language",
    "home.enter": "View portfolio",
    "home.scroll": "Scroll",
    "video.pause": "Pause video",
    "video.play": "Play video",
    "video.mute": "Mute",
    "video.unmute": "Turn sound on",

    "portfolio.title": "Portfolio",
    "portfolio.filters": "Filter by category",
    "portfolio.empty": "There are no works in this category yet.",
    "portfolio.count.one": "1 work",
    "portfolio.count.many": "{n} works",
    "portfolio.open": "Open project",

    "cat.all": "All",
    "cat.short film": "Short Film",
    "cat.documentary": "Documentary",
    "cat.videoclip and live sessions": "Videoclip and Live Sessions",
    "cat.photography": "Photography",
    "cat.other": "Other Works",

    "project.year": "Year",
    "project.category": "Category",
    "project.role": "Role",
    "project.description": "Description",
    "project.synopsis": "Synopsis",
    "project.credits": "Credits",
    "project.gallery": "Film stills",
    "project.back": "Back to portfolio",
    "project.prev": "Previous",
    "project.next": "Next",
    "project.demo": "Fictional example — replace it with your work",
    "project.novideo": "The video for this project is not available yet.",
    "project.playvideo": "Play video",
    "project.notfound.title": "Project not found",
    "project.notfound.text": "This work does not exist or has been removed.",

    "gallery.open": "Enlarge image",
    "gallery.close": "Close",
    "gallery.prev": "Previous image",
    "gallery.next": "Next image",
    "img.missing": "Image not available",

    "about.title": "About",
    "about.bio": "Biography",
    "about.statement": "Artistic interests",
    "about.vision": "Cinematic vision",
    "about.disciplines": "Disciplines",
    "about.contact": "Contact",

    "contact.title": "Contact",
    "contact.intro": "For projects, collaborations, screenings, or simply to talk about images.",
    "contact.email": "Email",
    "contact.elsewhere": "Elsewhere",

    "footer.rights": "All rights reserved.",
    "footer.top": "Back to top",

    "404.title": "Page not found",
    "404.text": "The page you are looking for does not exist.",
    "404.back": "Back to home"
  }
};

/* Categorías en el orden en que aparecen en el filtro.
   "id" es el código que usas en projects.js (category: "film"). No lo cambies. */
const CATEGORIES = ["film", "experimental", "documentary", "videoart", "photography", "other"];
