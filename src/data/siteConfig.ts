export type {
  PortfolioWorkCategory,
  PortfolioCategory,
  AspectRatioFormat,
  PortfolioMediaType,
  PortfolioProject,
} from './portfolioProjects';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
} from './portfolioProjects';

export type ServiceIconName =
  | 'target'
  | 'calendar-days'
  | 'chart-no-axes-combined'
  | 'video'
  | 'palette'
  | 'chart-no-axes-column';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  focusTag: string;
  icon: ServiceIconName;
}

export interface PackageItem {
  id: string;
  number: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  excludedFeatures?: string[];
  ctaLabel: string;
  whatsappMessage: string;
  isPopular?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  id: 'instagram' | 'tiktok';
  label: string;
  url: string;
  handlePlaceholder: string;
}

export interface BrandLogoItem {
  id: string;
  /** Nombre de la marca o proyecto */
  name: string;
  /** Ruta de la imagen o archivo del logo (SVG, PNG, WebP) */
  logoSrc: string;
  /** Texto alternativo accesible */
  alt: string;
  /** Enlace opcional al sitio o proyecto de la marca */
  href?: string;
  /** Indicador de recurso provisional para fácil identificación */
  isPlaceholder?: boolean;
}

const WHATSAPP_PHONE = '51934847047';
const BASE_WA_LINK = 'https://wa.link/kyt21v';

export function getWhatsAppPackageUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}

export const SITE_CONFIG = {
  brand: {
    name: 'FERCMKT',
    shortDescriptor: 'MARKETING & CONTENT',
    fullDescriptor: 'MARKETING & CONTENT STRATEGIST',
    positioningStatement:
      'Ayudo a negocios a fortalecer su presencia digital mediante estrategia de marketing, gestión de redes sociales, publicidad y producción audiovisual.',
  },

  contact: {
    whatsappUrl: BASE_WA_LINK,
    whatsappPhone: WHATSAPP_PHONE,
    availabilityLabel: 'Trato directo · Atención personalizada',
  },

  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/fercmkt/',
      handlePlaceholder: '@fercmkt',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      url: 'https://www.tiktok.com/@fercmkt',
      handlePlaceholder: '@fercmkt',
    },
  ] as SocialLink[],

  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Paquetes', href: '#paquetes' },
    { label: 'Contacto', href: '#contacto' },
  ],

  hero: {
    kicker: 'MARKETING DIGITAL · CONTENIDO · ESTRATEGIA',
    headlinePrefix: 'Tu marca necesita más que contenido. ',
    headlineHighlight: 'Necesita estrategia.',
    headlineSuffix: '',
    description:
      'Integro marketing, contenido y publicidad para ayudar a los negocios a fortalecer su presencia digital.',
    primaryCta: {
      label: 'HABLEMOS DE TU NEGOCIO',
      href: BASE_WA_LINK,
    },
    secondaryCta: {
      label: 'CONOCER MIS SERVICIOS',
      href: '#servicios',
    },
    heroImage: {
      src: '/assets/aistudio/Sin_t_tulo-1_d86544f1.png',
      alt: 'FERCMKT — Marketing & Content Strategist',
      badgeText: 'Trato directo conmigo',
    },
    pillars: ['ESTRATEGIA', 'CREATIVIDAD', 'EJECUCIÓN'],
  },

  /**
   * SECCIÓN DE MARCAS Y PROYECTOS
   * Estructura centralizada de logos individuales extraídos en alta calidad.
   * Cada elemento permite configurar `logoSrc`, `name`, `alt` y `href` opcional.
   */
  brandsSection: {
    kicker: 'MARCAS Y PROYECTOS',
    subtitle: 'Experiencia en distintos negocios.',
    items: [
      {
        id: 'sozey-motos',
        name: 'SOZEY MOTOS',
        logoSrc: '/assets/fer/brands/sozey-motos-clean.png',
        alt: 'Logo de SOZEY MOTOS — Motos y Repuestos',
      },
      {
        id: 'stone-rock-bar',
        name: 'Stone Rock Bar',
        logoSrc: '/assets/fer/brands/stone-rock-bar-clean.png',
        alt: 'Logo de Stone Rock Bar',
      },
      {
        id: 'sumayo-esports',
        name: 'SUMAYO E-SPORTS',
        logoSrc: '/assets/fer/brands/sumayo-esports-clean.png',
        alt: 'Logo de SUMAYO E-SPORTS',
      },
      {
        id: 'ja-travel',
        name: 'JA Travel and Tourism',
        logoSrc: '/assets/fer/brands/ja-travel-clean.png',
        alt: 'Logo de JA Travel and Tourism',
      },
      {
        id: 'gm-ingenieros',
        name: 'G&M Ingenieros',
        logoSrc: '/assets/fer/brands/gm-ingenieros-clean.png',
        alt: 'Logo de G&M Ingenieros',
      },
      {
        id: 'eben-ezer-optica',
        name: 'Eben-Ezer Óptica',
        logoSrc: '/assets/fer/brands/eben-ezer-optica-clean.png',
        alt: 'Logo de Eben-Ezer Óptica y Refracción',
      },
      {
        id: 'restobar-el-dorado',
        name: 'RestoBar El Dorado',
        logoSrc: '/assets/fer/brands/restobar-el-dorado-clean.png',
        alt: 'Logo de RestoBar El Dorado',
      },
      {
        id: 'el-jibarito',
        name: 'El Jibarito',
        logoSrc: '/assets/fer/brands/el-jibarito-clean.png',
        alt: 'Logo de El Jibarito — Tu rincón favorito',
      },
      {
        id: 'showgol',
        name: 'Showgol',
        logoSrc: '/assets/fer/brands/showgol-clean.png',
        alt: 'Logo de Showgol',
      },
      {
        id: 'winstar',
        name: 'Winstar',
        logoSrc: '/assets/fer/brands/winstar-clean.png',
        alt: 'Logo de Winstar',
      },
      {
        id: 'matizados-danny',
        name: 'Matizados Danny',
        logoSrc: '/assets/fer/brands/matizados-danny-clean.png',
        alt: 'Logo de Matizados Danny — Paint & Wall Treatments',
      },
      {
        id: 'soltronix-peru',
        name: 'Soltronix Perú',
        logoSrc: '/assets/fer/brands/soltronix-peru-clean.png',
        alt: 'Logo de Soltronix Perú — Solar Energy is the Future',
      },
      {
        id: 'sumatel',
        name: 'Sumatel',
        logoSrc: '/assets/fer/brands/sumatel-clean.png',
        alt: 'Logo de Sumatel — Internet 100% Fibra óptica',
      },
    ] as BrandLogoItem[],
  },

  servicesSection: {
    kicker: 'QUÉ PUEDO HACER POR TU MARCA',
    title: 'Marketing y contenido para crecer con intención.',
    subtitle:
      'Seis áreas complementarias para conectar la estrategia, la creatividad y la ejecución de marketing de tu negocio.',
    items: [
      {
        number: '01',
        title: 'Estrategia de marketing y contenido',
        description:
          'Planificación, definición de objetivos y dirección estratégica para desarrollar contenido y acciones de marketing alineadas con cada negocio.',
        focusTag: 'Planificación · Objetivos · Estrategia',
        icon: 'target',
      },
      {
        number: '02',
        title: 'Gestión de redes sociales',
        description:
          'Organización de calendarios, redacción de copys, planificación de publicaciones y gestión de contenido para mantener activa la presencia digital de una marca.',
        focusTag: 'Calendario · Publicaciones · Gestión digital',
        icon: 'calendar-days',
      },
      {
        number: '03',
        title: 'Publicidad digital',
        description:
          'Configuración, segmentación, gestión y optimización de campañas en Meta Ads, de acuerdo con los objetivos comerciales del negocio.',
        focusTag: 'Meta Ads · Segmentación · Optimización',
        icon: 'chart-no-axes-combined',
      },
      {
        number: '04',
        title: 'Producción audiovisual',
        description:
          'Conceptualización, grabación, fotografía y edición de videos para marcas, productos, redes sociales y campañas publicitarias.',
        focusTag: 'Grabación · Fotografía · Edición',
        icon: 'video',
      },
      {
        number: '05',
        title: 'Diseño gráfico',
        description:
          'Creación de publicaciones, piezas promocionales y recursos gráficos para comunicar visualmente una marca en sus canales digitales.',
        focusTag: 'Diseño · Creatividades · Piezas gráficas',
        icon: 'palette',
      },
      {
        number: '06',
        title: 'Análisis y reportes',
        description:
          'Seguimiento de métricas, evaluación del rendimiento del contenido y las campañas, y elaboración de reportes para identificar oportunidades de mejora.',
        focusTag: 'Métricas · Rendimiento · Reportes',
        icon: 'chart-no-axes-column',
      },
    ] as ServiceItem[],
  },

  aboutSection: {
    kicker: 'SOBRE MÍ',
    title: 'Estrategia para pensar. Creatividad para ejecutar.',
    paragraphs: [
      'Soy freelancer de marketing digital y contenido. Combino estrategia, gestión de redes sociales, publicidad digital y producción audiovisual para ayudar a los negocios a fortalecer su presencia digital.',
    ],
    image: {
      src: '/assets/aistudio/IMG_8319_d5985558.JPG',
      alt: 'FERCMKT trabajando en estrategia de marketing digital y contenido desde su laptop',
    },
    pillars: [
      {
        label: 'ESTRATEGIA',
        description: 'Planifico con objetivos comerciales claros.',
      },
      {
        label: 'CREATIVIDAD',
        description: 'Transformo ideas en contenido relevante.',
      },
      {
        label: 'EJECUCIÓN',
        description: 'Llevo la estrategia a la práctica.',
      },
    ],
  },

  portfolioSection: {
    kicker: 'PORTAFOLIO',
    title: 'Trabajo real. Ideas en acción.',
    description:
      'Una selección de proyectos de marketing, estrategia y contenido desarrollados para distintas marcas y negocios.',
    categories: PORTFOLIO_CATEGORIES,
    projects: PORTFOLIO_PROJECTS,
  },

  packagesSection: {
    kicker: 'PAQUETES MENSUALES',
    title: 'Encuentra el plan para tu negocio.',
    description:
      'Soluciones mensuales de marketing y contenido para negocios que buscan una presencia digital más constante y profesional.',
    items: [
      {
        id: 'start',
        number: '01',
        name: 'START',
        price: 'S/ 750',
        period: '/ mes',
        description:
          'Para negocios que buscan mantener una presencia digital activa, organizada y constante.',
        features: [
          '4 videos mensuales.',
          '2 diseños gráficos para redes sociales.',
          'Planificación estratégica de contenidos.',
          'Redacción de copys.',
          'Grabación y edición audiovisual.',
          'Programación y publicación de contenidos.',
          'Gestión y respuesta a comentarios.',
          'Gestión de campañas publicitarias en Meta Ads.',
          '1 informe trimestral de resultados.',
          'Hasta 2 visitas presenciales al mes.',
        ],
        ctaLabel: 'CONSULTAR START',
        whatsappMessage:
          'Hola, estoy interesado en el paquete START de FERCMKT, de S/750 mensuales. Me gustaría conocer más detalles.',
      },
      {
        id: 'pro',
        number: '02',
        name: 'PRO',
        price: 'S/ 1,000',
        period: '/ mes',
        description:
          'Para negocios que necesitan mayor continuidad de contenido y una gestión más activa de su presencia digital.',
        features: [
          '6 videos mensuales.',
          '3 diseños gráficos para redes sociales.',
          '6 miniaturas personalizadas.',
          'Planificación estratégica de contenidos.',
          'Redacción de copys.',
          'Grabación y edición audiovisual.',
          'Programación y publicación de contenidos.',
          'Gestión de historias y optimización del perfil.',
          'Gestión y respuesta a comentarios.',
          'Gestión de campañas publicitarias en Meta Ads.',
          '1 informe mensual de resultados.',
          'Hasta 2 visitas presenciales al mes.',
        ],
        ctaLabel: 'CONSULTAR PRO',
        isPopular: true,
        whatsappMessage:
          'Hola, estoy interesado en el paquete PRO de FERCMKT, de S/1,000 mensuales. Me gustaría conocer más detalles.',
      },
      {
        id: 'premium',
        number: '03',
        name: 'PREMIUM',
        price: 'S/ 1,250',
        period: '/ mes',
        description:
          'Para negocios que necesitan un mayor volumen de contenido y un acompañamiento más completo para su marca.',
        features: [
          '8 videos mensuales.',
          '4 diseños gráficos para redes sociales.',
          '8 miniaturas personalizadas.',
          'Planificación estratégica de contenidos.',
          'Análisis de competencia y oportunidades.',
          'Redacción de copys.',
          'Grabación y edición audiovisual.',
          'Programación y publicación de contenidos.',
          'Gestión de historias y optimización del perfil.',
          'Gestión y respuesta a comentarios.',
          'Gestión de campañas publicitarias en Meta Ads.',
          '1 informe mensual de resultados.',
          'Hasta 3 visitas presenciales al mes.',
        ],
        ctaLabel: 'CONSULTAR PREMIUM',
        whatsappMessage:
          'Hola, estoy interesado en el paquete PREMIUM de FERCMKT, de S/1,250 mensuales. Me gustaría conocer más detalles.',
      },
    ] as PackageItem[],
    entryPackage: {
      kicker: '¿ESTÁS EMPEZANDO?',
      intro:
        'También tenemos una opción para negocios que quieren comenzar a trabajar su presencia digital.',
      badgeLabel: 'Opción de entrada',
      item: {
        id: 'impulso',
        number: '00',
        name: 'IMPULSO',
        price: 'S/ 500',
        period: '/ mes',
        description:
          'Para negocios que quieren comenzar a generar contenido y construir una presencia digital constante.',
        features: [
          '3 videos mensuales.',
          '1 diseño gráfico para redes sociales.',
          'Planificación estratégica de contenidos.',
          'Guionización de videos.',
          'Grabación y edición audiovisual.',
          'Programación y publicación de contenidos.',
          'Gestión y respuesta a comentarios.',
          'Hasta 1 visita presencial al mes.',
        ],
        excludedFeatures: [
          'Gestión de campañas de Meta Ads.',
          'Presupuesto de inversión publicitaria.',
          'Gestión de mensajes privados.',
          'Informes trimestrales.',
        ],
        ctaLabel: 'CONSULTAR IMPULSO',
        whatsappMessage:
          'Hola, estoy interesado en el paquete IMPULSO de FERCMKT, de S/500 mensuales. Me gustaría conocer más detalles.',
      } as PackageItem,
    },
    conditions: [
      'La contratación inicial es por 3 meses.',
      'Las visitas presenciales se coordinan previamente.',
      'Las reuniones virtuales no descuentan visitas presenciales.',
      'Las visitas no utilizadas no son acumulables ni transferibles.',
      'Las visitas adicionales se cotizan por separado y requieren aprobación del cliente.',
      'La inversión publicitaria de Meta Ads no está incluida en el precio del servicio y es asumida por el cliente.',
    ],
  },

  faqSection: {
    kicker: 'PREGUNTAS FRECUENTES',
    title: 'Resolvamos algunas dudas.',
    items: [
      {
        id: 'faq-1',
        question: '¿Qué paquete es el más adecuado para mi negocio?',
        answer:
          'Depende de tus objetivos, de la cantidad de contenido que necesitas y del nivel de acompañamiento que buscas. Podemos conversar para identificar la opción más adecuada.',
      },
      {
        id: 'faq-2',
        question: '¿Puedo solicitar una propuesta personalizada?',
        answer:
          'Sí. Si tus necesidades no encajan exactamente en los paquetes, podemos conversar sobre el alcance del proyecto.',
      },
      {
        id: 'faq-3',
        question: '¿Los paquetes incluyen grabación?',
        answer:
          'Los paquetes contemplan distintas modalidades de producción. Revisa las características de cada opción para conocer el alcance general y consulta por WhatsApp si necesitas más detalles.',
      },
      {
        id: 'faq-4',
        question: '¿La inversión publicitaria está incluida?',
        answer:
          'La inversión en anuncios y los honorarios por gestión son conceptos diferentes. Consulta las condiciones de tu propuesta para conocer qué está incluido.',
      },
      {
        id: 'faq-5',
        question: '¿Cómo puedo contratar un paquete?',
        answer:
          'Selecciona el paquete que te interesa y escríbeme por WhatsApp para coordinar los siguientes pasos.',
      },
    ] as FaqItem[],
  },

  contactSection: {
    kicker: '¿TRABAJAMOS JUNTOS?',
    title: 'Tu próximo proyecto puede empezar aquí.',
    description:
      'Cuéntame qué necesita tu negocio y conversemos sobre cómo puedo ayudarte.',
    buttonLabel: 'HABLEMOS POR WHATSAPP',
    whatsappUrl: BASE_WA_LINK,
  },
};
