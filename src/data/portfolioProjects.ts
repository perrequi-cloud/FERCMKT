export type PortfolioWorkCategory =
  | 'Producción audiovisual'
  | 'Estrategia y contenido'
  | 'Publicidad digital';

export type PortfolioCategory = 'Todos' | PortfolioWorkCategory;

export type AspectRatioFormat = '9:16' | '16:9';

export type PortfolioMediaType = 'video' | 'image';

export interface PortfolioResultMetric {
  /** Valor principal de la métrica (ej. '1,5 millones') */
  value: string;
  /** Etiqueta descriptiva del indicador (ej. 'de visualizaciones.') */
  label: string;
  /** Frase completa del indicador */
  fullText: string;
  /** Si es true, se muestra destacado en la fila principal */
  featured?: boolean;
}

/**
 * Estructura centralizada para los 4 proyectos estratégicos del portafolio de FER.
 * Diseñada para actualizar videos, portadas o resultados individualmente sin tocar los componentes.
 * Los campos vacíos ('', []) u opcionales no se muestran en la interfaz hasta que tengan contenido.
 */
export interface PortfolioProject {
  /** Identificador único del proyecto */
  id: string;
  /** Número de orden visible ('01' a '04') */
  number: string;
  /** Nombre o título del proyecto */
  title: string;
  /** Nombre del cliente o marca (opcional; dejar '' si no está especificado) */
  client?: string;
  /** Categorías del proyecto. La primera categoría actúa como categoría principal */
  categories: PortfolioWorkCategory[];
  /** Descripción breve para la tarjeta del portafolio */
  shortDescription: string;
  /** Descripción del trabajo para la ventana de detalle */
  description: string;
  /** Objetivo del proyecto */
  objective: string;
  /** Actividades realizadas ("Qué hice en el proyecto" / "Mi participación") */
  myRole: string | string[];
  /** Dato destacado opcional para mostrar en la tarjeta (ej. alcance orgánico o hito verificable) */
  highlightNote?: string;
  /** Ruta de la miniatura o imagen de portada */
  thumbnail: string;
  /** Posición opcional de recorte para la miniatura en la tarjeta (ej. 'object-[center_36%]') */
  thumbnailObjectPosition?: string;
  /** Tipo de recurso principal ('video' | 'image') */
  mediaType: PortfolioMediaType;
  /** Ruta del video o imagen principal que se reproduce en la ventana de detalle */
  mediaUrl?: string;
  /** Formato audiovisual ('9:16' vertical o '16:9' horizontal) */
  format?: AspectRatioFormat;
  /** Etiqueta personalizada para el formato (ej. 'Reel vertical 9:16') */
  formatLabel?: string;
  /** Fecha de publicación o periodo de campaña opcional (ej. '22 de julio de 2025') */
  publishedDate?: string;
  /** Etiqueta personalizada para la fecha o periodo (por defecto 'Fecha de publicación') */
  publishedDateLabel?: string;
  /** Resultados verificables (solo se muestran en el modal si existen datos reales) */
  results?: string | string[];
  /** Nota aclaratoria del bloque de resultados (ej. alcance orgánico vs campaña pagada) */
  resultsContextNote?: string;
  /** Métricas estructuradas para destacar indicadores principales y secundarios */
  resultMetrics?: PortfolioResultMetric[];
  /** Enlace opcional a la publicación original en redes sociales */
  externalUrl?: string;
  /** Año de realización (opcional) */
  year?: string;
}

/**
 * Filtros sincronizados con las categorías reales de los 3 proyectos seleccionados.
 */
export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'Todos',
  'Producción audiovisual',
  'Estrategia y contenido',
  'Publicidad digital',
];

/**
 * SELECCIÓN DE 3 PROYECTOS ESTRATÉGICOS — PORTAFOLIO FER
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    // PROYECTO 01 — Producción audiovisual (SHOWGOL.PERU)
    id: 'showgol-produccion-visual-producto',
    number: '01',
    title: 'Producción visual de producto',
    client: 'SHOWGOL.PERU',
    categories: ['Producción audiovisual'],
    shortDescription:
      'Desarrollo de una pieza audiovisual para destacar el diseño y los detalles de un balón de fútbol mediante iluminación controlada, planos de producto, textos en pantalla y musicalización.',
    description:
      'Desarrollo de una pieza audiovisual para destacar el diseño y los detalles de un balón de fútbol mediante iluminación controlada, planos de producto, textos en pantalla y musicalización.',
    objective:
      'Resaltar los atributos visuales del producto y construir una presentación atractiva, dinámica y de apariencia profesional para redes sociales.',
    myRole: [
      'Conceptualización visual y planificación de las tomas.',
      'Grabación de planos de detalle con iluminación controlada.',
      'Edición, composición visual y animación de textos.',
      'Selección y sincronización de música para reforzar el ritmo de la pieza.',
    ],
    highlightNote: '',
    thumbnail: '/assets/fer/portfolio-showgol-cover.jpg',
    mediaType: 'video',
    mediaUrl:
      '/assets/aistudio/SaveVid.Net_AQOQJ-JHaeGVWlBTy9WdMHuHJZWRw520D6eK7Y1yhWFnIZJ_rZLJ2k8bg23Eb6dnFvR5HreS4QTDPWkUZJ_Tpq-RV3YkaliF_Cw6Bik_0f442f43.mp4',
    format: '9:16',
    results: [],
    externalUrl: 'https://www.instagram.com/reel/DIhBhxyzfr3/',
    year: '',
  },
  {
    // PROYECTO 02 — Estrategia y contenido (SOZEY MOTOS)
    id: 'sozey-motos-alcance-organico',
    number: '02',
    title: 'Contenido orgánico de alto alcance',
    client: 'SOZEY MOTOS',
    categories: ['Estrategia y contenido'],
    shortDescription:
      'Desarrollo de contenido para redes sociales orientado a destacar los atributos de la TVS King con fibra Raptor Full Deportiva y captar la atención de la audiencia mediante una presentación dinámica del producto.',
    description:
      'Desarrollo de contenido para redes sociales orientado a destacar los atributos de la TVS King con fibra Raptor Full Deportiva y captar la atención de la audiencia mediante una presentación dinámica del producto.',
    objective:
      'Presentar visualmente las características y el diseño de la mototaxi para generar interés en el producto y ampliar la visibilidad orgánica de la marca en redes sociales.',
    myRole: [
      'Planificación estratégica y conceptualización de la idea creativa.',
      'Desarrollo del guion y definición de la estructura narrativa del reel.',
      'Dirección visual, planificación de tomas y grabación del producto.',
      'Edición audiovisual, selección musical, ritmo y composición visual.',
      'Adaptación y optimización de la pieza para su publicación en redes sociales.',
    ],
    highlightNote: '1,5 millones de visualizaciones · 1,1 millones de alcance orgánico',
    thumbnail: '/assets/fer/portfolio-sozey-organico-cover.jpg',
    mediaType: 'video',
    mediaUrl:
      '/assets/aistudio/FDownloader.net-4936896149868216-_1080p__71e9a9a1.mp4',
    format: '9:16',
    formatLabel: 'Reel vertical 9:16',
    publishedDate: '22 de julio de 2025',
    results: [
      '1,5 millones de visualizaciones.',
      '1,1 millones de alcance.',
      '13,6 mil interacciones.',
      '961 veces compartido.',
      '1,0 mil veces guardado.',
      '454,1 mil reproducciones de al menos 15 segundos.',
    ],
    resultsContextNote:
      'Resultados orgánicos de la publicación (Meta Business Suite) · Sin pauta publicitaria',
    resultMetrics: [
      {
        value: '1,5 millones',
        label: 'de visualizaciones.',
        fullText: '1,5 millones de visualizaciones.',
        featured: true,
      },
      {
        value: '1,1 millones',
        label: 'de alcance.',
        fullText: '1,1 millones de alcance.',
        featured: true,
      },
      {
        value: '13,6 mil',
        label: 'interacciones.',
        fullText: '13,6 mil interacciones.',
      },
      {
        value: '961',
        label: 'veces compartido.',
        fullText: '961 veces compartido.',
      },
      {
        value: '1,0 mil',
        label: 'veces guardado.',
        fullText: '1,0 mil veces guardado.',
      },
      {
        value: '454,1 mil',
        label: 'reproducciones de al menos 15 segundos.',
        fullText: '454,1 mil reproducciones de al menos 15 segundos.',
      },
    ],
    year: '',
  },
  {
    // PROYECTO 03 — Publicidad digital (STONE ROCK)
    id: 'stone-rock-publicidad-digital',
    number: '03',
    title: 'Campaña audiovisual y publicitaria',
    client: 'STONE ROCK',
    categories: ['Publicidad digital'],
    shortDescription:
      'Desarrollo integral de contenido audiovisual y publicidad digital para promocionar la experiencia musical de STONE ROCK. El proyecto combinó la conceptualización creativa, producción del video y gestión de una campaña en Meta Ads orientada a generar conversaciones con potenciales clientes.',
    description:
      'Desarrollo integral de contenido audiovisual y publicidad digital para promocionar la experiencia musical de STONE ROCK. El proyecto combinó la conceptualización creativa, producción del video y gestión de una campaña en Meta Ads orientada a generar conversaciones con potenciales clientes.',
    objective:
      'Comunicar la experiencia del local mediante contenido audiovisual atractivo y amplificar su difusión a través de una campaña publicitaria enfocada en iniciar conversaciones con personas interesadas.',
    myRole: [
      'Planificación y conceptualización de la propuesta creativa.',
      'Desarrollo de la idea y estructura del contenido audiovisual.',
      'Grabación, dirección visual y producción del video.',
      'Edición audiovisual, musicalización y adaptación de la pieza para redes sociales.',
      'Configuración, gestión y seguimiento de la campaña publicitaria en Meta Ads, orientada a generar conversaciones.',
    ],
    highlightNote: '85 conversaciones iniciadas · S/ 0.59 por conversación (Meta Ads)',
    thumbnail: '/assets/fer/portfolio-stonerock-cover.jpg',
    thumbnailObjectPosition: 'object-[center_36%]',
    mediaType: 'video',
    mediaUrl:
      '/assets/aistudio/FBDownloader.to-27472211579101034-_1080p__6b019099.mp4',
    format: '9:16',
    formatLabel: 'Video vertical 9:16',
    publishedDate: 'Del 7 al 12 de julio de 2026.',
    publishedDateLabel: 'Periodo de la campaña',
    results: [
      '85 conversaciones iniciadas.',
      'S/ 0.59 de costo por conversación.',
      'S/ 49.91 de inversión publicitaria.',
      '3,618 personas alcanzadas.',
      '6,824 impresiones.',
    ],
    resultsContextNote: 'Resultados de campaña · Meta Ads',
    resultMetrics: [
      {
        value: '85',
        label: 'conversaciones iniciadas.',
        fullText: '85 conversaciones iniciadas.',
        featured: true,
      },
      {
        value: 'S/ 0.59',
        label: 'de costo por conversación.',
        fullText: 'S/ 0.59 de costo por conversación.',
        featured: true,
      },
      {
        value: 'S/ 49.91',
        label: 'de inversión publicitaria.',
        fullText: 'S/ 49.91 de inversión publicitaria.',
      },
      {
        value: '3,618',
        label: 'personas alcanzadas.',
        fullText: '3,618 personas alcanzadas.',
      },
      {
        value: '6,824',
        label: 'impresiones.',
        fullText: '6,824 impresiones.',
      },
    ],
    year: '',
  },
];
