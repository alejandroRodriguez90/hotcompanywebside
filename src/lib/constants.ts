/**
 * DATOS CORPORATIVOS Y CONFIGURACIÓN EDITABLE — HOT COMPANY S.A.S.
 *
 * Todos los textos, enlaces y datos de la empresa están centralizados aquí.
 * Los elementos marcados con "TODO" requieren validación o aprobación del cliente.
 */

import Worker1Img from '../assets/orbit/Worker1.webp';
import Worker2Img from '../assets/orbit/Worker2.webp';
import Worker3Img from '../assets/orbit/Worker3.webp';
import Worker4Img from '../assets/orbit/Worker4.webp';
import Worker5Img from '../assets/orbit/Worker5.webp';
import Hotel1Img from '../assets/orbit/Hotel1.webp';
import Hotel2Img from '../assets/orbit/Hotel2.webp';
import Hotel3Img from '../assets/orbit/Hotel3.webp';
import Hotel4Img from '../assets/orbit/Hotel4.webp';
import Hotel5Img from '../assets/orbit/Hotel5.webp';

export const WORKER_HOTEL_ID = 'worker&hotel';
export const NAV_OFFSET_PX = 84;

export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceCard {
  id: string;
  number: string;
  ciiu: string;
  title: string;
  tagline: string;
  description: string;
  size: 'large' | 'wide' | 'medium';
  /** Mini keyword tags shown at the bottom of the card */
  tags: string[];
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  highlight: string;
}

// Mensajes predeterminados para WhatsApp por perfil
const WHATSAPP_WORKER_MSG = encodeURIComponent(
  'Hola, soy Worker y quiero información sobre la aplicación. Deseo hacer parte de la plataforma.'
);
const WHATSAPP_HOTEL_MSG = encodeURIComponent(
  'Hola, soy Hotel y quiero información sobre la aplicación para vincular mi establecimiento como hotel aliado.'
);
const WHATSAPP_DEMO_MSG = encodeURIComponent(
  'Hola, quiero solicitar una demo para mi hotel y conocer cómo funciona la plataforma Hot Company.'
);
const WHATSAPP_NUMBER = '573126611763';

export const SITE_URL = 'https://hotcompany.app';

export const COMPANY_INFO = {
  name: 'HOT COMPANY',
  nit: '901.188.234-2',
  siteUrl: SITE_URL,
  city: 'Bogotá D. C., Colombia',
  email: 'info@hotcompany.app',
  phone: '312 661 1763',
  phoneDisplay: '+57 312 661 1763',
  phoneTel: '+573126611763',
  phoneHref: 'tel:+573126611763',
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20los%20servicios%20de%20Hot%20Company.`,
  whatsappUrlWorker: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_WORKER_MSG}`,
  whatsappUrlHotel: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_HOTEL_MSG}`,
  whatsappUrlHotelDemo: `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_DEMO_MSG}`,
  ciiu: [
    { code: '6201', desc: 'Desarrollo de sistemas informáticos' },
    { code: '6312', desc: 'Portales web' },
    { code: '7310', desc: 'Publicidad' },
    { code: '4791', desc: 'Comercio al por menor por Internet' },
  ],
  legalDisclaimer:
    'HOT COMPANY es una plataforma digital de intermediación. El acuerdo, tarifas y pago se realizan directamente entre el usuario y el prestador de servicios independiente, sin intermediación financiera por parte de la plataforma.',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Workers & Hoteles', href: `#${WORKER_HOTEL_ID}` },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Contacto', href: '#contacto' },
];

export interface AppStoreLink {
  id: 'appstore' | 'googleplay' | 'appgallery';
  eyebrow: string;
  name: string;
  platform: string;
  href: string;
  ariaLabel: string;
}

export const APP_STORES: AppStoreLink[] = [
  {
    id: 'appstore',
    eyebrow: 'Download on the',
    name: 'App Store',
    platform: 'iOS',
    href: 'https://www.apple.com/app-store/',
    ariaLabel: 'Descargar en App Store',
  },
  {
    id: 'googleplay',
    eyebrow: 'GET IT ON',
    name: 'Google Play',
    platform: 'Android',
    href: 'https://play.google.com/store',
    ariaLabel: 'Descargar en Google Play',
  },
  {
    id: 'appgallery',
    eyebrow: 'AVAILABLE ON',
    name: 'AppGallery',
    platform: 'Huawei',
    href: 'https://appgallery.huawei.com/',
    ariaLabel: 'Descargar en Huawei AppGallery',
  },
];

export const HERO_CONTENT = {
  // TODO: aprobación del equipo
  tag: 'Plataforma privada · Red verificada',
  titleHighlight: 'Conectamos personas,',
  titleRest: 'generamos oportunidades.',
  // TODO: confirmar formulación de validación de identidad y entorno privado con el equipo técnico/legal.
  subtitle:
    'Una plataforma privada que integra acompañamiento profesional y hoteles aliados verificados en un entorno seguro, discreto y organizado.',
  ctaWorker: 'Soy Worker',
  ctaWorkerHref: '/registro?tipo=worker',
  ctaWorkerUrl: `https://wa.me/573126611763?text=${WHATSAPP_WORKER_MSG}`,
  ctaHotel: 'Soy Hotel',
  ctaHotelHref: '/registro?tipo=hotel',
  ctaHotelUrl: `https://wa.me/573126611763?text=${WHATSAPP_HOTEL_MSG}`,
  // TODO: aprobación del equipo
  badge: 'Perfiles verificados · Hoteles aliados · Entorno seguro',
};

export interface HeroVideoOption {
  id: string;
  name: string;
  mp4: string;
  webm?: string;
  poster?: string;
  /** 'brand' applies sepia/hue-rotate + mix-blend-color tint layer (default). 'none' skips color grading. */
  tint?: 'brand' | 'none';
}

export const HERO_VIDEOS: HeroVideoOption[] = [
  {
    id: 'hc1',
    name: 'Hot Company (Principal)',
    mp4: '/videos/hero-hc1.mp4',
    poster: '/videos/hero-hc1-poster.webp',
    tint: 'none',
  },
];

export interface CarouselSlideData {
  id: string;
  src: string;
  alt: string;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
}

export const CAROUSEL_SLIDES: CarouselSlideData[] = [
  {
    id: 'identidad-verificada',
    src: '/images/carousel/hero-slide-1.webp',
    alt: 'Identidad Verificada con KYC y prueba de vida en Hot Company',
    emoji: '🛡️',
    title: 'Identidad Verificada',
    subtitle: 'KYC + Prueba de vida',
    description: 'KYC + Prueba de vida para una comunidad privada y segura.',
  },
  {
    id: 'hotel-aliado',
    src: '/images/carousel/hero-slide-2.webp',
    alt: 'Hotel Aliado con reserva por franjas horarias en Hot Company',
    emoji: '🏨',
    title: 'Hotel Aliado',
    subtitle: 'Reserva por franjas horarias',
    description: 'Reserva por franjas horarias en establecimientos verificados.',
  },
  {
    id: 'pago-digital',
    src: '/images/carousel/hero-slide-3.webp',
    alt: 'Pago Digital sin efectivo y directo a Nequi en Hot Company',
    emoji: '💸',
    title: 'Pago Digital',
    subtitle: 'Cero efectivo · Directo a Nequi',
    description: 'Cero efectivo · Directo a Nequi sin intermediarios.',
  },
  {
    id: 'control-total',
    src: '/images/carousel/hero-slide-4.webp',
    alt: 'Control Total para definir tu precio y horario en Hot Company',
    emoji: '🎛️',
    title: 'Control Total',
    subtitle: 'Tú pones tu precio y horario',
    description: 'Tú pones tu precio y horario con autonomía total.',
  },
];

// TODO: Revisar y aprobar los copys de cada servicio con el cliente
export const SERVICES: ServiceCard[] = [
  {
    id: 'tech',
    number: '01',
    ciiu: 'CIIU 6201',
    size: 'large',
    title: 'Ecosistema Tecnológico',
    tagline: 'Apps móviles y panel web',
    description:
      'Desarrollamos la infraestructura tecnológica de la plataforma: app móvil para iOS y Android con mapa interactivo y catálogo interno, y un panel de control para administrar solicitudes en tiempo real.',
    tags: ['App iOS y Android', 'Mapa interactivo', 'Panel de control'],
  },
  {
    id: 'platforms',
    number: '02',
    ciiu: 'CIIU 6312',
    size: 'wide',
    title: 'Red Privada y Verificación',
    tagline: 'Comunidad exclusiva y filtrada',
    // TODO: confirmar validación de perfiles y entorno privado con el equipo técnico/legal.
    description:
      'Conectamos usuarios con prestadores independientes mediante validación digital de identidad, agenda organizada y total confidencialidad. Acuerdo y pago directos entre las partes.',
    tags: ['Identidad validada', 'Agenda organizada', 'Discreción total'],
  },
  {
    id: 'marketing',
    number: '03',
    ciiu: 'CIIU 7310',
    size: 'medium',
    title: 'Infraestructura de Hospedaje',
    tagline: 'Hoteles aliados certificados',
    description:
      'Posicionamos a establecimientos aliados dentro de la app con prioridad geográfica y exclusividad de zona, canalizando reservas internas para optimizar habitaciones disponibles.',
    tags: ['Hoteles aliados', 'Exclusividad de zona', 'Reservas internas'],
  },
  {
    id: 'ecommerce',
    number: '04',
    ciiu: 'CIIU 4791',
    size: 'medium',
    title: 'Gestión y Acuerdos Directos',
    tagline: 'Autonomía y coordinación ágil',
    description:
      'Facilitamos la consulta de disponibilidad y la coordinación de solicitudes en tiempo real con total autonomía, sin intermediación financiera en los acuerdos de las partes.',
    tags: ['Acuerdo directo', 'Disponibilidad real', 'Sin intermediación'],
  },
];

export const MARQUEE_ITEMS = [
  { label: 'Únete a nuestra red en crecimiento', icon: 'Users' },
  { label: 'Registro 100% gratuito y sin compromiso', icon: 'BadgeCheck' },
  { label: 'Conecta con hoteles y prestadores verificados', icon: 'ShieldCheck' },
  { label: 'Sé parte desde el primer día', icon: 'Sparkles' },
  { label: 'Gestiona tu tiempo con respaldo real', icon: 'Clock' },
  { label: 'Acceso anticipado a la app HotCompany', icon: 'Smartphone' },
];

export const HOW_IT_WORKS_CONTENT = {
  tagline: 'PROCESO TRANSPARENTE',
  title: 'Cómo Funciona la Plataforma',
  subtitle:
    'Un modelo ágil y organizado que conecta usuarios, prestadores independientes y hoteles aliados con total autonomía y discreción.',
  steps: [
    {
      step: '01',
      title: 'Registro y verificación',
      // TODO: confirmar proceso real de validación de identidad con el equipo técnico/legal.
      description:
        'Crea tu perfil según tu rol en la comunidad privada. Implementamos un protocolo de validación de identidad digital para garantizar que interactúas en un entorno seguro y confiable.',
      highlight: 'Validación de identidad digital.',
    },
    {
      step: '02',
      title: 'Acceso privado y gestión',
      // TODO: aprobación del equipo
      description:
        'Ingresa al ecosistema de la app para publicar tu disponibilidad o explorar perfiles verificados. Administra tu agenda organizada, tarifas e interacciones con total confidencialidad.',
      highlight: 'Agenda y tarifas centralizadas.',
    },
    {
      step: '03',
      title: 'Conexión y encuentro seguro',
      description:
        'Coordina tus experiencias sociales y de acompañamiento con tranquilidad. El sistema prioriza automáticamente la reserva interna en los hoteles aliados y hospedajes certificados más cercanos.',
      highlight: 'Hoteles aliados certificados.',
    },
  ] as HowItWorksStep[],
};

export const CONTACT_CONTENT = {
  tagline: 'RED PRIVADA',
  title: 'Únete a Nuestra Red',
  subtitle:
    'Si buscas gestionar tu tiempo con respaldo, acceder a experiencias confiables o vincular tu hotel aliado, contáctanos hoy mismo.',
  whatsappLabel: 'Atención para Workers, Usuarios y Hoteles',
  // TODO: si el equipo confirma un tiempo real, se agrega.
  whatsappNote: 'Te asesoramos de inmediato por WhatsApp o correo.',
};

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  type: 'hotel' | 'worker';
}

export const TESTIMONIALS_CONTENT = {
  tagline: 'LO QUE DICEN',
  title: 'Historias de Nuestra Red',
  subtitle:
    'Hoteles aliados y prestadores independientes que ya confían en una coordinación clara, verificada y sin intermediarios.',
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Desde que nos sumamos a la red, simplificamos la gestión de personal temporal sin perder el control de calidad que nuestros huéspedes esperan.',
    name: 'M.H.',
    role: 'Gerente de Operaciones',
    initials: 'MH',
    type: 'hotel',
  },
  {
    quote:
      'La verificación previa de los prestadores nos da la tranquilidad que necesitábamos para abrir las puertas a personal externo.',
    name: 'J.P.',
    role: 'Director de Hotel',
    initials: 'JP',
    type: 'hotel',
  },
  {
    quote:
      'Es un canal directo y confiable, sin los dolores de cabeza de coordinar con intermediarios externos.',
    name: 'A.R.',
    role: 'Administradora',
    initials: 'AR',
    type: 'hotel',
  },
  {
    quote:
      'Encontrar oportunidades reales con hoteles verificados me dio la estabilidad que buscaba en mi trabajo independiente.',
    name: 'C.G.',
    role: 'Worker',
    initials: 'CG',
    type: 'worker',
  },
  {
    quote:
      'El proceso de registro fue simple y rápido. En poco tiempo ya estaba conectada con mi primera oportunidad.',
    name: 'L.M.',
    role: 'Worker',
    initials: 'LM',
    type: 'worker',
  },
  {
    quote:
      'Me gusta que todo quede claro desde el principio: condiciones, pagos y respaldo. Se siente una plataforma seria.',
    name: 'D.S.',
    role: 'Worker',
    initials: 'DS',
    type: 'worker',
  },
];

export interface RoleSectionPoint {
  title: string;
  description: string;
  icon: 'ShieldCheck' | 'Building2' | 'Wallet' | 'SlidersHorizontal' | 'Clock' | 'UserCheck' | 'CreditCard' | 'Scale';
}

export interface RoleSectionContent {
  id: 'workers' | 'hoteles';
  badge: string;
  titleHighlight: string;
  titleRest: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  notice?: string;
  points: RoleSectionPoint[];
}

export const WORKERS_SECTION_CONTENT: RoleSectionContent = {
  id: 'workers',
  badge: 'PROGRAMA FUNDADORAS',
  titleHighlight: 'Tú pones el precio.',
  titleRest: 'Nadie se queda con lo tuyo.',
  subtitle:
    'Opera con autonomía, privacidad y respaldo tecnológico dentro de una comunidad filtrada desde el primer día.',
  ctaLabel: 'Registrarme como Worker',
  ctaHref: '/registro?tipo=worker',
  notice:
    '+18 · Plataforma dirigida exclusivamente a personas mayores de edad que ya ejercen de forma independiente.',
  points: [
    {
      icon: 'ShieldCheck',
      title: 'Clientes verificados con KYC',
      description: 'Validación digital de identidad previa para filtrar solicitudes antes de conectar.',
    },
    {
      icon: 'Building2',
      title: 'Encuentros en hoteles aliados',
      description: 'Espacios certificados y discretos integrados directamente dentro del flujo de la app.',
    },
    {
      icon: 'Wallet',
      title: 'Cero efectivo · Directo a Nequi',
      description: 'Acuerdos digitales claros y transferencia directa sin manejo riesgoso de efectivo.',
    },
    {
      icon: 'SlidersHorizontal',
      title: 'Control total',
      description: 'Tú defines tus tarifas, disponibilidad, horarios y con quién deseas conectar.',
    },
  ],
};

export const HOTELS_SECTION_CONTENT: RoleSectionContent = {
  id: 'hoteles',
  badge: 'CUPOS LIMITADOS POR ZONA',
  titleHighlight: 'Cada hora vacía es dinero perdido.',
  titleRest: 'Véndela por franjas.',
  subtitle:
    'Convierte habitaciones ociosas entre jornadas en ingresos recurrentes con demanda precalificada y reservas automatizadas.',
  ctaLabel: 'Postular mi Hotel Aliado',
  ctaHref: '/registro?tipo=hotel',
  points: [
    {
      icon: 'Clock',
      title: 'Venta por bloques horarios',
      description: 'Maximiza la rotación diaria monetizando franjas de baja ocupación sin afectar tu tarifa nocturna.',
    },
    {
      icon: 'UserCheck',
      title: 'Huéspedes verificados',
      description: 'Acceso exclusivo a usuarios y prestadores previamente autenticados en la plataforma.',
    },
    {
      icon: 'CreditCard',
      title: 'Pagos digitales en la app',
      description: 'Conciliación transparente, reservas confirmadas al instante y control operativo en tiempo real.',
    },
    {
      icon: 'Scale',
      title: 'Cumplimiento Ley 1336',
      description: 'Operación alineada con protocolos normativos, registro obligatorio y estándares de prevención.',
    },
  ],
};

export interface OrbitImage {
  id: string;
  role: 'worker' | 'hotel';
  src: string;
  alt: string;
  label: string;
}

export const ORBIT_IMAGES: OrbitImage[] = [
  {
    id: 'Worker1',
    role: 'worker',
    src: Worker1Img,
    alt: 'Prestadora independiente en entorno privado junto a ventana iluminada',
    label: 'Autonomía y agenda privada',
  },
  {
    id: 'Hotel1',
    role: 'hotel',
    src: Hotel1Img,
    alt: 'Corredor de hotel aliado de lujo con iluminación cálida y discreta',
    label: 'Encuentros en hoteles aliados',
  },
  {
    id: 'Worker2',
    role: 'worker',
    src: Worker2Img,
    alt: 'Perfil verificado con estética elegante y reserva de identidad',
    label: 'Discreción e identidad cuidada',
  },
  {
    id: 'Hotel2',
    role: 'hotel',
    src: Hotel2Img,
    alt: 'Suite panorámica de hotel aliado disponible para reserva por franjas',
    label: 'Habitaciones por franjas',
  },
  {
    id: 'Worker3',
    role: 'worker',
    src: Worker3Img,
    alt: 'Encuentro profesional coordinado en entorno exclusivo',
    label: 'Conexiones verificadas KYC',
  },
  {
    id: 'Hotel3',
    role: 'hotel',
    src: Hotel3Img,
    alt: 'Habitación boutique con iluminación ambiental y jacuzzi en hotel aliado',
    label: 'Espacios certificados',
  },
  {
    id: 'Worker4',
    role: 'worker',
    src: Worker4Img,
    alt: 'Prestadora gestionando su agenda privada desde suite con vista nocturna',
    label: 'Tú defines tus tarifas',
  },
  {
    id: 'Hotel4',
    role: 'hotel',
    src: Hotel4Img,
    alt: 'Suite moderna con diseño minimalista y gestión digital de reservas',
    label: 'Reservas digitales al instante',
  },
  {
    id: 'Worker5',
    role: 'worker',
    src: Worker5Img,
    alt: 'Experiencia privada bajo estándares de seguridad y confidencialidad',
    label: 'Respaldo y entorno filtrado',
  },
  {
    id: 'Hotel5',
    role: 'hotel',
    src: Hotel5Img,
    alt: 'Habitación confortable preparada para alta rotación diaria en hotel aliado',
    label: 'Alta rotación sin efectivo',
  },
];

export const FOOTER_LINKS = {
  plataforma: [
    { label: 'Workers & Hoteles', href: `#${WORKER_HOTEL_ID}` },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Cómo funciona', href: '#como-funciona' },
    { label: 'Contacto', href: '#contacto' },
  ],
  legal: [
    { label: 'Política de Privacidad', href: '/privacidad' },
    { label: 'Términos y Condiciones', href: '/terminos' },
  ],
};
