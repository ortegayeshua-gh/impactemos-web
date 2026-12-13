import React, { useState, useEffect } from 'react';
import logoPrincipal from './assets/logo-impactemos.png';
import logoEje1 from './assets/logo-eje1.png';
import logoEje2 from './assets/logo-eje2.png';
import logoEje3 from './assets/logo-eje3.png';
import logoEje4 from './assets/logo-eje4.png';
import logoCorazon from './assets/corazon.png';
import fotoYeshua from './assets/yeshua.png';
import fotoKevin from './assets/kevin.png';

// Enlace oficial de PayPal
const paypalUrl = "https://www.paypal.com/paypalme/impactemosmx";

// URL de tu Google Apps Script conectada a la hoja Impactemos México | A.C. (pestaña Board)
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyrUJRtqUii7Hr1301pvBC_AjeMvoZILGd6khAAMOtUxIhMYp5pn_Tm5F-PTt77gXs3Eg/exec";

// Clave de almacenamiento local para conservar menores ya apadrinados
const STORAGE_KEY_APADRINADOS = "impactemosmx_menores_apadrinados_v1";

// Fecha objetivo (Hora de Tijuana PST -08:00)
const TARGET_DATE_MEMORIAS = new Date('2026-12-20T12:00:00-08:00').getTime();

// Enlaces oficiales de redes sociales y WhatsApp de los socios fundadores
const redesFundadores = {
  yeshua: [
    {
      red: "Facebook",
      url: "https://www.facebook.com/OrtegaYeshua",
      estilo: "bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border-blue-200 hover:border-blue-600"
    },
    {
      red: "Instagram",
      url: "https://www.instagram.com/ortegayeshua",
      estilo: "bg-pink-50 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 text-pink-700 hover:text-white border-pink-200 hover:border-transparent"
    },
    {
      red: "TikTok",
      url: "https://www.tiktok.com/@ortegayeshua",
      estilo: "bg-slate-100 hover:bg-slate-900 text-slate-800 hover:text-white border-slate-200 hover:border-slate-900"
    },
    {
      red: "WhatsApp",
      url: "https://api.whatsapp.com/send?phone=526644444456",
      estilo: "bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border-emerald-200 hover:border-emerald-600"
    }
  ],
  kevin: [
    {
      red: "Facebook",
      url: "https://www.facebook.com/Kevinfloresparra.mx",
      estilo: "bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border-blue-200 hover:border-blue-600"
    },
    {
      red: "Instagram",
      url: "https://www.instagram.com/kevinparra.mx/",
      estilo: "bg-pink-50 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600 text-pink-700 hover:text-white border-pink-200 hover:border-transparent"
    },
    {
      red: "TikTok",
      url: "https://www.tiktok.com/@kevin_parra_",
      estilo: "bg-slate-100 hover:bg-slate-900 text-slate-800 hover:text-white border-slate-200 hover:border-slate-900"
    },
    {
      red: "WhatsApp",
      url: "https://api.whatsapp.com/send?phone=526644910531",
      estilo: "bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border-emerald-200 hover:border-emerald-600"
    }
  ]
};

function RedSocialIcono({ red, className = "w-4 h-4" }) {
  switch (red) {
    case "Facebook":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current shrink-0`} aria-hidden="true">
          <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H8v3.2h2.7V22h2.8z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current shrink-0`} aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current shrink-0`} aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      );
    case "YouTube":
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current shrink-0`} aria-hidden="true">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      );
    case "WhatsApp":
    default:
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current shrink-0`} aria-hidden="true">
          <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.46-8.44zm-8.45 18.34h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.51-5.25c0-5.44 4.43-9.87 9.88-9.87 2.64 0 5.12 1.03 6.98 2.9a9.82 9.82 0 0 1 2.89 6.98c0 5.45-4.43 9.87-9.86 9.87zm5.41-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
        </svg>
      );
  }
}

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

const opcionesActividadEs = [
  "Ser madrina o padrino en el Albergue Las Memorias",
  "Voluntariado general / Próximas actividades",
  "Juntos Somos Más",
  "EcoImpacto México",
  "Zoolidario México",
  "Red de Líderes",
  "Otra"
];

const opcionesActividadEn = [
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
    heroTitulo: "Unidos por el cambio",
    heroSubtitulo: "Asociación civil enfocada en el desarrollo comunitario, asistencia social, protección ambiental, bienestar animal y participación cívica.",
    heroBtnActividad: "🌟 Ver Próximas Actividades",
    heroBtnEjes: "Conoce nuestros 4 ejes",

    // Encabezado de Próximas Actividades en pantalla principal
    proximasBadge: "Agenda Solidaria",
    proximasTitulo: "Próximas Actividades",
    proximasSub: "Presiona sobre el nombre de la actividad para abrir su ventana con todos los detalles y registro.",
    abrirVentanaLabel: "Abrir detalles de la actividad",

    faltanLabel: "⏳ Faltan:",
    diasLabel: "Días",
    horasLabel: "Horas",
    minutosLabel: "Minutos",
    segundosLabel: "Segundos",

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
    cargoSecretario: "Secretario y Tesorero",
    bioSecretario: "Co-fundador comprometido con la asistencia social, la estructuración administrativa y operativa de iniciativas comunitarias.",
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
    heroTitulo: "United for Change",
    heroSubtitulo: "Civil association focused on community development, social assistance, environmental protection, animal welfare, and civic participation.",
    heroBtnActividad: "🌟 View Upcoming Activities",
    heroBtnEjes: "Explore our 4 pillars",

    // Encabezado de Próximas Actividades en pantalla principal
    proximasBadge: "Outreach Schedule",
    proximasTitulo: "Upcoming Activities",
    proximasSub: "Click on the activity name to open its window with full details and registration.",
    abrirVentanaLabel: "Open activity details window",

    faltanLabel: "⏳ Time remaining:",
    diasLabel: "Days",
    horasLabel: "Hours",
    minutosLabel: "Minutes",
    segundosLabel: "Seconds",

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
    cargoSecretario: "Secretary and Treasurer",
    bioSecretario: "Co-founder committed to social assistance, as well as administrative and operational structuring of community initiatives.",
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
    modalGeneralDesc: "Thank you for your interest in Impactemos México A.C. We will get in touch with you very soon.",
    modalGeneralBtn: "Got it"
  }
};

export default function App() {
  const [lang, setLang] = useState('es');
  const t = translations[lang];

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [activeTab, setActiveTab] = useState('todos');

  // Ventana modal de actividad seleccionada ('memorias' | null)
  const [actividadModal, setActividadModal] = useState(null);

  // Nombres de niños/niñas ya registrados para apadrinar (oculta su botón automáticamente)
  const [menoresApadrinados, setMenoresApadrinados] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_APADRINADOS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Estados para el modal de formulario de registro / voluntariado
  const [registroModalOpen, setRegistroModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Cuenta regresiva automatizada
  const [timeLeftMemorias, setTimeLeftMemorias] = useState(() => calcularTiempoRestante(TARGET_DATE_MEMORIAS));

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_APADRINADOS, JSON.stringify(menoresApadrinados));
    } catch {
      // Ignorar errores de almacenamiento si el navegador restringe localStorage
    }
  }, [menoresApadrinados]);

  useEffect(() => {
    const timer = setInterval(() => {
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

  // Abrir formulario de registro (con actividad, comentario y menor apadrinado opcionales)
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

  // Funcionalidad de teclado (tecla ESC)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (registroModalOpen) {
          closeRegistroModal();
          return;
        }
        if (actividadModal !== null) {
          setActividadModal(null);
          return;
        }
        if (modalOpen) {
          setModalOpen(false);
          return;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [registroModalOpen, actividadModal, modalOpen]);

  const opcionesActividadActuales = lang === 'es' ? opcionesActividadEs : opcionesActividadEn;
  const esOpcionOtraSeleccionada = formData.actividad === "Otra" || formData.actividad === "Other";
  const menoresDisponiblesSelect = menoresAlbergue.filter(
    (m) => !menoresApadrinados.includes(m.nombre) || m.nombre === formData.apadrinado
  );
  const menorSeleccionadoForm = menoresAlbergue.find((m) => m.nombre === formData.apadrinado);

  return (
    <div
      style={{ fontFamily: "'Montserrat', sans-serif" }}
      className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-blue-600 selection:text-white scroll-smooth"
    >
      {/* 1. Barra de navegación fija */}
      <header className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 sticky top-0 z-50 shadow-xs transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center gap-2">
          <a href="#inicio" className="flex items-center space-x-3 cursor-pointer shrink-0">
            <img 
              src={logoPrincipal} 
              alt="Impactemos México A.C." 
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </a>
          <nav className="hidden md:flex space-x-8 font-medium text-sm text-slate-600">
            <a href="#inicio" className="hover:text-blue-600 transition-colors duration-200">{t.navInicio}</a>
            <a href="#proxima-actividad" className="hover:text-blue-600 transition-colors duration-200">{t.navProxima}</a>
            <a href="#quienes-somos" className="hover:text-blue-600 transition-colors duration-200">{t.navQuienes}</a>
            <a href="#ejes" className="hover:text-blue-600 transition-colors duration-200">{t.navEjes}</a>
            <a href="#contacto" className="hover:text-blue-600 transition-colors duration-200">{t.navContacto}</a>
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
              href="#otras-formas-de-ayudar"
              className="bg-teal-600 hover:bg-teal-700 text-white px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold shadow-md shadow-teal-500/25 transition-all duration-300 active:scale-95 text-center"
            >
              {t.btnDona}
            </a>
          </div>
        </div>
      </header>

      {/* 2. Sección Hero */}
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

      {/* 3. SECCIÓN PRINCIPAL: Próximas Actividades */}
      <section id="proxima-actividad" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-teal-600 font-bold text-sm tracking-widest uppercase bg-teal-50 px-3.5 py-1 rounded-full">
            {t.proximasBadge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mt-3 mb-4 tracking-tight">
            {t.proximasTitulo}
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            {t.proximasSub}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Cuadro: Albergue Las Memorias */}
          <div
            style={{
              background: "linear-gradient(135deg, #0B1131 0%, #141E52 50%, #1C276F 100%)"
            }}
            className="text-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#F2C14E]/35 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
          >
            <div>
              <span
                style={{
                  backgroundColor: "rgba(242, 193, 78, 0.14)",
                  borderColor: "rgba(242, 193, 78, 0.45)",
                  color: "#F2C14E"
                }}
                className="inline-block border text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider mb-5"
              >
                {t.memoriasFechaBadge}
              </span>

              <button
                type="button"
                onClick={() => setActividadModal('memorias')}
                aria-label={t.abrirVentanaLabel}
                className="text-left group cursor-pointer block w-full"
              >
                <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white group-hover:text-[#F2C14E] transition-colors underline decoration-[#F2C14E]/40 underline-offset-4">
                  {t.memoriasTituloPrefijo}{" "}
                  <span
                    style={{
                      fontFamily: "'Great Vibes', cursive",
                      color: "#F2C14E"
                    }}
                    className="text-4xl sm:text-6xl font-normal px-1.5 inline-block align-middle"
                  >
                    {t.memoriasTituloCursiva}
                  </span>{" "}
                  {t.memoriasTituloSufijo}
                </h3>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              {timeLeftMemorias.finalizado ? (
                <p style={{ color: "#F2C14E" }} className="text-base font-black">{t.memoriasFinalizado}</p>
              ) : (
                <>
                  <p style={{ color: "#F2C14E" }} className="text-xs font-extrabold uppercase tracking-widest mb-3">
                    {t.faltanLabel}
                  </p>
                  <div className="grid grid-cols-4 gap-2.5">
                    <div className="bg-[#0B1131]/80 border border-white/10 rounded-xl py-2.5 px-2 text-center">
                      <span className="text-xl sm:text-2xl font-black text-white tabular-nums block">
                        {String(timeLeftMemorias.dias).padStart(2, '0')}
                      </span>
                      <span style={{ color: "#A8F0EA" }} className="text-[10px] font-bold uppercase tracking-wider">
                        {t.diasLabel}
                      </span>
                    </div>
                    <div className="bg-[#0B1131]/80 border border-white/10 rounded-xl py-2.5 px-2 text-center">
                      <span className="text-xl sm:text-2xl font-black text-white tabular-nums block">
                        {String(timeLeftMemorias.horas).padStart(2, '0')}
                      </span>
                      <span style={{ color: "#A8F0EA" }} className="text-[10px] font-bold uppercase tracking-wider">
                        {t.horasLabel}
                      </span>
                    </div>
                    <div className="bg-[#0B1131]/80 border border-white/10 rounded-xl py-2.5 px-2 text-center">
                      <span className="text-xl sm:text-2xl font-black text-white tabular-nums block">
                        {String(timeLeftMemorias.minutos).padStart(2, '0')}
                      </span>
                      <span style={{ color: "#A8F0EA" }} className="text-[10px] font-bold uppercase tracking-wider">
                        {t.minutosLabel}
                      </span>
                    </div>
                    <div className="bg-[#0B1131]/80 border border-white/10 rounded-xl py-2.5 px-2 text-center">
                      <span style={{ color: "#F2C14E" }} className="text-xl sm:text-2xl font-black text-white tabular-nums block">
                        {String(timeLeftMemorias.segundos).padStart(2, '0')}
                      </span>
                      <span style={{ color: "#A8F0EA" }} className="text-[10px] font-bold uppercase tracking-wider">
                        {t.segundosLabel}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Apartado: Otras formas de ayudar */}
      <section id="otras-formas-de-ayudar" className="py-10 px-6 max-w-6xl mx-auto scroll-mt-24">
        <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80">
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
            {/* Cuenta en Pesos Mexicanos */}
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

            {/* Cuenta en Dólares */}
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

            {/* Opción PayPal */}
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

      {/* VENTANA MODAL: Detalles de Albergue Las Memorias */}
      {actividadModal === 'memorias' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 sm:p-6 overflow-y-auto">
          <div
            style={{
              background: "linear-gradient(135deg, #0B1131 0%, #141E52 50%, #1C276F 100%)"
            }}
            className="text-white rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#F2C14E]/35 overflow-hidden my-auto"
          >
            <div className="px-6 sm:px-8 py-5 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0B1131]/60">
              <div>
                <span
                  style={{
                    borderColor: "rgba(242, 193, 78, 0.5)",
                    backgroundColor: "rgba(242, 193, 78, 0.12)",
                    color: "#F2C14E"
                  }}
                  className="inline-block border text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider mb-2"
                >
                  ✦ {t.memoriasTagSuperior} ✦
                </span>
                <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-white">
                  {t.memoriasTituloPrefijo}{" "}
                  <span
                    style={{
                      fontFamily: "'Great Vibes', cursive",
                      color: "#F2C14E"
                    }}
                    className="text-4xl sm:text-6xl font-normal px-1.5 inline-block align-middle"
                  >
                    {t.memoriasTituloCursiva}
                  </span>{" "}
                  {t.memoriasTituloSufijo}
                </h3>
                <p className="text-sm text-white/85 mt-1">{t.memoriasSubtitulo}</p>
              </div>
              <button
                type="button"
                onClick={() => setActividadModal(null)}
                aria-label="Cerrar ventana"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-lg font-bold transition-colors shrink-0 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-8">
              <div className="text-center">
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

              {/* Cuenta regresiva */}
              <div
                style={{ borderColor: "rgba(242, 193, 78, 0.35)" }}
                className="bg-white/5 backdrop-blur-md border rounded-2xl p-6 max-w-2xl mx-auto text-center shadow-xl"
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
                    <div className="grid grid-cols-4 gap-3 sm:gap-5 mb-4">
                      <div className="bg-[#0B1131]/80 border border-white/10 rounded-2xl py-3 px-2 flex flex-col items-center justify-center">
                        <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                          {String(timeLeftMemorias.dias).padStart(2, '0')}
                        </span>
                        <span style={{ color: "#A8F0EA" }} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">
                          {t.diasLabel}
                        </span>
                      </div>
                      <div className="bg-[#0B1131]/80 border border-white/10 rounded-2xl py-3 px-2 flex flex-col items-center justify-center">
                        <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                          {String(timeLeftMemorias.horas).padStart(2, '0')}
                        </span>
                        <span style={{ color: "#A8F0EA" }} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">
                          {t.horasLabel}
                        </span>
                      </div>
                      <div className="bg-[#0B1131]/80 border border-white/10 rounded-2xl py-3 px-2 flex flex-col items-center justify-center">
                        <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                          {String(timeLeftMemorias.minutos).padStart(2, '0')}
                        </span>
                        <span style={{ color: "#A8F0EA" }} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">
                          {t.minutosLabel}
                        </span>
                      </div>
                      <div className="bg-[#0B1131]/80 border border-white/10 rounded-2xl py-3 px-2 flex flex-col items-center justify-center">
                        <span style={{ color: "#F2C14E" }} className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                          {String(timeLeftMemorias.segundos).padStart(2, '0')}
                        </span>
                        <span style={{ color: "#A8F0EA" }} className="text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1">
                          {t.segundosLabel}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-white/90">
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
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href="#otras-formas-de-ayudar"
                  onClick={() => setActividadModal(null)}
                  style={{ backgroundColor: "#F2C14E", color: "#0B1131" }}
                  className="hover:opacity-95 font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-sm flex items-center space-x-2"
                >
                  <span>{t.btnDonarSeccion}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setActividadModal(null);
                    openRegistroModal("Voluntariado general / Próximas actividades", "Interesado(a) en sumarme como voluntario(a) a ¡Llevemos Alegría al Albergue Las Memorias! (20 de diciembre de 2026).");
                  }}
                  style={{ backgroundColor: "#A8F0EA", color: "#0B1131" }}
                  className="hover:opacity-95 font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-sm flex items-center space-x-2 cursor-pointer"
                >
                  <span>{t.btnSumarseVoluntario}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActividadModal(null);
                    openRegistroModal(
                      lang === 'es'
                        ? "Ser madrina o padrino en el Albergue Las Memorias"
                        : "Become a godmother or godfather at Albergue Las Memorias",
                      "",
                      ""
                    );
                  }}
                  style={{ backgroundColor: "#FF9E94", color: "#0B1131" }}
                  className="hover:opacity-95 font-black px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-300 text-sm flex items-center space-x-2 cursor-pointer"
                >
                  <span>{t.btnQuieroApadrinar}</span>
                </button>
              </div>

              {/* Apadrinamiento */}
              <div
                style={{ borderColor: "rgba(242, 193, 78, 0.35)" }}
                className="bg-[#0B1131]/65 backdrop-blur-md border rounded-2xl p-6 text-center"
              >
                <h4 style={{ color: "#F2C14E" }} className="text-2xl font-black mb-2">
                  {t.apadrinamientoTitulo}
                </h4>
                <p className="text-white/90 text-sm leading-relaxed max-w-3xl mx-auto">
                  {t.apadrinamientoDesc}
                </p>
              </div>

              {/* Relación de niños y niñas */}
              <div>
                <div className="text-center mb-5">
                  <h4 className="text-2xl font-black text-white">
                    {t.relacionTitulo}
                  </h4>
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
                            <h5 className="font-extrabold text-white text-base leading-snug">
                              {menor.nombre}
                            </h5>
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
                              onClick={() => {
                                setActividadModal(null);
                                openRegistroModal(
                                  lang === 'es'
                                    ? "Ser madrina o padrino en el Albergue Las Memorias"
                                    : "Become a godmother or godfather at Albergue Las Memorias",
                                  "",
                                  menor.nombre
                                );
                              }}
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
        </div>
      )}

      {/* 5. Sección de 'Quiénes Somos' + Socios Fundadores */}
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
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {t.bioPresidente}
                </p>
              </div>
              <div className="flex justify-center items-center gap-2.5">
                {redesFundadores.yeshua.map((item) => (
                  <a
                    key={item.red}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.red} - Yeshua Guillermo Ortega Durán`}
                    title={item.red}
                    className={`w-10 h-10 inline-flex items-center justify-center border rounded-xl transition-all duration-200 hover:scale-105 ${item.estilo}`}
                  >
                    <RedSocialIcono red={item.red} className="w-4 h-4" />
                  </a>
                ))}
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
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {t.bioSecretario}
                </p>
              </div>
              <div className="flex justify-center items-center gap-2.5">
                {redesFundadores.kevin.map((item) => (
                  <a
                    key={item.red}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.red} - Kevin Alexander Flores Parra`}
                    title={item.red}
                    className={`w-10 h-10 inline-flex items-center justify-center border rounded-xl transition-all duration-200 hover:scale-105 ${item.estilo}`}
                  >
                    <RedSocialIcono red={item.red} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sección de 'Nuestros Cuatro Ejes Operativos' */}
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

      {/* 7. Sección de Contacto */}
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

          {/* Tarjeta de Redes Sociales con Iconos de cada red */}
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
                title="Instagram"
                className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
              >
                <RedSocialIcono red="Instagram" className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/impactemosmx" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
              >
                <RedSocialIcono red="Facebook" className="w-5 h-5" />
              </a>
              <a 
                href="https://www.tiktok.com/@impactemosmx" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="TikTok"
                title="TikTok"
                className="w-11 h-11 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
              >
                <RedSocialIcono red="TikTok" className="w-5 h-5" />
              </a>
              <a 
                href="https://www.youtube.com/@impactemosmx" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
                className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
              >
                <RedSocialIcono red="YouTube" className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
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
            {/* Encabezado fijo del formulario con botón X */}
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

            {/* Cuerpo con scroll interno */}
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

                  {/* 6. Género o sexo con el que te identificas (Opcional) */}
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

                  {/* 14. Comentarios, ideas o algo que quieras compartir con nosotros (Opcional) */}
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

                  {/* Botón final para enviar registro */}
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