/* ============================================================
   DATOS DEL NEGOCIO: este es el ÚNICO archivo que se edita.
   - Cambia solo lo que está entre comillas "así".
   - No borres las comas ni las comillas.
   - Al terminar, abre index.html?preparar (lo explica LEEME.txt).
   ============================================================ */
var DATOS = {

  /* true  = muestra: se ven la franja y las notas de ejemplo, y Google no la guarda (noindex).
     false = web definitiva: todo eso desaparece. */
  demostracion: true,

  /* --- Negocio --- */
  nombre: "Clínica Sonrisa",
  frase: "Tu dentista en Miraflores",
  apoyo: "Cuéntanos qué necesitas por WhatsApp y coordinamos tu cita.",

  /* --- WhatsApp: con 51 delante, solo números ---
     OJO: este número es provisional. CAMBIAR ANTES DE ENTREGAR por el de la clínica. */
  whatsapp: "51932462537",
  mensaje: "Hola, quiero agendar una cita en Clínica Sonrisa",
  boton: "Agendar por WhatsApp",
  botonCabecera: "Agendar cita",
  botonTratamiento: "Consultar por WhatsApp",

  /* --- Tratamientos: 4 ---
     foto: ruta en img/ o enlace. foco: qué parte se ve si la foto se recorta (horizontal vertical).
     zoom (opcional): acerca la foto hacia el foco; 1.8 = 80 % más grande.
     dientes: el dibujo en la esquina de la foto. "todos", "arco" (con la línea del alineador),
     "frente", "uno" (implante) o "" para no poner dibujo. */
  tituloTratamientos: "Tratamientos",
  tratamientos: [
    {
      nombre: "Limpieza dental",
      texto: "Retiramos sarro y manchas superficiales.",
      mensaje: "Hola, quiero información sobre limpieza dental en Clínica Sonrisa",
      foto: "https://images.pexels.com/photos/3881290/pexels-photo-3881290.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=640",
      descripcion: "Dos especialistas con mascarilla y guantes realizan una limpieza dental a una paciente",
      foco: "45% 60%",
      dientes: "todos"
    },
    {
      nombre: "Ortodoncia",
      texto: "Evaluamos tu mordida y la posición de tus dientes.",
      mensaje: "Hola, quiero información sobre ortodoncia en Clínica Sonrisa",
      foto: "https://images.pexels.com/photos/3845985/pexels-photo-3845985.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1600&h=1024",
      descripcion: "Mano que sostiene un alineador transparente de ortodoncia sobre fondo blanco",
      foco: "50% 50%",
      zoom: 1.8,
      dientes: "arco"
    },
    {
      nombre: "Blanqueamiento",
      texto: "Revisamos si es adecuado para ti antes de empezar.",
      mensaje: "Hola, quiero información sobre blanqueamiento en Clínica Sonrisa",
      foto: "https://images.pexels.com/photos/5622239/pexels-photo-5622239.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=640",
      descripcion: "Especialista muestra a un paciente una guía de tonos de dientes",
      foco: "62% 50%",
      dientes: "frente"
    },
    {
      nombre: "Implantes",
      texto: "Una opción para reemplazar dientes perdidos.",
      mensaje: "Hola, quiero información sobre implantes en Clínica Sonrisa",
      foto: "https://images.pexels.com/photos/6502343/pexels-photo-6502343.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1000&h=640",
      descripcion: "Modelo de un implante dental entre dos dientes, con la corona al lado",
      foco: "50% 55%",
      dientes: "uno"
    }
  ],

  /* --- Cómo agendar: 3 pasos --- */
  tituloPasos: "Cómo agendar",
  pasos: [
    { titulo: "Escríbenos", texto: "Dinos qué tratamiento buscas." },
    { titulo: "Elige tu horario", texto: "Coordinamos el día y la hora por chat." },
    { titulo: "Ven a tu cita", texto: "Te esperamos en Miraflores." }
  ],
  /* Va sobre la foto del consultorio, encima del mensaje general de WhatsApp */
  etiquetaMensaje: "Tu mensaje ya va escrito",

  /* --- Dónde y cuándo ---
     Escribe la dirección exacta cuando la confirme la clínica, p. ej. "Calle, número, piso".
     Vacía: en la muestra sale «notaDireccion»; en la web definitiva, solo la zona. */
  tituloDonde: "Dónde y cuándo",
  etiquetaZona: "Dónde",
  zona: "Miraflores, Lima",
  direccion: "",
  etiquetaHorario: "Cuándo",
  horarioDias: "Lunes a sábado",
  horarioHoras: "9 a. m. a 7 p. m.",
  /* Los 7 días, de lunes a domingo: true = atiende, false = cerrado. Que coincida con horarioDias. */
  diasLetras: "LMMJVSD",
  diasAtencion: [true, true, true, true, true, true, false],

  /* --- Pie --- */
  notaFotos: "Fotos referenciales",

  /* --- Franja y notas: solo salen cuando demostracion es true --- */
  franja: "Versión de muestra · datos por confirmar con la clínica",
  notaTratamientos: "Tratamientos de ejemplo",
  notaDireccion: "Dirección exacta por confirmar",
  notaHorario: "Horario de ejemplo",

  /* --- Colores ---
     whatsapp: solo para botones y enlaces de WhatsApp, lleva letra blanca encima. */
  colores: {
    fondo: "#FFFFFF",
    bloque: "#F4F8F8",
    texto: "#12303A",
    whatsapp: "#0B7A4B"
  },

  /* --- Logo y fotos grandes: ruta en img/ o enlace --- */
  logo: "img/logo.svg",
  portada: "https://images.pexels.com/photos/3881161/pexels-photo-3881161.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=1200",
  portadaDescripcion: "Paciente sonriendo en el sillón de un consultorio dental",
  portadaFoco: "38% 50%",
  consultorio: "https://images.pexels.com/photos/6812480/pexels-photo-6812480.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800",
  consultorioDescripcion: "Consultorio dental moderno, blanco y con luz natural",

  /* --- Google y la tarjeta de WhatsApp --- */
  titulo: "Clínica Sonrisa · Dentista en Miraflores",
  descripcion: "Limpieza dental, ortodoncia, blanqueamiento e implantes en Miraflores, Lima. Agenda tu cita por WhatsApp.",

  /* Dirección donde quedará publicada, p. ej. "https://www.negocio.pe/". Vacía si aún no se sabe. */
  direccionPublica: "",

  /* Imagen de la tarjeta de WhatsApp: JPG de 1200 x 630. Un enlace completo, o una
     ruta como "img/compartir.jpg" (la ruta necesita también la dirección pública). */
  imagenCompartir: "https://images.pexels.com/photos/3881161/pexels-photo-3881161.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=630"
};
