import React, { useState, useEffect } from 'react';
import logoPrincipal from './assets/logo-impactemos.png';
import logoEje1 from './assets/logo-eje1.png';
import logoEje2 from './assets/logo-eje2.png';
import logoEje3 from './assets/logo-eje3.png';
import logoEje4 from './assets/logo-eje4.png';
import logoCorazon from './assets/corazon.png';
import fotoYeshua from './assets/yeshua.png';
import fotoKevin from './assets/kevin.png';
import fotoHero from './assets/hero-principal.avif';
import fotoJuntos from './assets/eje-juntos-somos-mas.avif';
import fotoLideres from './assets/eje-red-de-lideres.avif';
import fotoDonar from './assets/seccion-donar.avif';
import fotoRelleno1 from './assets/extra-donacion-ropa.avif';
import fotoRelleno2 from './assets/extra-servicio.avif';
import fotoRelleno3 from './assets/extra-voluntarias.avif';
import fotoRelleno4 from './assets/extra-yeshua-carpa.avif';
import logoAliadoMmVerdugo from './assets/aliado-mm-verdugo.png';
import logoAliadoCoco from './assets/aliado-coco.png';
import logoAliadoVoces from './assets/aliado-voces.png';
import logoAliadoUniversidad from './assets/aliado-universidad.png';
import logoAliadoSembradoras from './assets/aliado-sembradoras.png';
import logoAliadoRedMundial from './assets/aliado-redmundial.png';
import logoAliadoCabildo from './assets/aliado-cabildo.png';
import logoAliadoProSalud from './assets/aliado-prosalud.png';
import logoAliadoSanto from './assets/aliado-santo.png';
import logoAliadoMexicanos from './assets/aliado-mexicanos.png';


// Enlace oficial de PayPal
const paypalUrl = "https://www.paypal.com/paypalme/impactemosmx";


// URL de tu Google Apps Script conectada a la hoja Impactemos México | A.C. (pestaña Board)
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyrUJRtqUii7Hr1301pvBC_AjeMvoZILGd6khAAMOtUxIhMYp5pn_Tm5F-PTt77gXs3Eg/exec";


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


// Aliados institucionales (logos en versión blanca, para banda oscura)
const aliados = [
  { nombre: "MM Verdugo Bienes Raíces", logo: logoAliadoMmVerdugo },
  { nombre: "CoCo Construyendo Comunidad", logo: logoAliadoCoco },
  { nombre: "Voces del Futuro", logo: logoAliadoVoces },
  { nombre: "Universidad Nueva Baja", logo: logoAliadoUniversidad },
  { nombre: "Sembradoras de Amor", logo: logoAliadoSembradoras },
  { nombre: "Red Mundial de Jóvenes Políticos", logo: logoAliadoRedMundial },
  { nombre: "Cabildo de la Juventud de Tijuana", logo: logoAliadoCabildo },
  { nombre: "Pro Salud", logo: logoAliadoProSalud },
  { nombre: "SANTO", logo: logoAliadoSanto },
  { nombre: "Mexicanos Fuertes", logo: logoAliadoMexicanos }
];


// Reparto de aliados en dos filas para la pasarela en movimiento
const aliadosFila1 = aliados.slice(0, 5);
const aliadosFila2 = aliados.slice(5);


// Fila de logos en marquesina infinita (la lista se repite para un loop continuo)
function FilaAliados({ lista, reversa = false }) {
  const repetida = [...lista, ...lista, ...lista, ...lista];
  return (
    <div className="marquee-viewport">
      <div className={`marquee-track ${reversa ? 'marquee-track-reversa' : ''}`}>
        {repetida.map((aliado, i) => (
          <div key={`${aliado.nombre}-${i}`} className="flex flex-col items-center shrink-0 w-36 sm:w-44 px-3">
            <div className="h-11 sm:h-14 flex items-center justify-center">
              <img
                src={aliado.logo}
                alt={aliado.nombre}
                className="max-h-full w-auto object-contain"
                loading="lazy"
              />
            </div>
            <p className="text-slate-300 text-[11px] sm:text-xs font-semibold mt-2 leading-snug text-center">
              {aliado.nombre}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}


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


const opcionesActividadEs = [
  "Voluntariado general / Próximas actividades",
  "Donación en especie",
  "Juntos Somos Más",
  "EcoImpacto México",
  "Zoolidario México",
  "Red de Líderes",
  "Otra"
];


const opcionesActividadEn = [
  "General volunteering / Upcoming activities",
  "In-kind donation",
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
  comentarios: "",
  aceptoPrivacidad: false
};


const translations = {
  es: {
    navInicio: "Inicio",
    navProxima: "Nuevas Acciones",
    navQuienes: "Quiénes Somos",
    navEjes: "Cuatro Ejes",
    navContacto: "Contacto",
    btnUnete: "Únete",
    btnDona: "Dona",
    heroTitulo: "Unidos por el cambio",
    heroSubtitulo: "Asociación civil enfocada en el desarrollo comunitario, asistencia social, protección ambiental, bienestar animal y participación cívica.",
    heroBtnActividad: "🌟 Ver Nuevas Acciones",
    heroBtnEjes: "Conoce nuestros 4 ejes",


    // Encabezado de Nuevas Acciones en pantalla principal
    proximasBadge: "Agenda Solidaria",
    proximasTitulo: "Nuevas Acciones",
    proximasSub: "Conoce nuestras próximas jornadas comunitarias y mantente atento a nuestras convocatorias.",
    proximasVacioTitulo: "Muy pronto anunciaremos nuestra próxima actividad.",
    proximasVacioSub: "Síguenos en redes sociales para enterarte.",
    actRealizadaBadge: "Actividad realizada",
    actRellenoTitulo: "Visita al relleno sanitario",
    actRellenoFecha: "12 de diciembre de 2026",
    actRellenoDesc: "Llevamos apoyos, alimentos y compañía a las familias que viven y trabajan en la zona del relleno sanitario de Tijuana, junto a organizaciones aliadas y voluntariado de la comunidad.",
    actProximaBadge: "Próxima actividad",
    actAlbergueTitulo: "Convivio en el Albergue Las Memorias",
    actAlbergueFecha: "Domingo 20 de diciembre de 2026",
    actAlbergueDesc: "Compartiremos un convivio navideño y entregaremos los regalos de las niñas y niños apadrinados del Albergue Las Memorias, en Tijuana.",
    actAlbergueBtn: "Quiero sumarme",
    actAlbergueColab: "En colaboración con:",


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
    otrasFormasTitulo: "Tu ayuda se convierte en acciones reales",
    otrasFormasDesc: "Si deseas realizar una aportación directa mediante transferencia bancaria o PayPal, aquí tienes nuestros datos oficiales:",
    donarFraseImpacto: "Cada aportación se transforma en alimentos, apoyos y actividades para las comunidades de Tijuana",
    btnDonarEspecie: "Quiero donar en especie",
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
    btnCopiar: "📋 Copiar",
    txtCopiado: "¡Copiado!",
    speiIntegro: "Si transfieres por SPEI a nuestra CLABE, tu donativo llega íntegro: sin comisiones ni intermediarios.",
    montosTitulo: "Elige un monto y hazlo realidad",
    montosSub: "Al dar clic, PayPal se abre con el monto listo para donar.",
    monto150Desc: "Una despensa para una familia",
    monto250Desc: "Un regalo completo para una niña o un niño apadrinado",
    monto350Desc: "Una esterilización en jornada de Zoolidario",
    monto500Desc: "Útiles y mochila para un estudiante de Juntos Somos Más",
    montosBtn: "Donar con PayPal",
    montoOtraTitulo: "Otra cantidad",
    montoOtraDesc: "Aporta el monto que tú decidas",
    montosNota: "Los montos son ejemplos de lo que tu donativo puede lograr; los recursos se aplican donde más se necesitan.",
    aliadosBadge: "Alianzas",
    aliadosTitulo: "Aliados que se suman",
    aliadosSub: "Organizaciones y empresas que caminan con nosotros para multiplicar el impacto en Tijuana.",
    footerLema: '"Unidos por el cambio" • Tijuana, Baja California.',
    footerDerechos: "Todos los derechos reservados.",
    footerPrivacidad: "Aviso de Privacidad",
    privacidadTitulo: "Aviso de Privacidad",
    privacidadTexto: "Impactemos México A.C., con domicilio en Col. El Mirador, C.P. 22204, Tijuana, Baja California, México, recaba los datos de este formulario únicamente para dar seguimiento a voluntariados, donaciones y actividades comunitarias, así como con fines estadísticos internos. Para dudas o solicitudes, escríbenos a contacto@impactemosmx.org.",
    privacidadCerrar: "Cerrar",
    formTitulo: "💬 ¡Gracias por formar parte!",
    formNotaObligatoria: "Indica que la pregunta es obligatoria",
    formCerrarAria: "Cerrar formulario",
    exitoTitulo: "¡Gracias por sumarte a esta causa!",
    exitoParrafo: "Tu apoyo suma muchísimo. Muy pronto te estaremos escribiendo para agradecerte y contarte más sobre lo que estamos construyendo desde la ciudadanía organizada.",
    exitoLema: "💛 En Impactemos México creemos en lo que se puede lograr cuando hay voluntad de ayudar.",
    btnVolverSitio: "Volver al sitio",
    errCamposObligatorios: "Por favor completa todos los campos marcados con * antes de enviar.",
    errActividadOtra: "Por favor especifica a qué actividad te estás registrando.",
    errGeneroOtro: "Por favor especifica tu respuesta en la opción 'Otros' de género.",
    errEnterasteOtro: "Por favor especifica cómo te enteraste de esta actividad.",
    errContactoVacio: "Por favor selecciona al menos una opción en '¿Cómo te gustaría mantenerte en contacto con nosotros?'.",
    errContactoOtro: "Por favor especifica tu respuesta en la opción 'Otros' de contacto.",
    errPrivacidad: "Debes aceptar el aviso de privacidad para enviar tu registro.",
    errConexion: "Ocurrió un problema de conexión al enviar tu registro. Intenta de nuevo por favor.",
    q1Label: "1. ¿A qué actividad te estás registrando?",
    q1Desc: "Esta información nos ayuda a organizar mejor cada actividad y a darte seguimiento personalizado.",
    q1PlaceholderSelect: "Selecciona una actividad...",
    q1OtraPlaceholder: "Escribe el nombre de la actividad...",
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
    aceptoPrivacidadLabel: "Acepto el aviso de privacidad",
    btnCancelar: "Cancelar",
    btnEnviando: "Enviando registro...",
    btnEnviarRegistro: "✅ Enviar mi registro",
    modalGeneralDesc: "Gracias por tu interés en Impactemos México A.C. Nos pondremos en contacto contigo muy pronto.",
    modalGeneralBtn: "Entendido"
  },
  en: {
    navInicio: "Home",
    navProxima: "New Actions",
    navQuienes: "About Us",
    navEjes: "Four Pillars",
    navContacto: "Contact",
    btnUnete: "Join Us",
    btnDona: "Donate",
    heroTitulo: "United for Change",
    heroSubtitulo: "Civil association focused on community development, social assistance, environmental protection, animal welfare, and civic participation.",
    heroBtnActividad: "🌟 View New Actions",
    heroBtnEjes: "Explore our 4 pillars",


    // Encabezado de Nuevas Acciones en pantalla principal
    proximasBadge: "Outreach Schedule",
    proximasTitulo: "New Actions",
    proximasSub: "Learn about our upcoming community drives and stay tuned for our calls to action.",
    proximasVacioTitulo: "We will announce our next activity very soon.",
    proximasVacioSub: "Follow us on social media to stay updated.",
    actRealizadaBadge: "Completed activity",
    actRellenoTitulo: "Visit to the sanitary landfill community",
    actRellenoFecha: "December 12, 2026",
    actRellenoDesc: "We brought supplies, food, and companionship to the families who live and work around Tijuana's sanitary landfill, together with allied organizations and community volunteers.",
    actProximaBadge: "Upcoming activity",
    actAlbergueTitulo: "Gathering at Albergue Las Memorias",
    actAlbergueFecha: "Sunday, December 20, 2026",
    actAlbergueDesc: "We will share a Christmas gathering and deliver gifts to the sponsored children of Albergue Las Memorias, in Tijuana.",
    actAlbergueBtn: "I want to join",
    actAlbergueColab: "In collaboration with:",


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
    otrasFormasTitulo: "Your help turns into real action",
    otrasFormasDesc: "If you would like to make a direct contribution via bank transfer or PayPal, here are our official details:",
    donarFraseImpacto: "Every contribution turns into food, support, and activities for Tijuana's communities",
    btnDonarEspecie: "I want to donate in kind",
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
    btnCopiar: "📋 Copy",
    txtCopiado: "Copied!",
    speiIntegro: "If you transfer via SPEI to our CLABE account, your donation arrives in full: no fees or intermediaries.",
    montosTitulo: "Choose an amount and make it happen",
    montosSub: "Clicking opens PayPal with the amount ready to donate.",
    monto150Desc: "A food package for a family",
    monto250Desc: "A complete gift for a sponsored child",
    monto350Desc: "A spay/neuter surgery at a Zoolidario drive",
    monto500Desc: "School supplies and a backpack for a Juntos Somos Más student",
    montosBtn: "Donate with PayPal",
    montoOtraTitulo: "Another amount",
    montoOtraDesc: "Contribute any amount you choose",
    montosNota: "Amounts are examples of what your donation can achieve; funds are applied where they are needed most.",
    aliadosBadge: "Partnerships",
    aliadosTitulo: "Allies who join us",
    aliadosSub: "Organizations and companies that walk with us to multiply our impact in Tijuana.",
    footerLema: '"United for Change" • Tijuana, Baja California.',
    footerDerechos: "All rights reserved.",
    footerPrivacidad: "Privacy Notice",
    privacidadTitulo: "Privacy Notice",
    privacidadTexto: "Impactemos México A.C., located at Col. El Mirador, C.P. 22204, Tijuana, Baja California, Mexico, collects the information in this form solely to follow up on volunteering, donations, and community activities, as well as for internal statistical purposes. For questions or requests, email contacto@impactemosmx.org.",
    privacidadCerrar: "Close",
    formTitulo: "💬 Thank you for joining!",
    formNotaObligatoria: "Indicates a required question",
    formCerrarAria: "Close form",
    exitoTitulo: "Thank you for joining this cause!",
    exitoParrafo: "Your support makes a huge difference. We will reach out soon to thank you and share more about what we are building through organized citizenship.",
    exitoLema: "💛 At Impactemos México we believe in what can be achieved when there is a willingness to help.",
    btnVolverSitio: "Back to site",
    errCamposObligatorios: "Please complete all fields marked with * before submitting.",
    errActividadOtra: "Please specify which activity you are registering for.",
    errGeneroOtro: "Please specify your answer under 'Otros' for gender/sex.",
    errEnterasteOtro: "Please specify how you heard about this activity.",
    errContactoVacio: "Please select at least one option under 'How would you like to stay in touch with us?'.",
    errContactoOtro: "Please specify your answer under 'Otros' for contact preferences.",
    errPrivacidad: "You must accept the privacy notice to submit your registration.",
    errConexion: "There was a connection issue while sending your registration. Please try again.",
    q1Label: "1. Which activity are you registering for?",
    q1Desc: "This information helps us organize each activity better and follow up personally with you.",
    q1PlaceholderSelect: "Select an activity...",
    q1OtraPlaceholder: "Write the name of the activity...",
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
    aceptoPrivacidadLabel: "I accept the privacy notice",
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
  const [privacidadOpen, setPrivacidadOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('todos');
  const [copiado, setCopiado] = useState('');


  // Copiar datos bancarios al portapapeles con confirmación visual breve
  const copiarTexto = async (texto, clave) => {
    try {
      await navigator.clipboard.writeText(texto);
    } catch (error) {
      const areaTemporal = document.createElement('textarea');
      areaTemporal.value = texto;
      document.body.appendChild(areaTemporal);
      areaTemporal.select();
      document.execCommand('copy');
      document.body.removeChild(areaTemporal);
    }
    setCopiado(clave);
    setTimeout(() => setCopiado(''), 2000);
  };


  // Estados para el modal de formulario de registro / voluntariado
  const [registroModalOpen, setRegistroModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormState);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);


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


  // Abrir formulario de registro (con actividad y comentario opcionales)
  const openRegistroModal = (actividadDefault = "", comentarioDefault = "") => {
    setFormData({
      ...initialFormState,
      actividad: actividadDefault,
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
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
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


    if (!formData.aceptoPrivacidad) {
      setFormError(t.errPrivacidad);
      return;
    }


    const actividadFinal = esOtra
      ? `Otra: ${formData.actividadOtra.trim()}`
      : formData.actividad.trim();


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


    const payload = {
      actividad: actividadFinal,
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
      comentarios: formData.comentarios.trim()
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
        if (privacidadOpen) {
          setPrivacidadOpen(false);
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
  }, [registroModalOpen, privacidadOpen, modalOpen]);


  const montosDestino = [
    { monto: 150, desc: t.monto150Desc },
    { monto: 250, desc: t.monto250Desc },
    { monto: 350, desc: t.monto350Desc },
    { monto: 500, desc: t.monto500Desc }
  ];


  const opcionesActividadActuales = lang === 'es' ? opcionesActividadEs : opcionesActividadEn;
  const esOpcionOtraSeleccionada = formData.actividad === "Otra" || formData.actividad === "Other";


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
      <section id="inicio" className="relative overflow-hidden bg-slate-900 text-white py-28 sm:py-36 px-6 text-center min-h-[72vh] flex items-center">
        <img
          src={fotoHero}
          alt="Impactemos México A.C. en comunidad"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-900/70 to-slate-950/85"></div>


        <div className="relative max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6 leading-tight pt-2">
            <span className="bg-gradient-to-r from-blue-300 via-teal-200 to-lime-200 bg-clip-text text-transparent">{t.heroTitulo}</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-200 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            {t.heroSubtitulo}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#proxima-actividad" 
              className="bg-teal-500 hover:bg-teal-600 text-slate-950 font-bold px-8 py-4 rounded-2xl shadow-xl shadow-teal-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              {t.heroBtnActividad}
            </a>
            <a 
              href="#ejes" 
              className="bg-white/10 hover:bg-white/15 text-white font-semibold px-8 py-4 rounded-2xl border border-white/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
            >
              {t.heroBtnEjes}
            </a>
          </div>
        </div>
      </section>


      {/* 3. SECCIÓN PRINCIPAL: Nuevas Acciones */}
      <section id="proxima-actividad" className="py-24 px-6 max-w-7xl mx-auto">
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


        <div className="grid lg:grid-cols-2 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Actividad realizada: Visita al relleno sanitario — 12 de diciembre de 2026 */}
          <article className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/60 border border-slate-200/80 flex flex-col hover:shadow-2xl transition-shadow duration-300">
            <div className="grid grid-cols-2 gap-1.5 p-1.5 pb-0">
              <img
                src={fotoRelleno1}
                alt="Visita al relleno sanitario de Tijuana"
                className="col-span-2 h-52 sm:h-60 w-full object-cover rounded-t-2xl"
                loading="lazy"
              />
              <img
                src={fotoRelleno2}
                alt="Entrega de apoyos en el relleno sanitario"
                className="h-28 sm:h-32 w-full object-cover"
                loading="lazy"
              />
              <img
                src={fotoRelleno3}
                alt="Voluntariado de Impactemos México en el relleno sanitario"
                className="h-28 sm:h-32 w-full object-cover"
                loading="lazy"
              />
              <img
                src={fotoRelleno4}
                alt="Familias de la zona del relleno sanitario"
                className="col-span-2 h-28 sm:h-36 w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-7 sm:p-8 flex flex-col grow">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-black uppercase tracking-widest text-teal-700 bg-teal-50 px-3.5 py-1 rounded-full">{t.actRealizadaBadge}</span>
                <span className="text-xs font-bold text-slate-500">🗓️ {t.actRellenoFecha}</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-2">{t.actRellenoTitulo}</h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {t.actRellenoDesc}
              </p>
            </div>
          </article>


          {/* Próxima actividad: Albergue Las Memorias — 20 de diciembre de 2026 */}
          <article className="bg-gradient-to-br from-[#0066FF] via-blue-800 to-blue-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl shadow-blue-900/30 border border-blue-800 flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300">
            <div>
              <div className="w-16 h-16 rounded-2xl bg-white/15 text-white flex items-center justify-center text-3xl mb-5">
                🎄
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-black uppercase tracking-widest text-white bg-white/15 px-3.5 py-1 rounded-full">{t.actProximaBadge}</span>
                <span className="text-xs font-bold text-blue-200">🗓️ {t.actAlbergueFecha}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">{t.actAlbergueTitulo}</h3>
              <p className="text-blue-100 text-base leading-relaxed mb-8">
                {t.actAlbergueDesc}
              </p>
              <div className="pt-5 border-t border-white/20">
                <p className="text-[11px] font-black uppercase tracking-widest text-blue-200 mb-3">{t.actAlbergueColab}</p>
                <div className="flex items-start gap-6 flex-wrap">
                  {aliados.slice(0, 3).map((aliado) => (
                    <div key={aliado.nombre} className="flex flex-col items-center w-24">
                      <div className="h-10 sm:h-12 flex items-center justify-center">
                        <img
                          src={aliado.logo}
                          alt={aliado.nombre}
                          className="max-h-full w-auto object-contain"
                          loading="lazy"
                        />
                      </div>
                      <span className="text-[10px] text-blue-100 font-semibold mt-1.5 text-center leading-tight">{aliado.nombre}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() =>
                  openRegistroModal(
                    lang === 'es' ? "Voluntariado general / Próximas actividades" : "General volunteering / Upcoming activities"
                  )
                }
                className="w-full bg-[#0066FF] hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-full shadow-md shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer mb-6"
              >
                {t.actAlbergueBtn}
              </button>
              <div className="flex justify-center items-center gap-3 flex-wrap">
              <a
                href="https://www.instagram.com/impactemosmx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
              >
                <RedSocialIcono red="Instagram" className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/impactemosmx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                title="Facebook"
                className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
              >
                <RedSocialIcono red="Facebook" className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@impactemosmx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                title="TikTok"
                className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
              >
                <RedSocialIcono red="TikTok" className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@impactemosmx"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
                className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform duration-200"
              >
                <RedSocialIcono red="YouTube" className="w-5 h-5" />
              </a>
            </div>
            </div>
          </article>
        </div>
      </section>


      {/* 4. Apartado: Otras formas de ayudar */}
      <section id="otras-formas-de-ayudar" className="relative py-20 sm:py-28 px-6 overflow-hidden scroll-mt-24">
        <img
          src={fotoDonar}
          alt="Aportaciones para comunidades de Tijuana"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-blue-950/75 to-slate-950/85"></div>


        <div className="relative max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 text-white">
            <span className="text-teal-300 font-bold text-xs sm:text-sm tracking-widest uppercase bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15">
              {t.otrasFormasBadge}
            </span>
            <h3 className="text-3xl sm:text-5xl font-black mt-4 mb-3 tracking-tight">
              {t.otrasFormasTitulo}
            </h3>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {t.otrasFormasDesc}
            </p>
            <p className="text-teal-200 font-semibold text-sm sm:text-base mt-3">
              {t.donarFraseImpacto}
            </p>
            <p className="text-white/90 text-sm sm:text-base mt-2 max-w-2xl mx-auto leading-relaxed">
              {t.speiIntegro}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() =>
                  openRegistroModal(
                    lang === 'es' ? "Donación en especie" : "In-kind donation"
                  )
                }
                className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-black px-7 py-3.5 rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-0.5 text-sm cursor-pointer"
              >
                {t.btnDonarEspecie}
              </button>
            </div>
          </div>


          <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-200/80">
            <div className="text-center mb-8">
              <div className="inline-flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-semibold text-slate-700 bg-slate-50 px-5 py-2.5 rounded-2xl border border-slate-200/70">
                <span>{t.bancoLabel}: <strong className="text-slate-900">{t.bancoValor}</strong></span>
                <span className="inline-flex items-center gap-2">
                  <span>{t.beneficiarioLabel}: <strong className="text-slate-900 select-all">{t.beneficiarioValor}</strong></span>
                  <button
                    type="button"
                    onClick={() => copiarTexto(t.beneficiarioValor, 'beneficiario')}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                  >
                    {copiado === 'beneficiario' ? t.txtCopiado : t.btnCopiar}
                  </button>
                </span>
              </div>
            </div>


            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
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
                      <button
                        type="button"
                        onClick={() => copiarTexto('0128539812', 'cuenta-mxn')}
                        className="mt-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        {copiado === 'cuenta-mxn' ? t.txtCopiado : t.btnCopiar}
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">{t.clabeLabel}</p>
                      <p className="font-mono font-bold text-slate-900 text-sm sm:text-base select-all break-all">012028001285398124</p>
                      <button
                        type="button"
                        onClick={() => copiarTexto('012028001285398124', 'clabe-mxn')}
                        className="mt-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        {copiado === 'clabe-mxn' ? t.txtCopiado : t.btnCopiar}
                      </button>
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
                      <button
                        type="button"
                        onClick={() => copiarTexto('0128539936', 'cuenta-usd')}
                        className="mt-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        {copiado === 'cuenta-usd' ? t.txtCopiado : t.btnCopiar}
                      </button>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">{t.clabeLabel}</p>
                      <p className="font-mono font-bold text-slate-900 text-sm sm:text-base select-all break-all">012028001285399369</p>
                      <button
                        type="button"
                        onClick={() => copiarTexto('012028001285399369', 'clabe-usd')}
                        className="mt-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                      >
                        {copiado === 'clabe-usd' ? t.txtCopiado : t.btnCopiar}
                      </button>
                    </div>
                  </div>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-200 text-xs text-slate-500">
                  {t.bancoValor} • {t.beneficiarioValor}
                </div>
              </div>


            </div>


            {/* Montos con destino vía PayPal */}
            <div className="mt-10">
              <h4 className="text-xl sm:text-2xl font-black text-slate-900 text-center mb-2">{t.montosTitulo}</h4>
              <p className="text-slate-500 text-sm text-center mb-6">{t.montosSub}</p>
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                {montosDestino.map((item) => (
                  <a
                    key={item.monto}
                    href={`${paypalUrl}/${item.monto}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-br from-[#0066FF] to-blue-800 hover:to-blue-900 border border-blue-700 rounded-2xl p-5 text-center shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
                  >
                    <span>
                      <span className="block text-2xl sm:text-3xl font-black text-white">${item.monto}</span>
                      <span className="block text-xs sm:text-sm text-blue-100 mt-1.5 leading-snug">{item.desc}</span>
                    </span>
                    <span className="block mt-4 bg-white text-blue-800 font-bold text-xs py-2.5 px-3 rounded-xl transition-colors">{t.montosBtn}</span>
                  </a>
                ))}
                <a
                  href={paypalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-br from-[#0066FF] to-blue-800 hover:to-blue-900 border border-blue-700 rounded-2xl p-5 text-center shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 flex flex-col justify-between"
                >
                  <span>
                    <span className="block text-xl sm:text-2xl font-black text-white leading-tight">{t.montoOtraTitulo}</span>
                    <span className="block text-xs sm:text-sm text-blue-100 mt-1.5 leading-snug">{t.montoOtraDesc}</span>
                  </span>
                  <span className="mt-4 inline-flex items-center justify-center gap-1.5 bg-white text-blue-800 font-bold text-xs py-2.5 px-3 rounded-xl transition-colors">
                    {t.paypalCardBtn}
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </div>
              <p className="text-xs text-slate-500 text-center mt-5 leading-relaxed max-w-2xl mx-auto">
                {t.montosNota}
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* 5. Sección de 'Quiénes Somos' + Socios Fundadores */}
      <section id="quienes-somos" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold text-sm tracking-widest uppercase bg-blue-50 px-3.5 py-1 rounded-full">{t.quienesBadge}</span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mt-3 mb-4 tracking-tight">{t.quienesTitulo}</h2>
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
            <div className="mt-8 pt-6 border-t border-slate-100 text-xs font-semibold text-slate-500">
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
      <section id="ejes" className="py-24 bg-slate-100/70 px-6 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-600 font-bold text-sm tracking-widest uppercase bg-blue-50 px-3.5 py-1 rounded-full">{t.ejesBadge}</span>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 mt-3 mb-4 tracking-tight">{t.ejesTitulo}</h2>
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
              {/* Eje 1: Juntos Somos Más */}
              <div className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border-t-8 border-teal-400 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div>
                  <div className="h-44 w-full relative overflow-hidden bg-teal-50">
                    <img
                      src={fotoJuntos}
                      alt="Juntos Somos Más"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"></div>
                    <img
                      src={logoEje1}
                      alt="Logo Juntos Somos Más"
                      className="absolute bottom-3 left-3 h-10 w-auto object-contain bg-white/95 rounded-xl p-1.5 shadow-sm"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-black uppercase tracking-widest text-teal-700 bg-teal-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje1Badge}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">Juntos Somos Más</h3>
                    <p className="text-xs font-semibold text-teal-600 mb-4">{t.eje1Sub}</p>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      {t.eje1Desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <button onClick={() => openRegistroModal('Juntos Somos Más')} className="w-full bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer">
                    {t.verActividades}
                  </button>
                </div>
              </div>


              {/* Eje 2: EcoImpacto México */}
              <div className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border-t-8 border-lime-500 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div>
                  <div className="h-44 w-full flex items-center justify-center p-6 bg-gradient-to-br from-emerald-600 via-lime-600 to-teal-700">
                    <img
                      src={logoEje2}
                      alt="EcoImpacto México"
                      className="max-h-24 w-auto object-contain bg-white/95 rounded-2xl p-3 shadow-md group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-black uppercase tracking-widest text-lime-700 bg-lime-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje2Badge}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">EcoImpacto México</h3>
                    <p className="text-xs font-semibold text-lime-600 mb-4">{t.eje2Sub}</p>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      {t.eje2Desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <button onClick={() => openRegistroModal('EcoImpacto México')} className="w-full bg-lime-50 hover:bg-lime-100 text-lime-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer">
                    {t.verActividades}
                  </button>
                </div>
              </div>


              {/* Eje 3: Zoolidario México */}
              <div className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border-t-8 border-orange-500 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div>
                  <div className="h-44 w-full flex items-center justify-center p-6 bg-gradient-to-br from-orange-500 via-amber-500 to-rose-600">
                    <img
                      src={logoEje3}
                      alt="Zoolidario México"
                      className="max-h-24 w-auto object-contain bg-white/95 rounded-2xl p-3 shadow-md group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-black uppercase tracking-widest text-orange-700 bg-orange-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje3Badge}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">Zoolidario México</h3>
                    <p className="text-xs font-semibold text-orange-600 mb-4">{t.eje3Sub}</p>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      {t.eje3Desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <button onClick={() => openRegistroModal('Zoolidario México')} className="w-full bg-orange-50 hover:bg-orange-100 text-orange-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer">
                    {t.verActividades}
                  </button>
                </div>
              </div>


              {/* Eje 4: Red de Líderes */}
              <div className="group bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border-t-8 border-blue-600 flex flex-col justify-between transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div>
                  <div className="h-44 w-full relative overflow-hidden bg-blue-50">
                    <img
                      src={fotoLideres}
                      alt="Red de Líderes"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"></div>
                    <img
                      src={logoEje4}
                      alt="Logo Red de Líderes"
                      className="absolute bottom-3 left-3 h-10 w-auto object-contain bg-white/95 rounded-xl p-1.5 shadow-sm"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-black uppercase tracking-widest text-blue-700 bg-blue-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje4Badge}</span>
                    <h3 className="text-xl font-bold text-slate-900 mb-1">Red de Líderes</h3>
                    <p className="text-xs font-semibold text-blue-600 mb-4">{t.eje4Sub}</p>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      {t.eje4Desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <button onClick={() => openRegistroModal('Red de Líderes')} className="w-full bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer">
                    {t.verActividades}
                  </button>
                </div>
              </div>
            </div>
          )}


          {activeTab === 'eje1' && (
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl border-t-8 border-teal-400 flex flex-col justify-between">
                <div>
                  <div className="h-44 w-full relative overflow-hidden bg-teal-50">
                    <img src={fotoJuntos} alt="Juntos Somos Más" className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"></div>
                    <img src={logoEje1} alt="Logo Juntos Somos Más" className="absolute bottom-3 left-3 h-10 w-auto object-contain bg-white/95 rounded-xl p-1.5 shadow-sm" loading="lazy" />
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-black uppercase tracking-widest text-teal-700 bg-teal-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje1Badge}</span>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">Juntos Somos Más</h3>
                    <p className="text-xs font-semibold text-teal-600 mb-4">{t.eje1Sub}</p>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      {t.eje1Desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <button onClick={() => openRegistroModal('Juntos Somos Más')} className="w-full bg-teal-50 hover:bg-teal-100 text-teal-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer">
                    {t.verActividades}
                  </button>
                </div>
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
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl border-t-8 border-lime-500 flex flex-col justify-between">
                <div>
                  <div className="h-44 w-full flex items-center justify-center p-6 bg-gradient-to-br from-emerald-600 via-lime-600 to-teal-700">
                    <img src={logoEje2} alt="EcoImpacto México" className="max-h-24 w-auto object-contain bg-white/95 rounded-2xl p-3 shadow-md" loading="lazy" />
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-black uppercase tracking-widest text-lime-700 bg-lime-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje2Badge}</span>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">EcoImpacto México</h3>
                    <p className="text-xs font-semibold text-lime-600 mb-4">{t.eje2Sub}</p>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      {t.eje2Desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <button onClick={() => openRegistroModal('EcoImpacto México')} className="w-full bg-lime-50 hover:bg-lime-100 text-lime-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer">
                    {t.verActividades}
                  </button>
                </div>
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
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl border-t-8 border-orange-500 flex flex-col justify-between">
                <div>
                  <div className="h-44 w-full flex items-center justify-center p-6 bg-gradient-to-br from-orange-500 via-amber-500 to-rose-600">
                    <img src={logoEje3} alt="Zoolidario México" className="max-h-24 w-auto object-contain bg-white/95 rounded-2xl p-3 shadow-md" loading="lazy" />
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-black uppercase tracking-widest text-orange-700 bg-orange-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje3Badge}</span>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">Zoolidario México</h3>
                    <p className="text-xs font-semibold text-orange-600 mb-4">{t.eje3Sub}</p>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      {t.eje3Desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <button onClick={() => openRegistroModal('Zoolidario México')} className="w-full bg-orange-50 hover:bg-orange-100 text-orange-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer">
                    {t.verActividades}
                  </button>
                </div>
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
              <div className="bg-white rounded-3xl overflow-hidden shadow-xl border-t-8 border-blue-600 flex flex-col justify-between">
                <div>
                  <div className="h-44 w-full relative overflow-hidden bg-blue-50">
                    <img src={fotoLideres} alt="Red de Líderes" className="w-full h-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"></div>
                    <img src={logoEje4} alt="Logo Red de Líderes" className="absolute bottom-3 left-3 h-10 w-auto object-contain bg-white/95 rounded-xl p-1.5 shadow-sm" loading="lazy" />
                  </div>
                  <div className="p-7">
                    <span className="text-xs font-black uppercase tracking-widest text-blue-700 bg-blue-50 px-3.5 py-1 rounded-full mb-3 inline-block">{t.eje4Badge}</span>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">Red de Líderes</h3>
                    <p className="text-xs font-semibold text-blue-600 mb-4">{t.eje4Sub}</p>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      {t.eje4Desc}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <button onClick={() => openRegistroModal('Red de Líderes')} className="w-full bg-blue-50 hover:bg-blue-100 text-blue-800 font-semibold py-3 rounded-xl text-sm transition-colors duration-200 cursor-pointer">
                    {t.verActividades}
                  </button>
                </div>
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
      <section id="contacto" className="py-24 px-6 max-w-6xl mx-auto">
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
              <a href="mailto:contacto@impactemosmx.org" className="text-blue-600 underline font-semibold hover:text-blue-700">contacto@impactemosmx.org</a>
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


      {/* 8. Sección de Aliados */}
      <section id="aliados" className="bg-slate-900 py-16 sm:py-20 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center">
          <span className="text-teal-300 font-bold text-sm tracking-widest uppercase bg-white/10 px-3.5 py-1 rounded-full border border-white/15">
            {t.aliadosBadge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-white mt-3 mb-3 tracking-tight">
            {t.aliadosTitulo}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {t.aliadosSub}
          </p>
        </div>
        <div className="mt-12 space-y-8">
          <FilaAliados lista={aliadosFila1} />
          <FilaAliados lista={aliadosFila2} reversa />
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
          <div>
            <span className="text-xl font-black tracking-tight block">IMPACTEMOS MÉXICO A.C.</span>
            <p className="text-slate-400 text-sm mt-1">{t.footerLema}</p>
            <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 mt-3 text-xs text-slate-300">
              <button
                type="button"
                onClick={() => setPrivacidadOpen(true)}
                className="hover:text-teal-300 underline underline-offset-4 transition-colors cursor-pointer"
              >
                {t.footerPrivacidad}
              </button>
              <a href="#contacto" className="hover:text-teal-300 underline underline-offset-4 transition-colors">
                {t.navContacto}
              </a>
              <a href="https://www.instagram.com/impactemosmx" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors">
                Instagram
              </a>
              <a href="https://www.facebook.com/impactemosmx" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors">
                Facebook
              </a>
              <a href="https://www.tiktok.com/@impactemosmx" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors">
                TikTok
              </a>
              <a href="https://www.youtube.com/@impactemosmx" target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors">
                YouTube
              </a>
            </div>
          </div>
          <div className="text-slate-400 text-xs">
            &copy; 2026 Impactemos México A.C. {t.footerDerechos}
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


                  {/* Aviso de privacidad obligatorio */}
                  <div className="bg-blue-50/70 p-4 rounded-2xl border border-blue-200/80">
                    <label className="flex items-start space-x-3 text-sm font-semibold text-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        name="aceptoPrivacidad"
                        required
                        checked={formData.aceptoPrivacidad}
                        onChange={handleInputChange}
                        className="mt-0.5 w-4 h-4 rounded text-blue-600 focus:ring-blue-500 shrink-0"
                      />
                      <span>
                        {t.aceptoPrivacidadLabel} <span className="text-rose-600">*</span>{" "}
                        <button
                          type="button"
                          onClick={() => setPrivacidadOpen(true)}
                          className="text-blue-600 underline hover:text-blue-800 font-bold ml-1 cursor-pointer"
                        >
                          ({t.footerPrivacidad})
                        </button>
                      </span>
                    </label>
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


      {/* Modal Aviso de Privacidad */}
      {privacidadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative text-left">
            <h3 className="text-2xl font-bold text-slate-900 mb-3">{t.privacidadTitulo}</h3>
            <p className="text-slate-600 text-sm mb-6 leading-relaxed">
              {t.privacidadTexto}
            </p>
            <button
              type="button"
              onClick={() => setPrivacidadOpen(false)}
              className="w-full bg-slate-900 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition duration-200 cursor-pointer"
            >
              {t.privacidadCerrar}
            </button>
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
