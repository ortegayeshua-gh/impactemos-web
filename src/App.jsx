import React, { useState, useEffect } from 'react';
import logoPrincipal from './assets/logo-impactemos.png';
import logoEje1 from './assets/logo-eje1.png';
import logoEje2 from './assets/logo-eje2.png';
import logoEje3 from './assets/logo-eje3.png';
import logoEje4 from './assets/logo-eje4.png';
import logoCorazon from './assets/corazon.png';
import fotoYeshua from './assets/yeshua.png';
import fotoKevin from './assets/kevin.png';

// Importación de las 5 imágenes
import imgRelleno1 from './assets/RellenoSanitario2026-1.avif';
import imgRelleno2 from './assets/RellenoSanitario2026-2.avif';
import imgRelleno3 from './assets/RellenoSanitario2026-3.avif';
import imgRelleno4 from './assets/RellenoSanitario2026-4.avif';
import imgRelleno5 from './assets/RellenoSanitario2026-5.avif';

// Enlace oficial de WhatsApp con mensaje predeterminado
const whatsappUrl = "https://api.whatsapp.com/send?phone=+526644910531&text=Hola%20Kevin,%20quiero%20sumarme%20a%20la%20siguiente%20actividad.%20%F0%9F%92%99%20%C2%BFComo%20puedo%20ayudar%3F%20%E2%9C%A8";

// Enlace oficial de PayPal
const paypalUrl = "https://www.paypal.com/paypalme/impactemosmx";

// URL de tu Google Apps Script conectada a la hoja Impactemos México | A.C. (pestaña Board)
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyrUJRtqUii7Hr1301pvBC_AjeMvoZILGd6khAAMOtUxIhMYp5pn_Tm5F-PTt77gXs3Eg/exec";

// Clave de almacenamiento local para conservar menores ya apadrinados
const STORAGE_KEY_APADRINADOS = "impactemosmx_menores_apadrinados_v1";

// Rutas de subpáginas
const ROUTE_HOME = "/";
const ROUTE_RELLENO = "/rellenosanitario2026";
const ROUTE_MEMORIAS = "/alberguelasmemorias2026";

const normalizePath = (pathname) => {
  const clean = (pathname || "/").toLowerCase().replace(/\/+$/, "");
  if (clean === ROUTE_RELLENO) return ROUTE_RELLENO;
  if (clean === ROUTE_MEMORIAS) return ROUTE_MEMORIAS;
  return ROUTE_HOME;
};

// Fechas objetivo (Hora de Tijuana PST -08:00)
const TARGET_DATE_RELLENO = new Date('2026-12-12T10:00:00-08:00').getTime();
const TARGET_DATE_MEMORIAS = new Date('2026-12-20T12:00:00-08:00').getTime();

// Relación de los 21 niños y niñas del Albergue Las Memorias
const menoresAlbergue = [
  { nombre: "Lidia Quiroz", tipo: "NIÑA", edadEs: "14 años", edadEn: "14 years old", ropaEs: "L adulto", ropaEn: "Adult L", calzadoEs: "8 americano", calzadoEn: "8 US" },
  { nombre: "Briana Ruiz", tipo: "NIÑA", edadEs: "13 años", edadEn: "13 years old", ropaEs: "S adulto", ropaEn: "Adult S", calzadoEs: "5 mexicano", calzadoEn: "5 MX" },
  { nombre: "Mar Sofia", tipo: "NIÑA", edadEs: "16 años", edadEn: "16 years old", ropaEs: "M", ropaEn: "M", calzadoEs: "23½ mexicano", calzadoEn: "23½ MX" },
  { nombre: "Tadeo Maya", tipo: "NIÑO", edadEs: "18 años", edadEn: "18 years old", ropaEs: "S juvenil", ropaEn: "Youth S", calzadoEs: "7 americano", calzadoEn: "7 US" },
  { nombre: "Diego Reinol", tipo: "NIÑO", edadEs: "15 años", edadEn: "15 years old", ropaEs: "L", ropaEn: "L", calzadoEs: "12 americano", calzadoEn: "12 US" },
  { nombre: "Iker Jimenez", tipo: "NIÑO", edadEs: "9 años", edadEn: "9 years old", ropaEs: "10-11 niño", ropaEn: "Kids 10-11", calzadoEs: "20½ cm", calzadoEn: "20½ cm" },
  { nombre: "Mateo Jimenez", tipo: "NIÑO", edadEs: "10 años", edadEn: "10 years old", ropaEs: "16", ropaEn: "16", calzadoEs: "23 cm", calzadoEn: "23 cm" },
  { nombre: "Isabella Rubio", tipo: "NIÑA", edadEs: "10 años", edadEn: "10 years old", ropaEs: "14", ropaEn: "14", calzadoEs: "6 americano", calzadoEn: "6 US" },
  { nombre: "Cholain Medrano", tipo: "NIÑA", edadEs: "13 años", edadEn: "13 years old", ropaEs: "M", ropaEn: "M", calzadoEs: "4½ americano", calzadoEn: "4½ US" },
  { nombre: "Karen Gonzales", tipo: "NIÑA", edadEs: "10 años", edadEn: "10 years old", ropaEs: "S", ropaEn: "S", calzadoEs: "5 mexicano", calzadoEn: "5 MX" },
  { nombre: "Liam Gonzales", tipo: "NIÑO", edadEs: "8 años", edadEn: "8 years old", ropaEs: "7-8", ropaEn: "7-8", calzadoEs: "19 cm", calzadoEn: "19 cm" },
  { nombre: "Sofia D' Leon", tipo: "NIÑA", edadEs: "3 años", edadEn: "3 years old", ropaEs: "3T", ropaEn: "3T", calzadoEs: "13 cm", calzadoEn: "13 cm" },
  { nombre: "Emiliano Negrete", tipo: "NIÑO", edadEs: "10 años", edadEn: "10 years old", ropaEs: "16", ropaEn: "16", calzadoEs: "4 americano", calzadoEn: "4 US" },
  { nombre: "Zoe Trejo", tipo: "NIÑA", edadEs: "14 años", edadEn: "14 years old", ropaEs: "M", ropaEn: "M", calzadoEs: "5 mexicano", calzadoEn: "5 MX" },
  { nombre: "Leira Ruiz", tipo: "NIÑA", edadEs: "recién nacida", edadEn: "newborn", ropaEs: "recién nacida", ropaEn: "newborn", calzadoEs: "—", calzadoEn: "—" },
  { nombre: "Jasiel Hernandez", tipo: "NIÑO", edadEs: "2½ años", edadEn: "2½ years old", ropaEs: "3T", ropaEn: "3T", calzadoEs: "14 cm", calzadoEn: "14 cm" },
  { nombre: "Alessi Quezada", tipo: "NIÑA", edadEs: "14 años", edadEn: "14 years old", ropaEs: "XS", ropaEn: "XS", calzadoEs: "3½ americano", calzadoEn: "3½ US" },
  { nombre: "Maggie Quezada", tipo: "NIÑA", edadEs: "13 años", edadEn: "13 years old", ropaEs: "XS", ropaEn: "XS", calzadoEs: "3 americano", calzadoEn: "3 US" },
  { nombre: "Paola Lopez", tipo: "NIÑA", edadEs: "10 años", edadEn: "10 years old", ropaEs: "10", ropaEn: "10", calzadoEs: "1 americano", calzadoEn: "1 US" },
  { nombre: "Keila Lopez", tipo: "NIÑA", edadEs: "10 años", edadEn: "10 years old", ropaEs: "10", ropaEn: "10", calzadoEs: "1 americano", calzadoEn: "1 US" },
  { nombre: "Celeste Cuadros", tipo: "NIÑA", edadEs: "10 años", edadEn: "10 years old", ropaEs: "S", ropaEn: "S", calzadoEs: "5 mexicano", calzadoEn: "5 MX" }
];

// Historias emotivas asociadas a cada fotografía
const galeriaHistorias = [
  {
    img: imgRelleno1,
    titulo: "El brillo de una sonrisa",
    historiaEs: "A pesar de las dificultades cotidianas en el entorno del basurero municipal, la niñez guarda una ilusión inquebrantable. Cada pequeña visita y cada detalle logran encender sonrisas genuinas que nos recuerdan la importancia de estar presentes.",
    historiaEn: "Despite everyday hardships around the municipal dump, children hold onto an unbreakable hope. Every small visit and every gesture sparks genuine smiles that remind us of the importance of showing up."
  },
  {
    img: imgRelleno2,
    titulo: "Fuerza y amor maternal",
    historiaEs: "Madres valientes que todos los días sostienen a sus familias con el corazón por delante. Su esfuerzo diario es un testimonio de amor incondicional y de la lucha constante por un futuro mejor para sus hijos.",
    historiaEn: "Brave mothers who support their families every single day leading with their hearts. Their daily effort is a testament to unconditional love and a constant struggle for a better future for their children."
  },
  {
    img: imgRelleno3,
    titulo: "Comunidad unida por la esperanza",
    historiaEs: "Cuando nos unimos como sociedad, rompemos barreras y llevamos calor humano a donde más se necesita. Esta jornada representa un puente de solidaridad y apoyo mutuo para toda la comunidad.",
    historiaEn: "When we come together as a society, we break barriers and bring human warmth where it is needed most. This outreach day represents a bridge of solidarity and mutual support for the entire community."
  },
  {
    img: imgRelleno4,
    titulo: "Pequeños pasos, grandes sueños",
    historiaEs: "Niñas y niños con aspiraciones infinitas que merecen oportunidades, educación y momentos de sano esparcimiento. Apoyarlos hoy es sembrar la semilla de un mañana lleno de posibilidades.",
    historiaEn: "Children with boundless aspirations who deserve opportunities, education, and moments of healthy recreation. Supporting them today plants the seed for a tomorrow full of possibilities."
  },
  {
    img: imgRelleno5,
    titulo: "Guardianes fieles en la adversidad",
    historiaEs: "En medio del entorno difícil del relleno sanitario, los perritos de la zona sobreviven compartiendo la misma vulnerabilidad. A través de Zoolidario México, les llevamos alimento, cuidado y esperanza, reconociendo su lealtad incondicional y dándoles una voz de protección.",
    historiaEn: "Amidst the difficult environment of the landfill, local dogs survive sharing the same vulnerability. Through Zoolidario México, we bring them food, care, and hope, honoring their unconditional loyalty and giving them a voice of protection."
  }
];

const opcionesActividadEs = [
  "Llevemos Esperanza al Relleno Sanitario de Tijuana (12 de Diciembre 2026)",
  "Ser madrina o padrino en el Albergue Las Memorias",
  "Voluntariado general / Próximas actividades",
  "Juntos Somos Más",
  "EcoImpacto México",
  "Zoolidario México",
  "Red de Líderes",
  "Otra"
];

const opcionesActividadEn = [
  "Llevemos Esperanza al Relleno Sanitario de Tijuana (12 de Diciembre 2026)",
  "Become a godmother or godfather at Albergue Las Memorias",
  "General volunteering / Upcoming activities",
  "Juntos Somos Más",
  "EcoImpacto México",
  "Zoolidario México",
  "Red de Líderes",
  "Other"
];

const estadosRepublica = [
  "Aguascalientes",
  "Baja California",
  "Baja California Sur",
  "Campeche",
  "Chiapas",
  "Chihuahua",
  "Ciudad de México",
  "Coahuila",
  "Colima",
  "Durango",
  "Estado de México",
  "Guanajuato",
  "Guerrero",
  "Hidalgo",
  "Jalisco",
  "Michoacán",
  "Morelos",
  "Nayarit",
  "Nuevo León",
  "Oaxaca",
  "Puebla",
  "Querétaro",
  "Quintana Roo",
  "San Luis Potosí",
  "Sinaloa",
  "Sonora",
  "Tabasco",
  "Tamaulipas",
  "Tlaxcala",
  "Veracruz",
  "Yucatán",
  "Zacatecas",
  "Extranjero"
];

const opcionesComoTeEnteraste = [
  "Instagram",
  "Facebook",
  "TikTok",
  "YouTube",
  "WhatsApp",
  "Invitación de un amigo, familiar o conocido",
  "Página web de Impactemos México",
  "Escuela, universidad o trabajo",
  "Evento o módulo presencial",
  "Otro"
];

const opcionesGenero = [
  "Mujer",
  "Hombre",
  "No binario",
  "Prefiero no decirlo",
  "Otros"
];

const opcionesContacto = [
  "Que me envíen información por correo",
  "Que me envíen info por WhatsApp",
  "Solo quiero seguirlos en redes sociales",
  "Otros"
];

const initialFormState = {
  actividad: "",
  actividadOtra: "",
  apadrinado: "",
  primerApellido: "",
  segundoApellido: "",
  nombres: "",
  fechaNacimiento: "",
  genero: "",
  generoOtro: "",
  estado: "",
  municipio: "",
  colonia: "",
  correo: "",
  whatsapp: "",
  comoTeEnteraste: "",
  comoTeEnterasteOtro: "",
  contacto: [],
  contactoOtro: "",
  comentarios: ""
};

const calcularTiempoRestante = (targetTimestamp) => {
  const difference = targetTimestamp - Date.now();
  if (difference <= 0) {
    return { dias: 0, horas: 0, minutos: 0, segundos: 0, finalizado: true };
  }
  return {
    dias: Math.floor(difference / (1000 * 60 * 60 * 24)),
    horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((difference / 1000 / 60) % 60),
    segundos: Math.floor((difference / 1000) % 60),
    finalizado: false
  };
};

const translations = {
  es: {
    navInicio: "Inicio",
    navProxima: "Próximas Actividades",
    navQuienes: "Quiénes Somos",
    navEjes: "Cuatro Ejes",
    navContacto: "Contacto",
    btnUnete: "Únete",
    btnDona: "Dona",
    btnVolverInicio: "← Volver a Inicio",
    verDetallesActividad: "Ver detalles de la actividad →",
    proximasActividadesBadge: "Agenda Solidaria",
    proximasActividadesTitulo: "Próximas Actividades",
    proximasActividadesSub: "Haz clic en el nombre de cualquier actividad para conocer todos los detalles, galería y formas de participar.",

    heroTitulo: "Unidos por el cambio",
    heroSubtitulo: "Asociación civil enfocada en el desarrollo comunitario, asistencia social, protección ambiental, bienestar animal y participación cívica.",
    heroBtnActividad: "🌟 Apoya Nuestra Próxima Actividad",
    heroBtnEjes: "Conoce nuestros 4 ejes",
    jornadaBadge: "Sábado 12 de Diciembre de 2026 • 10:00 AM",
    jornadaTituloPrefijo: "Llevemos",
    jornadaTituloCursiva: "Esperanza",
    jornadaTituloSufijo: "al Relleno Sanitario de Tijuana",
    jornadaDesc: "Hay familias, niñas, niños y perritos viviendo en situación vulnerable en el basurero municipal de Tijuana que necesitan de nuestro apoyo. Súmate con tu donativo en especie, aportación económica o participando como voluntario.",
    jornadaFinalizado: "🌟 ¡Hoy es el gran día! Unidos estamos haciendo el cambio en el relleno sanitario.",
    faltanLabel: "⏳ Faltan:",
    diasLabel: "Días",
    horasLabel: "Horas",
    minutosLabel: "Minutos",
    segundosLabel: "Segundos",
    cuentaPiePrefix: "...para que",
    cuentaPieResaltado: "unidos hagamos el cambio",
    cuentaPieSuffix: "en el relleno sanitario 💙",
    galeriaAyuda: "Haz clic en cualquier imagen para conocer su historia y verla en grande",
    verHistoria: "🔍 Ver historia",
    colectaTitulo: "📦 ¿Qué puedes donar para esta colecta?",
    donarAlimentosLabel: "Alimentos:",
    donarAlimentosDesc: "No perecederos y agua embotellada.",
    donarRopaLabel: "Ropa y abrigo:",
    donarRopaDesc: "Ropa en buen estado, cobijas y calzado.",
    donarJuguetesLabel: "Juguetes:",
    donarJuguetesDesc: "Nuevos o en buen estado para la niñez.",
    donarAnimalLabel: "Bienestar animal:",
    donarAnimalDesc: "Alimento para perritos y artículos de higiene.",
    btnVoluntario: "📝 Regístrate como Voluntario",
    btnPaypal: "💳 Dona a través de PayPal",
    btnKevin: "💬 Mensaje a Kevin (Donación en Especie)",

    // Sección Albergue Las Memorias
    memoriasTagSuperior: "Actividad Solidaria • Apadrinamiento",
    memoriasTituloPrefijo: "¡Llevemos",
    memoriasTituloCursiva: "Alegría",
    memoriasTituloSufijo: "al Albergue Las Memorias!",
    memoriasSubtitulo: "Entrega de obsequios y convivencia con los niños y niñas del albergue",
    memoriasFechaBadge: "Domingo 20 de diciembre de 2026 • 12:00 PM",
    memoriasFinalizado: "✨ ¡Hoy es el gran día! Llevamos alegría al Albergue Las Memorias.",
    memoriasCuentaPiePrefix: "...para llevar",
    memoriasCuentaPieResaltado: "obsequios y convivencia",
    memoriasCuentaPieSuffix: "al Albergue Las Memorias ✨",
    btnSumarseVoluntario: "🙋‍♀️ Sumarse como Voluntario",
    btnQuieroApadrinar: "🎁 Quiero Apadrinar",
    btnDonarSeccion: "💙 Donar",
    apadrinamientoTitulo: "Apadrinamiento — Madrinas y Padrinos",
    apadrinamientoDesc: "Se buscan madrinas y padrinos que apadrinen a un niño o niña con un obsequio, según su edad, talla de ropa y calzado. Quien quiera sumarse nos escribe por Facebook o WhatsApp desde www.impactemosmx.org.",
    relacionTitulo: "Relación de niños y niñas",
    relacionSub: "21 menores (14 niñas y 7 niños) • Selecciona tu favorito para apadrinar",
    chipNina: "NIÑA",
    chipNino: "NIÑO",
    labelEdad: "Edad",
    labelRopa: "Ropa",
    labelCalzado: "Calzado",
    apadrinarEsteMenor: "Apadrinar",

    quienesBadge: "Institucional",
    quienesTitulo: "¿Quiénes Somos?",
    quienesDesc: "Constituida legalmente en julio de 2026 en Tijuana, Baja California, Impactemos México A.C. es una organización civil sin fines de lucro comprometida con mejorar la calidad de vida de las comunidades en situación de vulnerabilidad.",
    misionTitulo: "Nuestra Misión",
    misionDesc: "Mejorar la vida de las personas que más lo necesitan mediante acciones reales de ayuda, educación, protección del medio ambiente y bienestar animal, uniendo a la comunidad para lograr un cambio positivo.",
    misionPie: "Plan Operativo",
    visionTitulo: "Nuestra Visión",
    visionDesc: "Ser una organización que inspire confianza y logre un impacto real en México, promoviendo la solidaridad, la unión y la participación de todos para construir una mejor sociedad.",
    visionPie: "Baja California, México",
    liderazgoBadge: "Liderazgo",
    liderazgoTitulo: "Consejo Directivo y Socios Fundadores",
    liderazgoSub: "Impulsando la evolución social en Baja California.",
    cargoPresidente: "Presidente del Consejo Directivo",
    bioPresidente: "Liderazgo social enfocado en la estrategia digital, vinculación comunitaria y gestión de proyectos para el desarrollo de Baja California.",
    btnPerfilOficial: "Ver Perfil y Redes Oficiales",
    cargoSecretario: "Secretario y Tesorero",
    bioSecretario: "Co-fundador comprometido con la asistencia social, la estructuración administrativa y operativa de iniciativas comunitarias.",
    btnInstagramOficial: "Visitar Instagram Oficial",
    ejesBadge: "Ejes Especializados",
    ejesTitulo: "Nuestros Cuatro Ejes Operativos",
    ejesSub: "Cada programa cuenta con su propia identidad gráfica y enfoque especializado de intervención.",
    tabTodos: "Todos los Ejes",
    eje1Badge: "Eje 01",
    eje1Sub: "Asistencia Social y Apoyo Comunitario",
    eje1Desc: "Centros de acopio, entrega de apoyos alimentarios, brigadas asistenciales y comunitarias para grupos vulnerables.",
    eje2Badge: "Eje 02",
    eje2Sub: "Medio Ambiente y Sustentabilidad",
    eje2Desc: "Jornadas de reforestación urbana, talleres de educación ambiental, huertos urbanos y recuperación de espacios públicos.",
    eje3Badge: "Eje 03",
    eje3Sub: "Cuidado y Bienestar Animal",
    eje3Desc: "Campañas de concientización sobre tenencia responsable, fomento a la adopción, rescate animal y salud preventiva.",
    eje4Badge: "Eje 04",
    eje4Sub: "Liderazgo Juvenil y Participación Cívica",
    eje4Desc: "Talleres de formación cívica, capacitación tecnológica y digital, foros ciudadanos y proyectos comunitarios juveniles.",
    verActividades: "Ver Actividades",
    visitarPerfil: "Visitar perfil",
    frasesEje1: {
      ig: '"Suma esperanza con nosotros y mejora vidas."',
      tt: '"Vive nuestras brigadas de cerca y sé parte del cambio."',
      fb: '"Únete a nuestra gran comunidad solidaria en Tijuana."'
    },
    frasesEje2: {
      ig: '"Por un futuro más verde y sustentable."',
      tt: '"Acciones reales por nuestro planeta."',
      fb: '"Conecta con la ecología y cuida tu entorno."'
    },
    frasesEje3: {
      ig: '"Dales una voz y un hogar lleno de amor."',
      tt: '"Historias de rescate que mejoran corazones."',
      fb: '"Amor y respeto animal en cada acción."'
    },
    frasesEje4: {
      ig: '"Inspira el cambio social desde la juventud."',
      tt: '"Liderazgo en acción y participación cívica."',
      fb: '"Comunidad de líderes comprometidos con México."'
    },
    contactoBadge: "Ubicación y Enlace",
    contactoTitulo: "Ponte en contacto",
    contactoDesc: "¿Deseas sumarte como voluntario, proponer una alianza o conocer más sobre nuestros programas en Tijuana? Escríbenos directamente o conéctate en nuestras plataformas oficiales.",
    ubicacionTitulo: "Ubicación",
    ubicacionTexto: "Col. El Mirador, C.P. 22204, Tijuana, Baja California, México.",
    correoTitulo: "Correo Oficial",
    redesTitulo: "Redes Oficiales",
    redesSub: "Síguenos en nuestras plataformas:",
    otrasFormasBadge: "Aportaciones y Transferencias",
    otrasFormasTitulo: "Otras formas de ayudar",
    otrasFormasDesc: "Si deseas realizar una aportación directa mediante transferencia bancaria o PayPal, aquí tienes nuestros datos oficiales:",
    bancoLabel: "Banco",
    bancoValor: "Banco BBVA",
    beneficiarioLabel: "Beneficiario",
    beneficiarioValor: "Impactemos México AC",
    pesosTitulo: "Peso mexicano",
    dolaresTitulo: "Dólares",
    numCuentaLabel: "No. de Cuenta",
    clabeLabel: "No. Cuenta CLABE",
    paypalCardTitulo: "Donación en línea con PayPal",
    paypalCardDesc: "Aporta de forma rápida y segura desde cualquier lugar a través de nuestro enlace oficial:",
    paypalCardBtn: "Ir a PayPal",
    footerLema: '"Unidos por el cambio" • Tijuana, Baja California.',
    footerDerechos: "Todos los derechos reservados.",
    formTitulo: "💬 ¡Gracias por formar parte!",
    formNotaObligatoria: "Indica que la pregunta es obligatoria",
    formCerrarAria: "Cerrar formulario",
    exitoTitulo: "¡Gracias por sumarte a esta causa!",
    exitoParrafo: "Tu apoyo suma muchísimo. Muy pronto te estaremos escribiendo para agradecerte y contarte más sobre lo que estamos construyendo desde la ciudadanía organizada.",
    exitoLema: "💛 En Impactemos México creemos en lo que se puede lograr cuando hay voluntad de ayudar.",
    btnVolverSitio: "Volver al sitio",
    errCamposObligatorios: "Por favor completa todos los campos marcados con * antes de enviar.",
    errActividadOtra: "Por favor especifica a qué actividad te estás registrando.",
    errApadrinadoVacio: "Por favor selecciona el nombre de la niña o niño que deseas apadrinar.",
    errGeneroOtro: "Por favor especifica tu respuesta en la opción 'Otros' de género.",
    errEnterasteOtro: "Por favor especifica cómo te enteraste de esta actividad.",
    errContactoVacio: "Por favor selecciona al menos una opción en '¿Cómo te gustaría mantenerte en contacto con nosotros?'.",
    errContactoOtro: "Por favor especifica tu respuesta en la opción 'Otros' de contacto.",
    errConexion: "Ocurrió un problema de conexión al enviar tu registro. Intenta de nuevo por favor.",
    q1Label: "1. ¿A qué actividad te estás registrando?",
    q1Desc: "Esta información nos ayuda a organizar mejor cada actividad y a darte seguimiento personalizado.",
    q1PlaceholderSelect: "Selecciona una actividad...",
    q1OtraPlaceholder: "Escribe el nombre de la actividad...",
    qApadrinadoLabel: "🎁 ¿A qué niña o niño del Albergue Las Memorias deseas apadrinar?",
    qApadrinadoDesc: "Confirma o selecciona el menor para reservar tu apadrinamiento con su edad y tallas correspondientes.",
    qApadrinadoPlaceholder: "Selecciona una niña o niño...",
    q2Label: "2. Primer Apellido",
    q2Desc: "(Para poder dirigirnos a ti de forma cercana y personalizada)",
    q2Placeholder: "Tu primer apellido",
    q3Label: "3. Segundo Apellido",
    q3Desc: "(Para poder dirigirnos a ti de forma cercana y personalizada)",
    q3Placeholder: "Tu segundo apellido",
    q4Label: "4. Nombre(s)",
    q4Desc: "(Para poder dirigirnos a ti de forma cercana y personalizada)",
    q4Placeholder: "Tu(s) nombre(s)",
    q5Label: "5. Fecha de nacimiento",
    q5Desc: "Esta información es únicamente para fines estadísticos y para conocer mejor el perfil de las personas que se suman a nuestras actividades.",
    q6Label: "6. Género o sexo con el que te identificas",
    q6Desc: "Esta información nos permite generar reportes con perspectiva de inclusión y diversidad, exclusivamente para fines estadísticos y de impacto.",
    opcionalTag: "(Opcional)",
    q6OtroPlaceholder: "Especifica aquí...",
    q7Label: "7. Estado de la República",
    q7Desc: "Nos ayuda a identificar desde qué zonas se están uniendo más personas a la causa. Solo lo usaremos con fines estadísticos y de impacto comunitario.",
    q7PlaceholderSelect: "Selecciona un estado...",
    q8Label: "8. Municipio",
    q8Desc: "Nos ayuda a identificar desde qué zonas se están uniendo más personas a la causa. Solo lo usaremos con fines estadísticos y de impacto comunitario.",
    q8Placeholder: "Ej. Tijuana",
    q9Label: "9. Colonia",
    q9Desc: "Nos ayuda a identificar desde qué zonas se están uniendo más personas a la causa. Solo lo usaremos con fines estadísticos y de impacto comunitario.",
    q9Placeholder: "Nombre de tu colonia",
    q10Label: "10. Correo electrónico",
    q10Placeholder: "tucorreo@ejemplo.com",
    q11Label: "11. Número de WhatsApp",
    q11Placeholder: "Ej. 6641234567",
    q12Label: "12. ¿Cómo te enteraste de esta actividad?",
    q12PlaceholderSelect: "Selecciona una opción...",
    q12OtraPlaceholder: "Especifica cómo te enteraste...",
    q13Label: "13. ¿Cómo te gustaría mantenerte en contacto con nosotros?",
    q13Desc: "(Puedes marcar más de una opción)",
    q13OtroPlaceholder: "Especifica otro medio de contacto...",
    q14Label: "14. Comentarios, ideas o algo que quieras compartir con nosotros:",
    q14Placeholder: "Escribe aquí tus comentarios o ideas...",
    btnCancelar: "Cancelar",
    btnEnviando: "Enviando registro...",
    btnEnviarRegistro: "✅ Enviar mi registro",
    lightboxBadge: "Historia de Vida • Relleno Sanitario",
    lightboxContador: (actual, total) => `Imagen ${actual} de ${total}`,
    lightboxApoyar: "💬 Apoyar esta causa",
    modalGeneralDesc: "Gracias por tu interés en Impactemos México A.C. Nos pondremos en contacto contigo muy pronto.",
    modalGeneralBtn: "Entendido"
  },
  en: {
    navInicio: "Home",
    navProxima: "Upcoming Activities",
    navQuienes: "About Us",
    navEjes: "Four Pillars",
    navContacto: "Contact",
    btnUnete: "Join Us",
    btnDona: "Donate",
    btnVolverInicio: "← Back to Home",
    verDetallesActividad: "View activity details →",
    proximasActividadesBadge: "Solidarity Schedule",
    proximasActividadesTitulo: "Upcoming Activities",
    proximasActividadesSub: "Click the name of any activity to see full details, photo gallery, and ways to get involved.",

    heroTitulo: "United for Change",
    heroSubtitulo: "Civil association focused on community development, social assistance, environmental protection, animal welfare, and civic participation.",
    heroBtnActividad: "🌟 Support Our Next Activity",
    heroBtnEjes: "Explore our 4 pillars",
    jornadaBadge: "Saturday, December 12, 2026 • 10:00 AM",
    jornadaTituloPrefijo: "Llevemos",
    jornadaTituloCursiva: "Esperanza",
    jornadaTituloSufijo: "al Relleno Sanitario de Tijuana",
    jornadaDesc: "There are families, children, and dogs living in vulnerable conditions at Tijuana's municipal dump who need our support. Join us with an in-kind donation, financial contribution, or by volunteering.",
    jornadaFinalizado: "🌟 Today is the big day! Together we are making a difference at the landfill.",
    faltanLabel: "⏳ Time remaining:",
    diasLabel: "Days",
    horasLabel: "Hours",
    minutosLabel: "Minutes",
    segundosLabel: "Seconds",
    cuentaPiePrefix: "...until we",
    cuentaPieResaltado: "make the change together",
    cuentaPieSuffix: "at the landfill 💙",
    galeriaAyuda: "Click any photo to read its story and view it larger",
    verHistoria: "🔍 View story",
    colectaTitulo: "📦 What can you donate for this drive?",
    donarAlimentosLabel: "Food:",
    donarAlimentosDesc: "Non-perishable items and bottled water.",
    donarRopaLabel: "Clothing & warmth:",
    donarRopaDesc: "Gently used clothes, blankets, and footwear.",
    donarJuguetesLabel: "Toys:",
    donarJuguetesDesc: "New or gently used toys for children.",
    donarAnimalLabel: "Animal welfare:",
    donarAnimalDesc: "Dog food and hygiene supplies.",
    btnVoluntario: "📝 Register as a Volunteer",
    btnPaypal: "💳 Donate via PayPal",
    btnKevin: "💬 Message Kevin (In-Kind Donation)",

    // Sección Albergue Las Memorias
    memoriasTagSuperior: "Solidarity Event • Sponsorship",
    memoriasTituloPrefijo: "¡Llevemos",
    memoriasTituloCursiva: "Alegría",
    memoriasTituloSufijo: "al Albergue Las Memorias!",
    memoriasSubtitulo: "Gift distribution and time together with the boys and girls of the shelter",
    memoriasFechaBadge: "Sunday, December 20, 2026 • 12:00 PM",
    memoriasFinalizado: "✨ Today is the big day! Bringing joy to Albergue Las Memorias.",
    memoriasCuentaPiePrefix: "...until we bring",
    memoriasCuentaPieResaltado: "gifts and fellowship",
    memoriasCuentaPieSuffix: "to Albergue Las Memorias ✨",
    btnSumarseVoluntario: "🙋‍♀️ Join as a Volunteer",
    btnQuieroApadrinar: "🎁 I Want to Sponsor",
    btnDonarSeccion: "💙 Donate",
    apadrinamientoTitulo: "Sponsorship — Godmothers & Godfathers",
    apadrinamientoDesc: "We are looking for godmothers and godfathers to sponsor a boy or girl with a gift based on their age, clothing size, and shoe size. Anyone who wants to join can message us on Facebook or WhatsApp from www.impactemosmx.org.",
    relacionTitulo: "List of boys and girls",
    relacionSub: "21 children & youth (14 girls and 7 boys) • Pick one to sponsor",
    chipNina: "GIRL",
    chipNino: "BOY",
    labelEdad: "Age",
    labelRopa: "Clothing",
    labelCalzado: "Shoes",
    apadrinarEsteMenor: "Sponsor",

    quienesBadge: "Institutional",
    quienesTitulo: "About Us",
    quienesDesc: "Legally incorporated in July 2026 in Tijuana, Baja California, Impactemos México A.C. is a non-profit civil organization committed to improving quality of life in vulnerable communities.",
    misionTitulo: "Our Mission",
    misionDesc: "Improve the lives of people who need it most through real actions of support, education, environmental protection, and animal welfare, uniting the community to achieve positive change.",
    misionPie: "Operational Plan",
    visionTitulo: "Our Vision",
    visionDesc: "Be an organization that inspires trust and achieves real impact in Mexico, promoting solidarity, unity, and everyone's participation to build a better society.",
    visionPie: "Baja California, Mexico",
    liderazgoBadge: "Leadership",
    liderazgoTitulo: "Board of Directors and Founding Partners",
    liderazgoSub: "Driving social progress in Baja California.",
    cargoPresidente: "President of the Board of Directors",
    bioPresidente: "Social leadership focused on digital strategy, community outreach, and project management for the development of Baja California.",
    btnPerfilOficial: "View Profile & Official Links",
    cargoSecretario: "Secretary and Treasurer",
    bioSecretario: "Co-founder committed to social assistance, as well as administrative and operational structuring of community initiatives.",
    btnInstagramOficial: "Visit Official Instagram",
    ejesBadge: "Specialized Pillars",
    ejesTitulo: "Our Four Operational Pillars",
    ejesSub: "Each program has its own visual identity and specialized approach to community action.",
    tabTodos: "All Pillars",
    eje1Badge: "Pillar 01",
    eje1Sub: "Social Assistance and Community Support",
    eje1Desc: "Collection centers, food support distribution, assistance brigades, and community outreach for vulnerable groups.",
    eje2Badge: "Pillar 02",
    eje2Sub: "Environment and Sustainability",
    eje2Desc: "Urban reforestation drives, environmental education workshops, urban gardens, and public space recovery.",
    eje3Badge: "Pillar 03",
    eje3Sub: "Animal Care and Welfare",
    eje3Desc: "Awareness campaigns on responsible pet ownership, adoption advocacy, animal rescue, and preventive care.",
    eje4Badge: "Pillar 04",
    eje4Sub: "Youth Leadership and Civic Participation",
    eje4Desc: "Civic training workshops, tech and digital skills training, citizen forums, and youth community projects.",
    verActividades: "View Activities",
    visitarPerfil: "Visit profile",
    frasesEje1: {
      ig: '"Add hope with us and improve lives."',
      tt: '"Experience our brigades up close and be part of the change."',
      fb: '"Join our caring community in Tijuana."'
    },
    frasesEje2: {
      ig: '"For a greener and more sustainable future."',
      tt: '"Real actions for our planet."',
      fb: '"Connect with ecology and care for your surroundings."'
    },
    frasesEje3: {
      ig: '"Give them a voice and a home full of love."',
      tt: '"Rescue stories that touch hearts."',
      fb: '"Love and respect for animals in every action."'
    },
    frasesEje4: {
      ig: '"Inspire social change starting with youth."',
      tt: '"Leadership in action and civic participation."',
      fb: '"A community of leaders committed to Mexico."'
    },
    contactoBadge: "Location & Contact",
    contactoTitulo: "Get in touch",
    contactoDesc: "Want to join as a volunteer, propose a partnership, or learn more about our programs in Tijuana? Message us directly or connect on our official channels.",
    ubicacionTitulo: "Location",
    ubicacionTexto: "Col. El Mirador, C.P. 22204, Tijuana, Baja California, Mexico.",
    correoTitulo: "Official Email",
    redesTitulo: "Official Social Media",
    redesSub: "Follow us on our channels:",
    otrasFormasBadge: "Donations & Transfers",
    otrasFormasTitulo: "Other ways to help",
    otrasFormasDesc: "If you would like to make a direct contribution via bank transfer or PayPal, here are our official details:",
    bancoLabel: "Bank",
    bancoValor: "Banco BBVA",
    beneficiarioLabel: "Beneficiary",
    beneficiarioValor: "Impactemos México AC",
    pesosTitulo: "Mexican Peso (MXN)",
    dolaresTitulo: "US Dollars (USD)",
    numCuentaLabel: "Account No.",
    clabeLabel: "CLABE Account No.",
    paypalCardTitulo: "Online donation with PayPal",
    paypalCardDesc: "Contribute quickly and securely from anywhere using our official link:",
    paypalCardBtn: "Go to PayPal",
    footerLema: '"United for Change" • Tijuana, Baja California.',
    footerDerechos: "All rights reserved.",
    formTitulo: "💬 Thank you for joining!",
    formNotaObligatoria: "Indicates a required question",
    formCerrarAria: "Close form",
    exitoTitulo: "Thank you for joining this cause!",
    exitoParrafo: "Your support makes a huge difference. We will reach out soon to thank you and share more about what we are building through organized citizenship.",
    exitoLema: "💛 At Impactemos México we believe in what can be achieved when there is a willingness to help.",
    btnVolverSitio: "Back to site",
    errCamposObligatorios: "Please complete all fields marked with * before submitting.",
    errActividadOtra: "Please specify which activity you are registering for.",
    errApadrinadoVacio: "Please select the boy or girl you would like to sponsor.",
    errGeneroOtro: "Please specify your answer under 'Otros' for gender/sex.",
    errEnterasteOtro: "Please specify how you heard about this activity.",
    errContactoVacio: "Please select at least one option under 'How would you like to stay in touch with us?'.",
    errContactoOtro: "Please specify your answer under 'Otros' for contact preferences.",
    errConexion: "There was a connection issue while sending your registration. Please try again.",
    q1Label: "1. Which activity are you registering for?",
    q1Desc: "This information helps us organize each activity better and follow up personally with you.",
    q1PlaceholderSelect: "Select an activity...",
    q1OtraPlaceholder: "Write the name of the activity...",
    qApadrinadoLabel: "🎁 Which boy or girl from Albergue Las Memorias would you like to sponsor?",
    qApadrinadoDesc: "Confirm or select the child to register your sponsorship along with their age and sizes.",
    qApadrinadoPlaceholder: "Select a boy or girl...",
    q2Label: "2. First Last Name",
    q2Desc: "(So we can address you warmly and personally)",
    q2Placeholder: "Your first last name",
    q3Label: "3. Second Last Name",
    q3Desc: "(So we can address you warmly and personally)",
    q3Placeholder: "Your second last name",
    q4Label: "4. First Name(s)",
    q4Desc: "(So we can address you warmly and personally)",
    q4Placeholder: "Your first name(s)",
    q5Label: "5. Date of birth",
    q5Desc: "This information is used solely for statistical purposes and to better understand the profile of people joining our activities.",
    q6Label: "6. Gender or sex you identify with",
    q6Desc: "This information allows us to generate reports with an inclusion and diversity perspective, exclusively for statistical and impact purposes.",
    opcionalTag: "(Optional)",
    q6OtroPlaceholder: "Specify here...",
    q7Label: "7. State of the Republic",
    q7Desc: "Helps us identify where more people are joining the cause. Used only for statistical and community impact purposes.",
    q7PlaceholderSelect: "Select a state...",
    q8Label: "8. Municipality",
    q8Desc: "Helps us identify where more people are joining the cause. Used only for statistical and community impact purposes.",
    q8Placeholder: "E.g. Tijuana",
    q9Label: "9. Neighborhood / Colonia",
    q9Desc: "Helps us identify where more people are joining the cause. Used only for statistical and community impact purposes.",
    q9Placeholder: "Your colonia or neighborhood",
    q10Label: "10. Email address",
    q10Placeholder: "youremail@example.com",
    q11Label: "11. WhatsApp Number",
    q11Placeholder: "E.g. 6641234567",
    q12Label: "12. How did you hear about this activity?",
    q12PlaceholderSelect: "Select an option...",
    q12OtraPlaceholder: "Specify how you heard about it...",
    q13Label: "13. How would you like to stay in touch with us?",
    q13Desc: "(You can select more than one option)",
    q13OtroPlaceholder: "Specify another contact method...",
    q14Label: "14. Comments, ideas, or anything you would like to share with us:",
    q14Placeholder: "Write your comments or ideas here...",
    btnCancelar: "Cancel",
    btnEnviando: "Sending registration...",
    btnEnviarRegistro: "✅ Submit my registration",
    lightboxBadge: "Life Story • Landfill Outreach",
    lightboxContador: (actual, total) => `Photo ${actual} of ${total}`,
    lightboxApoyar: "💬 Support this cause",
    modalGeneralDesc: "Thank you for your interest in Impactemos México A.C. We will get in touch with you very soon.",
    modalGeneralBtn: "Got it"
  }
};

export default function App() {
  const [lang, setLang] = useState('es');
  const t = translations[lang];

  // Ruta activa dentro de la misma pestaña
  const [currentRoute, setCurrentRoute] = useState(() => normalizePath(window.location.pathname));

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [activeTab, setActiveTab] = useState('todos');

  // Nombres de niños/niñas ya registrados para apadrinar
  const [menoresApadrinados, setMenoresApadrinados] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_APADRINADOS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Estado para la galería interactiva en pantalla completa (Lightbox)
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Estados para el modal de formulario de registro / voluntariado
  const [registroModalOpen, setRegistroModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Cuentas regresivas automatizadas
  const [timeLeftRelleno, setTimeLeftRelleno] = useState(() => calcularTiempoRestante(TARGET_DATE_RELLENO));
  const [timeLeftMemorias, setTimeLeftMemorias] = useState(() => calcularTiempoRestante(TARGET_DATE_MEMORIAS));

  // Navegación SPA fluida en la misma pestaña
  const navigateTo = (targetPath, sectionHash = "") => {
    const normalized = normalizePath(targetPath);
    const fullUrl = sectionHash ? `${normalized}${sectionHash}` : normalized;

    if (window.location.pathname !== normalized || sectionHash) {
      window.history.pushState({}, "", fullUrl);
    }
    setCurrentRoute(normalized);
    setLightboxIndex(null);

    if (sectionHash) {
      setTimeout(() => {
        const el = document.querySelector(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
      setLightboxIndex(null);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_APADRINADOS, JSON.stringify(menoresApadrinados));
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [menoresApadrinados]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeftRelleno(calcularTiempoRestante(TARGET_DATE_RELLENO));
      setTimeLeftMemorias(calcularTiempoRestante(TARGET_DATE_MEMORIAS));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/png';
    link.rel = 'icon';
    link.href = logoCorazon;
    document.getElementsByTagName('head')[0].appendChild(link);
  }, []);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  const handleOpenModal = (title) => {
    setModalTitle(title);
    setModalOpen(true);
  };

  const openRegistroModal = (actividadDefault = "", comentarioDefault = "", apadrinadoDefault = "") => {
    setFormData({
      ...initialFormState,
      actividad: actividadDefault,
      apadrinado: apadrinadoDefault,
      comentarios: comentarioDefault
    });
    setFormError("");
    setSubmitSuccess(false);
    setRegistroModalOpen(true);
  };

  const closeRegistroModal = () => {
    setRegistroModalOpen(false);
    setFormError("");
    setSubmitSuccess(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactoToggle = (opcion) => {
    setFormData((prev) => {
      const existe = prev.contacto.includes(opcion);
      const nuevaLista = existe
        ? prev.contacto.filter((item) => item !== opcion)
        : [...prev.contacto, opcion];
      return { ...prev, contacto: nuevaLista };
    });
  };

  const esApadrinamientoSeleccionado =
    formData.actividad === "Ser madrina o padrino en el Albergue Las Memorias" ||
    formData.actividad === "Become a godmother or godfather at Albergue Las Memorias";

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    const esOtra = formData.actividad === "Otra" || formData.actividad === "Other";

    if (
      !formData.actividad.trim() ||
      !formData.primerApellido.trim() ||
      !formData.segundoApellido.trim() ||
      !formData.nombres.trim() ||
      !formData.fechaNacimiento ||
      !formData.estado.trim() ||
      !formData.municipio.trim() ||
      !formData.colonia.trim() ||
      !formData.correo.trim() ||
      !formData.whatsapp.trim() ||
      !formData.comoTeEnteraste.trim()
    ) {
      setFormError(t.errCamposObligatorios);
      return;
    }

    if (esOtra && !formData.actividadOtra.trim()) {
      setFormError(t.errActividadOtra);
      return;
    }

    if (esApadrinamientoSeleccionado && !formData.apadrinado.trim()) {
      setFormError(t.errApadrinadoVacio);
      return;
    }

    if (formData.genero === "Otros" && !formData.generoOtro.trim()) {
      setFormError(t.errGeneroOtro);
      return;
    }

    if (formData.comoTeEnteraste === "Otro" && !formData.comoTeEnterasteOtro.trim()) {
      setFormError(t.errEnterasteOtro);
      return;
    }

    if (formData.contacto.length === 0) {
      setFormError(t.errContactoVacio);
      return;
    }

    if (formData.contacto.includes("Otros") && !formData.contactoOtro.trim()) {
      setFormError(t.errContactoOtro);
      return;
    }

    let actividadFinal = esOtra
      ? `Otra: ${formData.actividadOtra.trim()}`
      : formData.actividad.trim();

    if (esApadrinamientoSeleccionado && formData.apadrinado.trim()) {
      actividadFinal = `${actividadFinal} — Apadrina a: ${formData.apadrinado.trim()}`;
    }

    const generoFinal =
      formData.genero === "Otros"
        ? `Otros: ${formData.generoOtro.trim()}`
        : formData.genero;

    const comoTeEnterasteFinal =
      formData.comoTeEnteraste === "Otro"
        ? `Otro: ${formData.comoTeEnterasteOtro.trim()}`
        : formData.comoTeEnteraste.trim();

    const contactoFinal = formData.contacto
      .map((item) =>
        item === "Otros" ? `Otros: ${formData.contactoOtro.trim()}` : item
      )
      .join(", ");

    const menorSeleccionadoObj = menoresAlbergue.find(
      (m) => m.nombre === formData.apadrinado.trim()
    );

    const detalleApadrinado = menorSeleccionadoObj
      ? `Apadrina a: ${menorSeleccionadoObj.nombre} (${menorSeleccionadoObj.tipo}, ${menorSeleccionadoObj.edadEs} · Ropa: ${menorSeleccionadoObj.ropaEs} · Calzado: ${menorSeleccionadoObj.calzadoEs})`
      : "";

    const comentariosFinales = [detalleApadrinado, formData.comentarios.trim()]
      .filter(Boolean)
      .join(" | ");

    const payload = {
      actividad: actividadFinal,
      apadrinado: esApadrinamientoSeleccionado ? formData.apadrinado.trim() : "",
      primerApellido: formData.primerApellido.trim(),
      segundoApellido: formData.segundoApellido.trim(),
      nombres: formData.nombres.trim(),
      fechaNacimiento: formData.fechaNacimiento,
      genero: generoFinal,
      estado: formData.estado.trim(),
      municipio: formData.municipio.trim(),
      colonia: formData.colonia.trim(),
      correo: formData.correo.trim(),
      whatsapp: formData.whatsapp.trim(),
      comoTeEnteraste: comoTeEnterasteFinal,
      contacto: contactoFinal,
      comentarios: comentariosFinales
    };

    setIsSubmitting(true);

    try {
      if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.startsWith("http")) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "text/plain;charset=utf-8"
          },
          body: JSON.stringify(payload)
        });
      }

      if (esApadrinamientoSeleccionado && formData.apadrinado.trim()) {
        const nombreApadrinado = formData.apadrinado.trim();
        setMenoresApadrinados((prev) =>
          prev.includes(nombreApadrinado) ? prev : [...prev, nombreApadrinado]
        );
      }

      setSubmitSuccess(true);
    } catch (error) {
      setFormError(t.errConexion);
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % galeriaHistorias.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + galeriaHistorias.length) % galeriaHistorias.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (registroModalOpen) {
          closeRegistroModal();
          return;
        }
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
          return;
        }
      }
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') {
        nextImage();
      } else if (e.key === 'ArrowLeft') {
        prevImage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, registroModalOpen]);

  const opcionesActividadActuales = lang === 'es' ? opcionesActividadEs : opcionesActividadEn;
  const esOpcionOtraSeleccionada = formData.actividad === "Otra" || formData.actividad === "Other";
  const menoresDisponiblesSelect = menoresAlbergue.filter(
    (m) => !menoresApadrinados.includes(m.nombre) || m.nombre === formData.apadrinado
  );
  const menorSeleccionadoForm = menoresAlbergue.find((m) => m.nombre === formData.apadrinado);

  const handleLinkClick = (e, path, hash = "") => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo(path, hash);
  };

  return (
    <div
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased selection:bg-blue-600 selection:text-white scroll-smooth"
    >
      {/* 1. Barra de navegación fija (siempre visible en todas las vistas) */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50 shadow-xs transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center gap-2">
          <a
            href={ROUTE_HOME}
            onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#inicio")}
            className="flex items-center space-x-3 cursor-pointer shrink-0"
          >
            <img 
              src={logoPrincipal} 
              alt="Impactemos México A.C." 
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </a>
          <nav className="hidden md:flex space-x-8 font-medium text-sm text-slate-600">
            <a
              href={`${ROUTE_HOME}#inicio`}
              onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#inicio")}
              className="hover:text-blue-600 transition-colors duration-200"
            >
              {t.navInicio}
            </a>
            <a
              href={`${ROUTE_HOME}#proxima-actividad`}
              onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#proxima-actividad")}
              className="hover:text-blue-600 transition-colors duration-200"
            >
              {t.navProxima}
            </a>
            <a
              href={`${ROUTE_HOME}#quienes-somos`}
              onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#quienes-somos")}
              className="hover:text-blue-600 transition-colors duration-200"
            >
              {t.navQuienes}
            </a>
            <a
              href={`${ROUTE_HOME}#ejes`}
              onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#ejes")}
              className="hover:text-blue-600 transition-colors duration-200"
            >
              {t.navEjes}
            </a>
            <a
              href={`${ROUTE_HOME}#contacto`}
              onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#contacto")}
              className="hover:text-blue-600 transition-colors duration-200"
            >
              {t.navContacto}
            </a>
          </nav>
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Botón interruptor ES / EN */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Switch language ES / EN"
              title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
              className="px-2.5 py-1.5 rounded-full text-[11px] font-black tracking-wide border border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center space-x-1 transition-all duration-200 cursor-pointer shrink-0"
            >
              <span className={lang === 'es' ? 'text-blue-600 underline' : 'text-slate-400'}>ES</span>
              <span className="text-slate-400">/</span>
              <span className={lang === 'en' ? 'text-blue-600 underline' : 'text-slate-400'}>EN</span>
            </button>

            <button
              type="button"
              onClick={() => openRegistroModal("")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-md shadow-blue-500/25 transition-all duration-300 active:scale-95 text-center cursor-pointer"
            >
              {t.btnUnete}
            </button>
            <a 
              href={`${ROUTE_HOME}#otras-formas-de-ayudar`}
              onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#otras-formas-de-ayudar")}
              className="bg-teal-600 hover:bg-teal-700 text-white px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-md shadow-teal-500/25 transition-all duration-300 active:scale-95 text-center"
            >
              {t.btnDona}
            </a>
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL CAMBIANTE SEGÚN LA RUTA */}
      <main className="flex-1">
        {/* ================= VISTA 1: PÁGINA PRINCIPAL (/) ================= */}
        {currentRoute === ROUTE_HOME && (
          <>
            {/* Sección Hero */}
            <section id="inicio" className="relative overflow-hidden bg-slate-900 text-white py-24 sm:py-32 px-6 text-center">
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
              <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/15 rounded-full blur-3xl"></div>

              <div className="relative max-w-4xl mx-auto">
                <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 leading-tight pt-2">
                  <span className="bg-gradient-to-r from-blue-400 via-teal-300 to-lime-300 bg-clip-text text-transparent">{t.heroTitulo}</span>
                </h1>
                <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
                  {t.heroSubtitulo}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <a 
                    href="#proxima-actividad" 
                    className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-8 py-4 rounded-2xl shadow-xl shadow-teal-500/20 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {t.heroBtnActividad}
                  </a>
                  <a 
                    href="#ejes" 
                    className="bg-white/5 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-2xl border border-white/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
                  >
                    {t.heroBtnEjes}
                  </a>
                </div>
              </div>
            </section>

            {/* CUADROS RESUMEN DE PRÓXIMAS ACTIVIDADES */}
            <section id="proxima-actividad" className="py-20 px-6 max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-teal-600 font-bold text-sm tracking-widest uppercase bg-teal-50 px-3.5 py-1 rounded-full">
                  {t.proximasActividadesBadge}
                </span>
                <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mt-3 mb-3 tracking-tight">
                  {t.proximasActividadesTitulo}
                </h2>
                <p className="text-slate-600 text-base sm:text-lg">
                  {t.proximasActividadesSub}
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 items-stretch">
                {/* Tarjeta Resumen 1: Relleno Sanitario */}
                <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-7 sm:p-9 shadow-2xl relative overflow-hidden border border-teal-400/25 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1">
                  <div className="absolute -top-24 -right-24 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

                  <div className="relative z-10 text-center">
                    <span className="inline-block bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-5">
                      📅 {t.jornadaBadge}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-6 leading-snug">
                      <a
                        href={ROUTE_RELLENO}
                        onClick={(e) => handleLinkClick(e, ROUTE_RELLENO)}
                        className="text-white hover:text-teal-300 transition-colors underline decoration-teal-400/50 underline-offset-4 cursor-pointer"
                      >
                        {t.jornadaTituloPrefijo}{" "}
                        <span
                          style={{
                            fontFamily: "'Great Vibes', cursive",
                            color: "#F2C14E"
                          }}
                          className="text-4xl sm:text-5xl font-normal px-1.5 inline-block align-middle"
                        >
                          {t.jornadaTituloCursiva}
                        </span>{" "}
                        {t.jornadaTituloSufijo}
                      </a>
                    </h3>
                  </div>

                  {/* Mini Cuenta Regresiva Relleno Sanitario */}
                  <div className="relative z-10 bg-white/5 backdrop-blur-md border border-teal-400/25 rounded-2xl p-5 text-center">
                    {timeLeftRelleno.finalizado ? (
                      <p className="text-base sm:text-lg font-black text-teal-300">
                        {t.jornadaFinalizado}
                      </p>
                    ) : (
                      <>
                        <p className="text-xs font-bold text-teal-300 uppercase tracking-widest mb-3">
                          {t.faltanLabel}
                        </p>
                        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                          <div className="bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-1 flex flex-col items-center">
                            <span className="text-xl sm:text-2xl font-black text-white tabular-nums">
                              {String(timeLeftRelleno.dias).padStart(2, '0')}
                            </span>
                            <span className="text-[10px] font-semibold text-teal-300 uppercase tracking-wider mt-0.5">
                              {t.diasLabel}
                            </span>
                          </div>
                          <div className="bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-1 flex flex-col items-center">
                            <span className="text-xl sm:text-2xl font-black text-white tabular-nums">
                              {String(timeLeftRelleno.horas).padStart(2, '0')}
                            </span>
                            <span className="text-[10px] font-semibold text-teal-300 uppercase tracking-wider mt-0.5">
                              {t.horasLabel}
                            </span>
                          </div>
                          <div className="bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-1 flex flex-col items-center">
                            <span className="text-xl sm:text-2xl font-black text-white tabular-nums">
                              {String(timeLeftRelleno.minutos).padStart(2, '0')}
                            </span>
                            <span className="text-[10px] font-semibold text-teal-300 uppercase tracking-wider mt-0.5">
                              {t.minutosLabel}
                            </span>
                          </div>
                          <div className="bg-slate-950/60 border border-white/10 rounded-xl py-2.5 px-1 flex flex-col items-center">
                            <span className="text-xl sm:text-2xl font-black text-teal-400 tabular-nums">
                              {String(timeLeftRelleno.segundos).padStart(2, '0')}
                            </span>
                            <span className="text-[10px] font-semibold text-teal-300 uppercase tracking-wider mt-0.5">
                              {t.segundosLabel}
                            </span>
                          </div>
                        </div>
                      </>
                    )}

                    <div className="mt-5">
                      <a
                        href={ROUTE_RELLENO}
                        onClick={(e) => handleLinkClick(e, ROUTE_RELLENO)}
                        className="inline-flex items-center justify-center bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md transition-colors cursor-pointer"
                      >
                        {t.verDetallesActividad}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Tarjeta Resumen 2: Albergue Las Memorias */}
                <div
                  style={{
                    background: "linear-gradient(135deg, #0B1131 0%, #141E52 50%, #1C276F 100%)"
                  }}
                  className="text-white rounded-3xl p-7 sm:p-9 shadow-2xl relative overflow-hidden border border-[#F2C14E]/35 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    style={{ backgroundColor: "rgba(242, 193, 78, 0.14)" }}
                    className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none"
                  ></div>

                  <div className="relative z-10 text-center">
                    <span
                      style={{
                        backgroundColor: "rgba(242, 193, 78, 0.14)",
                        borderColor: "rgba(242, 193, 78, 0.45)",
                        color: "#F2C14E"
                      }}
                      className="inline-block border text-xs font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-5"
                    >
                      📅 {t.memoriasFechaBadge}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-6 leading-snug">
                      <a
                        href={ROUTE_MEMORIAS}
                        onClick={(e) => handleLinkClick(e, ROUTE_MEMORIAS)}
                        className="text-white hover:text-[#F2C14E] transition-colors underline decoration-[#F2C14E]/50 underline-offset-4 cursor-pointer"
                      >
                        {t.memoriasTituloPrefijo}{" "}
                        <span
                          style={{
                            fontFamily: "'Great Vibes', cursive",
                            color: "#F2C14E"
                          }}
                          className="text-4xl sm:text-5xl font-normal px-1.5 inline-block align-middle"
                        >
                          {t.memoriasTituloCursiva}
                        </span>{" "}
                        {t.memoriasTituloSufijo}
                      </a>
                    </h3>
                  </div>

                  {/* Mini Cuenta Regresiva Albergue Las Memorias */}
                  <div
                    style={{ borderColor: "rgba(242, 193, 78, 0.35)" }}
                    className="relative z-10 bg-white/5 backdrop-blur-md border rounded-2xl p-5 text-center"
                  >
                    {timeLeftMemorias.finalizado ? (
                      <p style={{ color: "#F2C14E" }} className="text-base sm:text-lg font-black">
                        {t.memoriasFinalizado}
                      </p>
                    ) : (
                      <>
                        <p style={{ color: "#F2C14E" }} className="text-xs font-extrabold uppercase tracking-widest mb-3">
                          {t.faltanLabel}
                        </p>
                        <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                          <div className="bg-[#0B1131]/80 border border-white/10 rounded-xl py-2.5 px-1 flex flex-col items-center">
                            <span className="text-xl sm:text-2xl font-black text-white tabular-nums">
                              {String(timeLeftMemorias.dias).padStart(2, '0')}
                            </span>
                            <span style={{ color: "#A8F0EA" }} className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                              {t.diasLabel}
                            </span>
                          </div>
                          <div className="bg-[#0B1131]/80 border border-white/10 rounded-xl py-2.5 px-1 flex flex-col items-center">
                            <span className="text-xl sm:text-2xl font-black text-white tabular-nums">
                              {String(timeLeftMemorias.horas).padStart(2, '0')}
                            </span>
                            <span style={{ color: "#A8F0EA" }} className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                              {t.horasLabel}
                            </span>
                          </div>
                          <div className="bg-[#0B1131]/80 border border-white/10 rounded-xl py-2.5 px-1 flex flex-col items-center">
                            <span className="text-xl sm:text-2xl font-black text-white tabular-nums">
                              {String(timeLeftMemorias.minutos).padStart(2, '0')}
                            </span>
                            <span style={{ color: "#A8F0EA" }} className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                              {t.minutosLabel}
                            </span>
                          </div>
                          <div className="bg-[#0B1131]/80 border border-white/10 rounded-xl py-2.5 px-1 flex flex-col items-center">
                            <span style={{ color: "#F2C14E" }} className="text-xl sm:text-2xl font-black tabular-nums">
                              {String(timeLeftMemorias.segundos).padStart(2, '0')}
                            </span>
                            <span style={{ color: "#A8F0EA" }} className="text-[10px] font-bold uppercase tracking-wider mt-0.5">
                              {t.segundosLabel}
                            </span>
                          </div>
                        </div>
                      </>
                    )}

                    <div className="mt-5">
                      <a
                        href={ROUTE_MEMORIAS}
                        onClick={(e) => handleLinkClick(e, ROUTE_MEMORIAS)}
                        style={{ backgroundColor: "#F2C14E", color: "#0B1131" }}
                        className="inline-flex items-center justify-center hover:opacity-95 font-black text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-md transition-opacity cursor-pointer"
                      >
                        {t.verDetallesActividad}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección de 'Quiénes Somos' + Socios Fundadores */}
            <section id="quienes-somos" className="py-20 px-6 max-w-7xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-blue-600 font-bold text-sm tracking-widest uppercase bg-blue-50 px-3.5 py-1 rounded-full">{t.quienesBadge}</span>
                <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 mb-4 tracking-tight">{t.quienesTitulo}</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {t.quienesDesc}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-stretch mb-24">
                <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mb-6 shadow-xs">
                      🎯
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">{t.misionTitulo}</h3>
                    <p className="text-slate-600 leading-relaxed">
                      {t.misionDesc}
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-slate-100 text-xs font-semibold text-blue-600">
                    Impactemos México A.C. • {t.misionPie}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white p-8 sm:p-10 rounded-3xl shadow-xl flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-white/10 text-teal-400 flex items-center justify-center text-2xl mb-6 backdrop-blur-md shadow-xs">
                      🔭
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{t.visionTitulo}</h3>
                    <p className="text-slate-300 leading-relaxed font-light">
                      {t.visionDesc}
                    </p>
                  </div>
                  <div className="mt-8 pt-6 border-t border-white/10 text-xs text-teal-300 font-medium">
                    {t.visionPie}
                  </div>
                </div>
              </div>

              {/* Socios Fundadores */}
              <div className="mt-16">
                <div className="text-center mb-20">
                  <span className="text-teal-600 font-bold text-sm tracking-widest uppercase bg-teal-50 px-3.5 py-1 rounded-full">{t.liderazgoBadge}</span>
                  <h3 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 tracking-tight">{t.liderazgoTitulo}</h3>
                  <p className="text-slate-500 text-sm mt-2">{t.liderazgoSub}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 pt-10">
                  <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 pt-20 relative text-center flex flex-col justify-between hover:shadow-2xl transition-all duration-300">
                    <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-white shadow-2xl">
                      <img 
                        src={fotoYeshua} 
                        alt="Yeshua Guillermo Ortega Durán" 
                        className="w-full h-full rounded-full object-cover object-top border-4 border-blue-600/30 shadow-inner"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-900 mb-1">Yeshua Guillermo Ortega Durán</h4>
                      <p className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-4">{t.cargoPresidente}</p>
                      <p className="text-slate-600 text-sm leading-relaxed mb-8">
                        {t.bioPresidente}
                      </p>
                    </div>
                    <div>
                      <a 
                        href="https://linktr.ee/ortegayeshua" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block w-full bg-slate-900 hover:bg-blue-600 text-white text-sm font-semibold py-3.5 rounded-2xl shadow-md transition-all duration-300"
                      >
                        {t.btnPerfilOficial}
                      </a>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 pt-20 relative text-center flex flex-col justify-between hover:shadow-2xl transition-all duration-300">
                    <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-white shadow-2xl">
                      <img 
                        src={fotoKevin} 
                        alt="Kevin Alexander Flores Parra" 
                        className="w-full h-full rounded-full object-cover object-top border-4 border-teal-500/30 shadow-inner"
                        loading="lazy"
                      />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black text-slate-900 mb-1">Kevin Alexander Flores Parra</h4>
                      <p className="text-sm font-bold text-teal-600 uppercase tracking-wider mb-4">{t.cargoSecretario}</p>
                      <p className="text-slate-600 text-sm leading-relaxed mb-8">
                        {t.bioSecretario}
                      </p>
                    </div>
                    <div>
                      <a 
                        href="https://www.instagram.com/kevinparra.mx/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block w-full bg-slate-900 hover:bg-teal-600 text-white text-sm font-semibold py-3.5 rounded-2xl shadow-md transition-all duration-300"
                      >
                        {t.btnInstagramOficial}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Sección de 'Nuestros Cuatro Ejes Operativos' */}
            <section id="ejes" className="py-20 bg-slate-100/70 px-6 border-y border-slate-200/60">
              <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                  <span className="text-blue-600 font-bold text-sm tracking-widest uppercase bg-blue-50 px-3.5 py-1 rounded-full">{t.ejesBadge}</span>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-3 mb-4 tracking-tight">{t.ejesTitulo}</h2>
                  <p className="text-slate-600 text-lg">
                    {t.ejesSub}
                  </p>

                  <div className="flex flex-wrap justify-center gap-2 mt-8">
                    <button 
                      onClick={() => setActiveTab('todos')} 
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === 'todos' ? 'bg-slate-900 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
                    >
                      {t.tabTodos}
                    </button>
                    <button 
                      onClick={() => setActiveTab('eje1')} 
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === 'eje1' ? 'bg-teal-400 text-slate-900 shadow-md' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
                    >
                      1. Juntos Somos Más
                    </button>
                    <button 
                      onClick={() => setActiveTab('eje2')} 
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === 'eje2' ? 'bg-lime-500 text-slate-900 shadow-md' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
                    >
                      2. EcoImpacto México
                    </button>
                    <button 
                      onClick={() => setActiveTab('eje3')} 
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === 'eje3' ? 'bg-orange-500 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
                    >
                      3. Zoolidario México
                    </button>
                    <button 
                      onClick={() => setActiveTab('eje4')} 
                      className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${activeTab === 'eje4' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-600 hover:bg-slate-200'}`}
                    >
                      4. Red de Líderes
                    </button>
                  </div>
                </div>

                {activeTab === 'todos' && (
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="group bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border-t-8 border-teal-400 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                      <div>
                        <div className="h-28 w-full flex items-center justify-center mb-6 p-2 bg-slate-50 rounded-2xl group-hover:bg-teal-50/40 transition-colors duration-300">
                          <img src={logoEje1} alt="Juntos Somos Más" className="max-h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-teal-700 bg-teal-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje1Badge}</span>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">Juntos Somos Más</h3>
                        <p className="text-xs font-semibold text-teal-600 mb-4">{t.eje1Sub}</p>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                          {t.eje1Desc}
                        </p>
                      </div>
                      <button onClick={() => handleOpenModal('Juntos Somos Más')} className="w-full bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200">
                        {t.verActividades}
                      </button>
                    </div>

                    <div className="group bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border-t-8 border-lime-500 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                      <div>
                        <div className="h-28 w-full flex items-center justify-center mb-6 p-2 bg-slate-50 rounded-2xl group-hover:bg-lime-50/40 transition-colors duration-300">
                          <img src={logoEje2} alt="EcoImpacto México" className="max-h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-lime-700 bg-lime-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje2Badge}</span>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">EcoImpacto México</h3>
                        <p className="text-xs font-semibold text-lime-600 mb-4">{t.eje2Sub}</p>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                          {t.eje2Desc}
                        </p>
                      </div>
                      <button onClick={() => handleOpenModal('EcoImpacto México')} className="w-full bg-lime-50 hover:bg-lime-100 text-lime-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200">
                        {t.verActividades}
                      </button>
                    </div>

                    <div className="group bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border-t-8 border-orange-500 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                      <div>
                        <div className="h-28 w-full flex items-center justify-center mb-6 p-2 bg-slate-50 rounded-2xl group-hover:bg-orange-50/40 transition-colors duration-300">
                          <img src={logoEje3} alt="Zoolidario México" className="max-h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-orange-700 bg-orange-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje3Badge}</span>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">Zoolidario México</h3>
                        <p className="text-xs font-semibold text-orange-600 mb-4">{t.eje3Sub}</p>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                          {t.eje3Desc}
                        </p>
                      </div>
                      <button onClick={() => handleOpenModal('Zoolidario México')} className="w-full bg-orange-50 hover:bg-orange-100 text-orange-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200">
                        {t.verActividades}
                      </button>
                    </div>

                    <div className="group bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border-t-8 border-blue-600 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                      <div>
                        <div className="h-28 w-full flex items-center justify-center mb-6 p-2 bg-slate-50 rounded-2xl group-hover:bg-blue-50/40 transition-colors duration-300">
                          <img src={logoEje4} alt="Red de Líderes" className="max-h-20 w-auto object-contain group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-blue-700 bg-blue-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje4Badge}</span>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">Red de Líderes</h3>
                        <p className="text-xs font-semibold text-blue-600 mb-4">{t.eje4Sub}</p>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                          {t.eje4Desc}
                        </p>
                      </div>
                      <button onClick={() => handleOpenModal('Red de Líderes')} className="w-full bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200">
                        {t.verActividades}
                      </button>
                    </div>
                  </div>
                )}

                {activeTab === 'eje1' && (
                  <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-teal-400 flex flex-col justify-between">
                      <div>
                        <div className="h-28 w-full flex items-center justify-center mb-6 p-2 bg-slate-50 rounded-2xl">
                          <img src={logoEje1} alt="Juntos Somos Más" className="max-h-20 w-auto object-contain" loading="lazy" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-teal-700 bg-teal-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje1Badge}</span>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">Juntos Somos Más</h3>
                        <p className="text-xs font-semibold text-teal-600 mb-4">{t.eje1Sub}</p>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                          {t.eje1Desc}
                        </p>
                      </div>
                      <button onClick={() => handleOpenModal('Juntos Somos Más')} className="w-full bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200">
                        {t.verActividades}
                      </button>
                    </div>
                    <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-teal-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">Instagram</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje1.ig}</p>
                        </div>
                        <a href="https://www.instagram.com/juntossomosmasmexico" target="_blank" rel="noopener noreferrer" className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-teal-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">TikTok</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje1.tt}</p>
                        </div>
                        <a href="https://www.tiktok.com/@juntossomosmasmexico" target="_blank" rel="noopener noreferrer" className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-teal-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">Facebook</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje1.fb}</p>
                        </div>
                        <a href="https://www.facebook.com/JuntosSomosMasMexico" target="_blank" rel="noopener noreferrer" className="bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'eje2' && (
                  <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-lime-500 flex flex-col justify-between">
                      <div>
                        <div className="h-28 w-full flex items-center justify-center mb-6 p-2 bg-slate-50 rounded-2xl">
                          <img src={logoEje2} alt="EcoImpacto México" className="max-h-20 w-auto object-contain" loading="lazy" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-lime-700 bg-lime-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje2Badge}</span>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">EcoImpacto México</h3>
                        <p className="text-xs font-semibold text-lime-600 mb-4">{t.eje2Sub}</p>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                          {t.eje2Desc}
                        </p>
                      </div>
                      <button onClick={() => handleOpenModal('EcoImpacto México')} className="w-full bg-lime-50 hover:bg-lime-100 text-lime-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200">
                        {t.verActividades}
                      </button>
                    </div>
                    <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-lime-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">Instagram</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje2.ig}</p>
                        </div>
                        <a href="https://www.instagram.com/ecoimpacto.mx" target="_blank" rel="noopener noreferrer" className="bg-lime-600 hover:bg-lime-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-lime-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">TikTok</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje2.tt}</p>
                        </div>
                        <a href="https://www.tiktok.com/@ecoimpactomx" target="_blank" rel="noopener noreferrer" className="bg-lime-600 hover:bg-lime-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-lime-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">Facebook</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje2.fb}</p>
                        </div>
                        <a href="https://www.facebook.com/ecoimpacto.mx" target="_blank" rel="noopener noreferrer" className="bg-lime-600 hover:bg-lime-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'eje3' && (
                  <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-orange-500 flex flex-col justify-between">
                      <div>
                        <div className="h-28 w-full flex items-center justify-center mb-6 p-2 bg-slate-50 rounded-2xl">
                          <img src={logoEje3} alt="Zoolidario México" className="max-h-20 w-auto object-contain" loading="lazy" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-orange-700 bg-orange-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje3Badge}</span>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">Zoolidario México</h3>
                        <p className="text-xs font-semibold text-orange-600 mb-4">{t.eje3Sub}</p>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                          {t.eje3Desc}
                        </p>
                      </div>
                      <button onClick={() => handleOpenModal('Zoolidario México')} className="w-full bg-orange-50 hover:bg-orange-100 text-orange-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200">
                        {t.verActividades}
                      </button>
                    </div>
                    <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-orange-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">Instagram</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje3.ig}</p>
                        </div>
                        <a href="https://www.instagram.com/zoolidariomx" target="_blank" rel="noopener noreferrer" className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-orange-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">TikTok</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje3.tt}</p>
                        </div>
                        <a href="https://www.tiktok.com/@zoolidariomx" target="_blank" rel="noopener noreferrer" className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-orange-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">Facebook</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje3.fb}</p>
                        </div>
                        <a href="https://www.facebook.com/zoolidariomx" target="_blank" rel="noopener noreferrer" className="bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'eje4' && (
                  <div className="grid lg:grid-cols-3 gap-8 items-start">
                    <div className="bg-white rounded-3xl p-8 shadow-xl border-t-8 border-blue-600 flex flex-col justify-between">
                      <div>
                        <div className="h-28 w-full flex items-center justify-center mb-6 p-2 bg-slate-50 rounded-2xl">
                          <img src={logoEje4} alt="Red de Líderes" className="max-h-20 w-auto object-contain" loading="lazy" />
                        </div>
                        <span className="text-xs font-black uppercase tracking-widest text-blue-700 bg-blue-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje4Badge}</span>
                        <h3 className="text-2xl font-bold text-slate-900 mb-1">Red de Líderes</h3>
                        <p className="text-xs font-semibold text-blue-600 mb-4">{t.eje4Sub}</p>
                        <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                          {t.eje4Desc}
                        </p>
                      </div>
                      <button onClick={() => handleOpenModal('Red de Líderes')} className="w-full bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200">
                        {t.verActividades}
                      </button>
                    </div>
                    <div className="lg:col-span-2 grid sm:grid-cols-3 gap-4">
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-blue-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">Instagram</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje4.ig}</p>
                        </div>
                        <a href="https://www.instagram.com/redlideresmexico" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-blue-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">TikTok</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje4.tt}</p>
                        </div>
                        <a href="https://www.tiktok.com/@redlideresmexico" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-xl border border-blue-100 flex flex-col justify-between text-center">
                        <div>
                          <h4 className="font-black text-slate-900 mb-2">Facebook</h4>
                          <p className="text-xs text-slate-600 italic mb-4">{t.frasesEje4.fb}</p>
                        </div>
                        <a href="https://www.facebook.com/redlideresmexico" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors">{t.visitarPerfil}</a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* Sección de Contacto + Otras formas de ayudar */}
            <section id="contacto" className="py-20 px-6 max-w-6xl mx-auto">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-blue-600 font-bold text-sm tracking-widest uppercase bg-blue-50 px-3.5 py-1 rounded-full">{t.contactoBadge}</span>
                <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mt-3 mb-4 tracking-tight">{t.contactoTitulo}</h2>
                <p className="text-slate-600 text-lg leading-relaxed">
                  {t.contactoDesc}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-3xl mx-auto mb-6 shadow-xs">
                    📍
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{t.ubicacionTitulo}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {t.ubicacionTexto}
                  </p>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center text-3xl mx-auto mb-6 shadow-xs">
                    ✉️
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{t.correoTitulo}</h4>
                  <p className="text-slate-600 text-sm mt-1">
                    <a href="mailto:impactemosmx@gmail.com" className="text-blue-600 underline font-semibold hover:text-blue-700">impactemosmx@gmail.com</a>
                  </p>
                </div>

                {/* Tarjeta de Redes Sociales */}
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 text-center hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="w-16 h-16 rounded-2xl bg-pink-50 text-pink-600 flex items-center justify-center text-3xl mx-auto mb-4 shadow-xs">
                      🌐
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">{t.redesTitulo}</h4>
                    <p className="text-slate-500 text-xs mb-4">{t.redesSub}</p>
                  </div>
                  <div className="flex justify-center items-center gap-3">
                    <a 
                      href="https://www.instagram.com/impactemosmx" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 text-lg font-bold"
                    >
                      IG
                    </a>
                    <a 
                      href="https://www.facebook.com/impactemosmx" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 text-lg font-bold"
                    >
                      FB
                    </a>
                    <a 
                      href="https://www.tiktok.com/@impactemosmx" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="TikTok"
                      className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 text-sm font-black"
                    >
                      TT
                    </a>
                    <a 
                      href="https://www.youtube.com/@impactemosmx" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                      className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200 text-sm font-black"
                    >
                      YT
                    </a>
                  </div>
                </div>
              </div>

              {/* Apartado: Otras formas de ayudar */}
              <div id="otras-formas-de-ayudar" className="mt-16 bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 scroll-mt-24">
                <div className="text-center max-w-3xl mx-auto mb-10">
                  <span className="text-teal-600 font-bold text-xs sm:text-sm tracking-widest uppercase bg-teal-50 px-3.5 py-1 rounded-full">
                    {t.otrasFormasBadge}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-black text-slate-900 mt-3 mb-3 tracking-tight">
                    {t.otrasFormasTitulo}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {t.otrasFormasDesc}
                  </p>
                  <div className="mt-4 inline-flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-700 bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-200/70">
                    <span>{t.bancoLabel}: <strong className="text-slate-900">{t.bancoValor}</strong></span>
                    <span>{t.beneficiarioLabel}: <strong className="text-slate-900">{t.beneficiarioValor}</strong></span>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-black text-slate-900">{t.pesosTitulo}</h4>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-100 text-blue-700">MXN</span>
                      </div>
                      <div className="space-y-3 text-sm">
                        <div>
                          <p className="text-xs font-semibold text-slate-500">{t.numCuentaLabel}</p>
                          <p className="font-mono font-bold text-slate-900 text-base select-all">0128539812</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-500">{t.clabeLabel}</p>
                          <p className="font-mono font-bold text-slate-900 text-sm sm:text-base select-all break-all">012028001285398124</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-200 text-xs text-slate-500">
                      {t.bancoValor} • {t.beneficiarioValor}
                    </div>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-black text-slate-900">{t.dolaresTitulo}</h4>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">USD</span>
                      </div>
                      <div className="space-y-3 text-sm">
                        <div>
                          <p className="text-xs font-semibold text-slate-500">{t.numCuentaLabel}</p>
                          <p className="font-mono font-bold text-slate-900 text-base select-all">0128539936</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-500">{t.clabeLabel}</p>
                          <p className="font-mono font-bold text-slate-900 text-sm sm:text-base select-all break-all">012028001285399369</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 pt-3 border-t border-slate-200 text-xs text-slate-500">
                      {t.bancoValor} • {t.beneficiarioValor}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-2xl p-6 flex flex-col justify-between shadow-lg">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-black">{t.paypalCardTitulo}</h4>
                        <span className="text-xl">💳</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                        {t.paypalCardDesc}
                      </p>
                      <a
                        href={paypalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-teal-300 hover:underline break-all block"
                      >
                        {paypalUrl}
                      </a>
                    </div>
                    <div className="mt-6">
                      <a
                        href={paypalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center bg-[#0070ba] hover:bg-[#005ea6] text-white font-bold text-sm py-3 px-5 rounded-xl shadow-md transition-colors"
                      >
                        {t.paypalCardBtn}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ================= VISTA 2: SUBPÁGINA /rellenosanitario2026 ================= */}
        {currentRoute === ROUTE_RELLENO && (
          <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto">
            <div className="mb-6">
              <a
                href={ROUTE_HOME}
                onClick={(e) => handleLinkClick(e, ROUTE_HOME)}
                className="inline-flex items-center bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition-colors cursor-pointer"
              >
                {t.btnVolverInicio}
              </a>
            </div>

            <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
              
              <div className="relative z-10 max-w-4xl mx-auto text-center">
                <span className="inline-block bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-6">
                  {t.jornadaBadge}
                </span>
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-6 leading-tight text-white">
                  {t.jornadaTituloPrefijo}{" "}
                  <span
                    style={{
                      fontFamily: "'Great Vibes', cursive",
                      color: "#F2C14E"
                    }}
                    className="text-5xl sm:text-7xl font-normal px-2 inline-block align-middle"
                  >
                    {t.jornadaTituloCursiva}
                  </span>{" "}
                  {t.jornadaTituloSufijo}
                </h1>
                <p className="text-slate-300 text-base sm:text-lg mb-8 leading-relaxed font-light max-w-3xl mx-auto">
                  {t.jornadaDesc}
                </p>

                {/* CUENTA REGRESIVA AUTOMATIZADA */}
                <div className="bg-white/5 backdrop-blur-md border border-teal-400/25 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto mb-10 shadow-xl">
                  {timeLeftRelleno.finalizado ? (
                    <p className="text-xl sm:text-2xl font-black text-teal-300">
                      {t.jornadaFinalizado}
                    </p>
                  ) : (
                    <>
                      <p className="text-xs sm:text-sm font-bold text-teal-300 uppercase tracking-widest mb-4">
                        {t.faltanLabel}
                      </p>
                      <div className="grid grid-cols-4 gap-3 sm:gap-5 mb-5">
                        <div className="bg-slate-950/60 border border-white/10 rounded-2xl py-3 sm:py-4 px-2 flex flex-col items-center justify-center shadow-inner">
                          <span className="text-2xl sm:text-4xl font-black text-white tabular-nums">
                            {String(timeLeftRelleno.dias).padStart(2, '0')}
                          </span>
                          <span className="text-[10px] sm:text-xs font-semibold text-teal-300 uppercase tracking-wider mt-1">
                            {t.diasLabel}
                          </span>
                        </div>
                        <div className="bg-slate-950/60 border border-white/10 rounded-2xl py-3 sm:py-4 px-2 flex flex-col items-center justify-center shadow-inner">
                          <span className="text-2xl sm:text-4xl font-black text-white tabular-nums">
                            {String(timeLeftRelleno.horas).padStart(2, '0')}
                          </span>
                          <span className="text-[10px] sm:text-xs font-semibold text-teal-300 uppercase tracking-wider mt-1">
                            {t.horasLabel}
                          </span>
                        </div>
                        <div className="bg-slate-950/60 border border-white/10 rounded-2xl py-3 sm:py-4 px-2 flex flex-col items-center justify-center shadow-inner">
                          <span className="text-2xl sm:text-4xl font-black text-white tabular-nums">
                            {String(timeLeftRelleno.minutos).padStart(2, '0')}
                          </span>
                          <span className="text-[10px] sm:text-xs font-semibold text-teal-300 uppercase tracking-wider mt-1">
                            {t.minutosLabel}
                          </span>
                        </div>
                        <div className="bg-slate-950/60 border border-white/10 rounded-2xl py-3 sm:py-4 px-2 flex flex-col items-center justify-center shadow-inner">
                          <span className="text-2xl sm:text-4xl font-black text-teal-400 tabular-nums">
                            {String(timeLeftRelleno.segundos).padStart(2, '0')}
                          </span>
                          <span className="text-[10px] sm:text-xs font-semibold text-teal-300 uppercase tracking-wider mt-1">
                            {t.segundosLabel}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-slate-200">
                        {t.cuentaPiePrefix} <span className="text-teal-300 font-bold">{t.cuentaPieResaltado}</span> {t.cuentaPieSuffix}
                      </p>
                    </>
                  )}
                </div>

                {/* Galería de Imágenes Grandes */}
                <div className="mb-10 text-left">
                  <p className="text-xs font-semibold text-teal-300 uppercase tracking-widest text-center mb-4">{t.galeriaAyuda}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                    {galeriaHistorias.map((item, idx) => (
                      <div 
                        key={idx} 
                        onClick={() => setLightboxIndex(idx)}
                        className="group relative overflow-hidden rounded-2xl shadow-xl h-52 bg-slate-800 border-2 border-white/20 cursor-pointer transform transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-teal-400"
                      >
                        <img src={item.img} alt={item.titulo} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-4">
                          <span className="text-xs font-bold text-white group-hover:text-teal-300 transition-colors">{t.verHistoria}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Listado de lo que se está recaudando */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-left max-w-2xl mx-auto mb-10 border border-white/10">
                  <h3 className="text-xl font-bold text-teal-300 mb-6 text-center">{t.colectaTitulo}</h3>
                  <ul className="grid sm:grid-cols-2 gap-4 text-sm text-slate-200">
                    <li className="flex items-start space-x-3">
                      <span className="text-xl">🥫</span>
                      <span><strong>{t.donarAlimentosLabel}</strong> {t.donarAlimentosDesc}</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-xl">🧥</span>
                      <span><strong>{t.donarRopaLabel}</strong> {t.donarRopaDesc}</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-xl">🧸</span>
                      <span><strong>{t.donarJuguetesLabel}</strong> {t.donarJuguetesDesc}</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="text-xl">🐶</span>
                      <span><strong>{t.donarAnimalLabel}</strong> {t.donarAnimalDesc}</span>
                    </li>
                  </ul>
                </div>

                {/* Botones de Acción */}
                <div className="flex flex-wrap justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => openRegistroModal("Llevemos Esperanza al Relleno Sanitario de Tijuana (12 de Diciembre 2026)")}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-sm flex items-center space-x-2 cursor-pointer"
                  >
                    <span>{t.btnVoluntario}</span>
                  </button>
                  <a 
                    href={`${ROUTE_HOME}#otras-formas-de-ayudar`}
                    onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#otras-formas-de-ayudar")}
                    className="bg-[#0070ba] hover:bg-[#005ea6] text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-[#0070ba]/30 transition-all duration-300 text-sm flex items-center space-x-2"
                  >
                    <span>{t.btnPaypal}</span>
                  </a>
                  <a 
                    href={whatsappUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-sm flex items-center space-x-2"
                  >
                    <span>{t.btnKevin}</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ================= VISTA 3: SUBPÁGINA /alberguelasmemorias2026 ================= */}
        {currentRoute === ROUTE_MEMORIAS && (
          <section className="py-12 sm:py-16 px-6 max-w-7xl mx-auto">
            <div className="mb-6">
              <a
                href={ROUTE_HOME}
                onClick={(e) => handleLinkClick(e, ROUTE_HOME)}
                className="inline-flex items-center bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm px-5 py-2.5 rounded-full border border-slate-200 shadow-xs transition-colors cursor-pointer"
              >
                {t.btnVolverInicio}
              </a>
            </div>

            <div
              style={{
                background: "linear-gradient(135deg, #0B1131 0%, #141E52 50%, #1C276F 100%)"
              }}
              className="text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden border border-[#F2C14E]/30"
            >
              {/* Destellos decorativos dorados y aqua */}
              <div
                style={{ backgroundColor: "rgba(242, 193, 78, 0.14)" }}
                className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none"
              ></div>
              <div
                style={{ backgroundColor: "rgba(168, 240, 234, 0.10)" }}
                className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full blur-3xl pointer-events-none"
              ></div>

              <div className="relative z-10 max-w-5xl mx-auto">
                {/* Encabezado */}
                <div className="text-center max-w-4xl mx-auto mb-10">
                  <span
                    style={{
                      borderColor: "rgba(242, 193, 78, 0.5)",
                      backgroundColor: "rgba(242, 193, 78, 0.12)",
                      color: "#F2C14E"
                    }}
                    className="inline-block border text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full uppercase tracking-wider mb-5"
                  >
                    ✦ {t.memoriasTagSuperior} ✦
                  </span>

                  <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-3 text-white">
                    {t.memoriasTituloPrefijo}{" "}
                    <span
                      style={{
                        fontFamily: "'Great Vibes', cursive",
                        color: "#F2C14E"
                      }}
                      className="text-5xl sm:text-7xl font-normal px-2 inline-block align-middle"
                    >
                      {t.memoriasTituloCursiva}
                    </span>{" "}
                    {t.memoriasTituloSufijo}
                  </h1>

                  <p className="text-base sm:text-lg text-white/90 font-medium mb-6">
                    {t.memoriasSubtitulo}
                  </p>

                  {/* Cuadrito de fecha y hora */}
                  <div
                    style={{
                      backgroundColor: "rgba(242, 193, 78, 0.14)",
                      borderColor: "rgba(242, 193, 78, 0.45)",
                      color: "#F2C14E"
                    }}
                    className="inline-block border text-xs sm:text-sm font-extrabold px-5 py-2 rounded-full uppercase tracking-wider"
                  >
                    {t.memoriasFechaBadge}
                  </div>
                </div>

                {/* Cuenta regresiva automatizada */}
                <div
                  style={{ borderColor: "rgba(242, 193, 78, 0.35)" }}
                  className="bg-white/5 backdrop-blur-md border rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto mb-10 text-center shadow-xl"
                >
                  {timeLeftMemorias.finalizado ? (
                    <p style={{ color: "#F2C14E" }} className="text-xl sm:text-2xl font-black">
                      {t.memoriasFinalizado}
                    </p>
                  ) : (
                    <>
                      <p style={{ color: "#F2C14E" }} className="text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-4">
                        {t.faltanLabel}
                      </p>
                      <div className="grid grid-cols-4 gap-3 sm:gap-5 mb-5">
                        <div className="bg-[#0B1131]/80 border border-white/10 rounded-2xl py-3 sm:py-4 px-2 flex flex-col items-center justify-center shadow-inner">
                          <span className="text-2xl sm:text-4xl font-black text-white tabular-nums">
                            {String(timeLeftMemorias.dias).padStart(2, '0')}
                          </span>
                          <span style={{ color: "#A8F0EA" }} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">
                            {t.diasLabel}
                          </span>
                        </div>
                        <div className="bg-[#0B1131]/80 border border-white/10 rounded-2xl py-3 sm:py-4 px-2 flex flex-col items-center justify-center shadow-inner">
                          <span className="text-2xl sm:text-4xl font-black text-white tabular-nums">
                            {String(timeLeftMemorias.horas).padStart(2, '0')}
                          </span>
                          <span style={{ color: "#A8F0EA" }} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">
                            {t.horasLabel}
                          </span>
                        </div>
                        <div className="bg-[#0B1131]/80 border border-white/10 rounded-2xl py-3 sm:py-4 px-2 flex flex-col items-center justify-center shadow-inner">
                          <span className="text-2xl sm:text-4xl font-black text-white tabular-nums">
                            {String(timeLeftMemorias.minutos).padStart(2, '0')}
                          </span>
                          <span style={{ color: "#A8F0EA" }} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">
                            {t.minutosLabel}
                          </span>
                        </div>
                        <div className="bg-[#0B1131]/80 border border-white/10 rounded-2xl py-3 sm:py-4 px-2 flex flex-col items-center justify-center shadow-inner">
                          <span style={{ color: "#F2C14E" }} className="text-2xl sm:text-4xl font-black tabular-nums">
                            {String(timeLeftMemorias.segundos).padStart(2, '0')}
                          </span>
                          <span style={{ color: "#A8F0EA" }} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">
                            {t.segundosLabel}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-white/90">
                        {t.memoriasCuentaPiePrefix}{" "}
                        <span style={{ color: "#F2C14E" }} className="font-bold">
                          {t.memoriasCuentaPieResaltado}
                        </span>{" "}
                        {t.memoriasCuentaPieSuffix}
                      </p>
                    </>
                  )}
                </div>

                {/* Botones de acción */}
                <div className="mb-10 flex flex-wrap justify-center gap-4">
                  <a
                    href={`${ROUTE_HOME}#otras-formas-de-ayudar`}
                    onClick={(e) => handleLinkClick(e, ROUTE_HOME, "#otras-formas-de-ayudar")}
                    style={{ backgroundColor: "#F2C14E", color: "#0B1131" }}
                    className="hover:opacity-95 font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-sm flex items-center space-x-2"
                  >
                    <span>{t.btnDonarSeccion}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => openRegistroModal("Voluntariado general / Próximas actividades", "Interesado(a) en sumarme como voluntario(a) a ¡Llevemos Alegría al Albergue Las Memorias! (20 de diciembre de 2026).")}
                    style={{ backgroundColor: "#A8F0EA", color: "#0B1131" }}
                    className="hover:opacity-95 font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-sm flex items-center space-x-2 cursor-pointer"
                  >
                    <span>{t.btnSumarseVoluntario}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openRegistroModal(
                        lang === 'es'
                          ? "Ser madrina o padrino en el Albergue Las Memorias"
                          : "Become a godmother or godfather at Albergue Las Memorias",
                        "",
                        ""
                      )
                    }
                    style={{ backgroundColor: "#FF9E94", color: "#0B1131" }}
                    className="hover:opacity-95 font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-sm flex items-center space-x-2 cursor-pointer"
                  >
                    <span>{t.btnQuieroApadrinar}</span>
                  </button>
                </div>

                {/* Apadrinamiento — Madrinas y Padrinos */}
                <div
                  style={{ borderColor: "rgba(242, 193, 78, 0.35)" }}
                  className="bg-[#0B1131]/65 backdrop-blur-md border rounded-2xl p-6 sm:p-8 mb-10 text-center"
                >
                  <h3 style={{ color: "#F2C14E" }} className="text-2xl sm:text-3xl font-black mb-3">
                    {t.apadrinamientoTitulo}
                  </h3>
                  <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
                    {t.apadrinamientoDesc}
                  </p>
                </div>

                {/* Relación de niños y niñas */}
                <div>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl sm:text-3xl font-black text-white">
                      {t.relacionTitulo}
                    </h3>
                    <p style={{ color: "#A8F0EA" }} className="text-xs sm:text-sm font-semibold mt-1">
                      {t.relacionSub}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {menoresAlbergue.map((menor, index) => {
                      const esNina = menor.tipo === "NIÑA";
                      const chipBg = esNina ? "#FF9E94" : "#A8F0EA";
                      const chipTexto = esNina ? t.chipNina : t.chipNino;
                      const edadTexto = lang === 'es' ? menor.edadEs : menor.edadEn;
                      const ropaTexto = lang === 'es' ? menor.ropaEs : menor.ropaEn;
                      const calzadoTexto = lang === 'es' ? menor.calzadoEs : menor.calzadoEn;
                      const yaApadrinado = menoresApadrinados.includes(menor.nombre);

                      return (
                        <div
                          key={index}
                          className="bg-white/5 hover:bg-white/10 border border-white/15 rounded-2xl p-4 flex flex-col justify-between transition-all duration-200"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2.5">
                              <h4 className="font-extrabold text-white text-base leading-snug">
                                {menor.nombre}
                              </h4>
                              <span
                                style={{ backgroundColor: chipBg, color: "#0B1131" }}
                                className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full shrink-0"
                              >
                                {chipTexto}
                              </span>
                            </div>

                            <div className="space-y-1 text-xs text-white/85">
                              <p>
                                <span style={{ color: "#F2C14E" }} className="font-bold">{t.labelEdad}:</span>{" "}
                                {edadTexto}
                              </p>
                              <p>
                                <span style={{ color: "#F2C14E" }} className="font-bold">{t.labelRopa}:</span>{" "}
                                {ropaTexto}
                              </p>
                              <p>
                                <span style={{ color: "#F2C14E" }} className="font-bold">{t.labelCalzado}:</span>{" "}
                                {calzadoTexto}
                              </p>
                            </div>
                          </div>

                          {!yaApadrinado && (
                            <div className="mt-4 pt-3 border-t border-white/10 flex justify-end">
                              <button
                                type="button"
                                onClick={() =>
                                  openRegistroModal(
                                    lang === 'es'
                                      ? "Ser madrina o padrino en el Albergue Las Memorias"
                                      : "Become a godmother or godfather at Albergue Las Memorias",
                                    "",
                                    menor.nombre
                                  )
                                }
                                style={{
                                  borderColor: chipBg,
                                  color: chipBg
                                }}
                                className="text-xs font-extrabold border hover:bg-white/10 px-3.5 py-1.5 rounded-xl transition-colors cursor-pointer"
                              >
                                🎁 {t.apadrinarEsteMenor}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer (siempre igual en todas las vistas) */}
      <footer className="bg-slate-900 text-white py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
          <div>
            <span className="text-xl font-black tracking-tight block">IMPACTEMOS MÉXICO A.C.</span>
            <p className="text-slate-400 text-sm mt-1">{t.footerLema}</p>
          </div>
          <div className="text-slate-400 text-xs">
            &copy; 2027 Impactemos México A.C. {t.footerDerechos}
          </div>
        </div>
      </footer>

      {/* MODAL FORMULARIO DE REGISTRO / VOLUNTARIADO */}
      {registroModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden my-auto">
            <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white px-6 sm:px-8 py-5 flex items-start justify-between gap-4 border-b border-white/10">
              <div>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                  {t.formTitulo}
                </h3>
                <p className="text-xs sm:text-sm text-teal-300 mt-1 font-medium">
                  <span className="text-rose-400 font-bold">*</span> {t.formNotaObligatoria}
                </p>
              </div>
              <button
                type="button"
                onClick={closeRegistroModal}
                aria-label={t.formCerrarAria}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg font-bold transition-colors shrink-0 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-800">
              {submitSuccess ? (
                <div className="py-10 px-4 text-center space-y-5">
                  <div className="w-20 h-20 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center text-4xl mx-auto shadow-inner">
                    🎉
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {t.exitoTitulo}
                  </h4>
                  <p className="text-slate-600 text-base leading-relaxed max-w-lg mx-auto">
                    {t.exitoParrafo}
                  </p>
                  <p className="text-base font-bold text-blue-700 bg-blue-50 border border-blue-100 rounded-2xl p-4 max-w-lg mx-auto">
                    {t.exitoLema}
                  </p>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={closeRegistroModal}
                      className="bg-slate-900 hover:bg-blue-600 text-white font-bold px-8 py-3.5 rounded-2xl shadow-lg transition-colors cursor-pointer"
                    >
                      {t.btnVolverSitio}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  {formError && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium px-4 py-3 rounded-2xl">
                      ⚠️ {formError}
                    </div>
                  )}

                  {/* 1. ¿A qué actividad te estás registrando? */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q1Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q1Desc}
                    </p>
                    <select
                      name="actividad"
                      required
                      value={formData.actividad}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    >
                      <option value="">{t.q1PlaceholderSelect}</option>
                      {opcionesActividadActuales.map((opcion) => (
                        <option key={opcion} value={opcion}>
                          {opcion}
                        </option>
                      ))}
                    </select>
                    {esOpcionOtraSeleccionada && (
                      <input
                        type="text"
                        name="actividadOtra"
                        value={formData.actividadOtra}
                        onChange={handleInputChange}
                        placeholder={t.q1OtraPlaceholder}
                        className="mt-2.5 w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                      />
                    )}

                    {/* Selector dinámico del menor a apadrinar */}
                    {esApadrinamientoSeleccionado && (
                      <div className="mt-4 pt-4 border-t border-slate-200">
                        <label className="block text-sm font-bold text-blue-900">
                          {t.qApadrinadoLabel} <span className="text-rose-600">*</span>
                        </label>
                        <p className="text-xs text-slate-500 mt-1 mb-2.5">
                          {t.qApadrinadoDesc}
                        </p>
                        <select
                          name="apadrinado"
                          required
                          value={formData.apadrinado}
                          onChange={handleInputChange}
                          className="w-full bg-blue-50/70 border border-blue-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-900 outline-none transition-all"
                        >
                          <option value="">{t.qApadrinadoPlaceholder}</option>
                          {menoresDisponiblesSelect.map((menor) => (
                            <option key={menor.nombre} value={menor.nombre}>
                              {menor.nombre} ({menor.tipo === "NIÑA" ? t.chipNina : t.chipNino} • {lang === 'es' ? menor.edadEs : menor.edadEn})
                            </option>
                          ))}
                        </select>

                        {menorSeleccionadoForm && (
                          <div className="mt-2.5 bg-white border border-blue-200 rounded-xl px-4 py-2.5 text-xs text-slate-700 flex flex-wrap gap-x-4 gap-y-1">
                            <span>
                              <strong className="text-blue-700">{t.labelEdad}:</strong>{" "}
                              {lang === 'es' ? menorSeleccionadoForm.edadEs : menorSeleccionadoForm.edadEn}
                            </span>
                            <span>
                              <strong className="text-blue-700">{t.labelRopa}:</strong>{" "}
                              {lang === 'es' ? menorSeleccionadoForm.ropaEs : menorSeleccionadoForm.ropaEn}
                            </span>
                            <span>
                              <strong className="text-blue-700">{t.labelCalzado}:</strong>{" "}
                              {lang === 'es' ? menorSeleccionadoForm.calzadoEs : menorSeleccionadoForm.calzadoEn}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 2. Primer Apellido */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q2Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q2Desc}
                    </p>
                    <input
                      type="text"
                      name="primerApellido"
                      required
                      value={formData.primerApellido}
                      onChange={handleInputChange}
                      placeholder={t.q2Placeholder}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 3. Segundo Apellido */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q3Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q3Desc}
                    </p>
                    <input
                      type="text"
                      name="segundoApellido"
                      required
                      value={formData.segundoApellido}
                      onChange={handleInputChange}
                      placeholder={t.q3Placeholder}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 4. Nombre(s) */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q4Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q4Desc}
                    </p>
                    <input
                      type="text"
                      name="nombres"
                      required
                      value={formData.nombres}
                      onChange={handleInputChange}
                      placeholder={t.q4Placeholder}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 5. Fecha de nacimiento */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q5Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q5Desc}
                    </p>
                    <input
                      type="date"
                      name="fechaNacimiento"
                      required
                      value={formData.fechaNacimiento}
                      onChange={handleInputChange}
                      className="w-full sm:w-auto bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 6. Género o sexo */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q6Label} <span className="text-xs font-normal text-slate-500">{t.opcionalTag}</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q6Desc}
                    </p>
                    <div className="space-y-2.5">
                      {opcionesGenero.map((opcion) => (
                        <label key={opcion} className="flex items-center space-x-3 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name="genero"
                            value={opcion}
                            checked={formData.genero === opcion}
                            onChange={handleInputChange}
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                          />
                          <span>{opcion}</span>
                        </label>
                      ))}
                      {formData.genero === "Otros" && (
                        <input
                          type="text"
                          name="generoOtro"
                          value={formData.generoOtro}
                          onChange={handleInputChange}
                          placeholder={t.q6OtroPlaceholder}
                          className="mt-2 w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2 text-sm outline-none transition-all"
                        />
                      )}
                    </div>
                  </div>

                  {/* 7. Estado de la República */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q7Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q7Desc}
                    </p>
                    <select
                      name="estado"
                      required
                      value={formData.estado}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    >
                      <option value="">{t.q7PlaceholderSelect}</option>
                      {estadosRepublica.map((estado) => (
                        <option key={estado} value={estado}>
                          {estado}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 8. Municipio */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q8Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q8Desc}
                    </p>
                    <input
                      type="text"
                      name="municipio"
                      required
                      value={formData.municipio}
                      onChange={handleInputChange}
                      placeholder={t.q8Placeholder}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 9. Colonia */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q9Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q9Desc}
                    </p>
                    <input
                      type="text"
                      name="colonia"
                      required
                      value={formData.colonia}
                      onChange={handleInputChange}
                      placeholder={t.q9Placeholder}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 10. Correo electrónico */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900 mb-3">
                      {t.q10Label} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      name="correo"
                      required
                      value={formData.correo}
                      onChange={handleInputChange}
                      placeholder={t.q10Placeholder}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 11. Número de WhatsApp */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900 mb-3">
                      {t.q11Label} <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      value={formData.whatsapp}
                      onChange={handleInputChange}
                      placeholder={t.q11Placeholder}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* 12. ¿Cómo te enteraste de esta actividad? */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900 mb-3">
                      {t.q12Label} <span className="text-rose-600">*</span>
                    </label>
                    <select
                      name="comoTeEnteraste"
                      required
                      value={formData.comoTeEnteraste}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    >
                      <option value="">{t.q12PlaceholderSelect}</option>
                      {opcionesComoTeEnteraste.map((opcion) => (
                        <option key={opcion} value={opcion}>
                          {opcion}
                        </option>
                      ))}
                    </select>
                    {formData.comoTeEnteraste === "Otro" && (
                      <input
                        type="text"
                        name="comoTeEnterasteOtro"
                        value={formData.comoTeEnterasteOtro}
                        onChange={handleInputChange}
                        placeholder={t.q12OtraPlaceholder}
                        className="mt-2.5 w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                      />
                    )}
                  </div>

                  {/* 13. ¿Cómo te gustaría mantenerte en contacto con nosotros? */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900">
                      {t.q13Label} <span className="text-rose-600">*</span>
                    </label>
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      {t.q13Desc}
                    </p>
                    <div className="space-y-2.5">
                      {opcionesContacto.map((opcion) => (
                        <label key={opcion} className="flex items-center space-x-3 text-sm text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.contacto.includes(opcion)}
                            onChange={() => handleContactoToggle(opcion)}
                            className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                          />
                          <span>{opcion}</span>
                        </label>
                      ))}
                      {formData.contacto.includes("Otros") && (
                        <input
                          type="text"
                          name="contactoOtro"
                          value={formData.contactoOtro}
                          onChange={handleInputChange}
                          placeholder={t.q13OtroPlaceholder}
                          className="mt-2 w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2 text-sm outline-none transition-all"
                        />
                      )}
                    </div>
                  </div>

                  {/* 14. Comentarios */}
                  <div className="bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
                    <label className="block text-sm sm:text-base font-bold text-slate-900 mb-3">
                      {t.q14Label} <span className="text-xs font-normal text-slate-500">{t.opcionalTag}</span>
                    </label>
                    <textarea
                      name="comentarios"
                      rows={3}
                      value={formData.comentarios}
                      onChange={handleInputChange}
                      placeholder={t.q14Placeholder}
                      className="w-full bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* Botones */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={closeRegistroModal}
                      className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {t.btnCancelar}
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold px-8 py-3.5 rounded-2xl shadow-lg shadow-blue-600/25 transition-all text-sm cursor-pointer"
                    >
                      {isSubmitting ? t.btnEnviando : t.btnEnviarRegistro}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL LIGHTBOX DE GALERÍA */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in">
          <button 
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full text-xl z-50 transition-colors"
          >
            ✕
          </button>

          <button 
            onClick={prevImage}
            className="absolute left-4 sm:left-8 text-white bg-white/10 hover:bg-white/20 p-4 rounded-full text-2xl z-50 transition-colors"
          >
            ❮
          </button>

          <button 
            onClick={nextImage}
            className="absolute right-4 sm:right-8 text-white bg-white/10 hover:bg-white/20 p-4 rounded-full text-2xl z-50 transition-colors"
          >
            ❯
          </button>

          <div className="bg-slate-900 border border-white/10 rounded-3xl max-w-6xl w-full max-h-[92vh] overflow-hidden grid md:grid-cols-2 shadow-2xl text-white">
            <div className="h-80 md:h-[650px] bg-black flex items-center justify-center p-4">
              <img 
                src={galeriaHistorias[lightboxIndex].img} 
                alt={galeriaHistorias[lightboxIndex].titulo} 
                className="w-full h-full object-cover rounded-2xl shadow-inner"
              />
            </div>
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <span className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-3">{t.lightboxBadge}</span>
              <h3 className="text-3xl sm:text-4xl font-black mb-6">{galeriaHistorias[lightboxIndex].titulo}</h3>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed font-light mb-8">
                "{lang === 'es' ? galeriaHistorias[lightboxIndex].historiaEs : galeriaHistorias[lightboxIndex].historiaEn}"
              </p>
              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-400">{t.lightboxContador(lightboxIndex + 1, galeriaHistorias.length)}</span>
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold text-sm px-5 py-3 rounded-xl transition-colors shadow-lg"
                >
                  {t.lightboxApoyar}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal General */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
              ✨
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{modalTitle}</h3>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              {t.modalGeneralDesc}
            </p>
            <button 
              onClick={() => setModalOpen(false)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-200"
            >
              {t.modalGeneralBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}