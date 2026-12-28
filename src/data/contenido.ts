/**
 * TODO EL TEXTO DE LA PÁGINA ESTÁ AQUÍ.
 * Para cambiar una frase, un precio, un video o un logo, edita solo este archivo.
 * Los videos e imágenes están en /public/media.
 */
const WHATSAPP = '51934847047';
export const wa = (mensaje: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

export const enlaces = {
  whatsapp: wa('Hola, Fer. Vi tu página y quiero conversar sobre mi negocio.'),
  propuesta: wa('Hola, Fer. Quiero recibir una propuesta para mi negocio.'),
  instagram: 'https://www.instagram.com/fercmkt/',
  tiktok: 'https://www.tiktok.com/@fercmkt',
  facebook: 'https://www.facebook.com/soyfercmkt',
};

export const menu = [
  { texto: 'Proyectos', href: '#proyectos' },
  { texto: 'Servicios', href: '#servicios' },
  { texto: 'Precio', href: '#precio' },
];

export const portada = {
  // Cada elemento es una línea del título. `lima` la pinta de verde.
  titulo: [
    { t: 'Hago que tu' },
    { t: 'contenido' },
    { t: 'te traiga' },
    { t: 'clientes.', lima: true },
  ],
  texto: 'Estrategia, videos y publicidad para tu negocio. Trabajas directo conmigo.',
  boton: 'Hablemos por WhatsApp',
  segundo: 'Ver mi trabajo',
};

export const resultados = [
  { valor: 1.5, decimales: 1, antes: '', despues: ' M', texto: 'visualizaciones orgánicas en un solo reel', marca: 'Sozey Motos' },
  { valor: 85, decimales: 0, antes: '', despues: '', texto: 'conversaciones iniciadas en 6 días', marca: 'Stone Rock Bar' },
  { valor: 0.59, decimales: 2, antes: 'S/', despues: '', texto: 'costó cada conversación en Meta Ads', marca: 'Stone Rock Bar' },
];

export interface Proyecto {
  id: string;
  marca: string;
  titulo: string;
  resumen: string;
  datos: string[];
  nota?: string;
}

/** Cada proyecto usa /media/<id>.webp, /media/<id>-corto.mp4 (sin sonido) y /media/<id>.mp4 (completo). */
export const proyectos: Proyecto[] = [
  {
    id: 'sozey',
    marca: 'Sozey Motos',
    titulo: '1.5 millones de vistas sin pagar publicidad',
    resumen: 'Idea, guion, grabación y edición de un reel para mostrar la mototaxi TVS King.',
    datos: ['1.1 M de alcance', '13.6 mil interacciones', '961 compartidos'],
    nota: 'Datos de Meta Business Suite. Publicado el 22 de julio de 2025.',
  },
  {
    id: 'stone',
    marca: 'Stone Rock Bar',
    titulo: '85 conversaciones con S/49.91 de inversión',
    resumen: 'Video y campaña en Meta Ads para llevar gente a las noches de rock en vivo.',
    datos: ['S/0.59 por conversación', '3,618 personas alcanzadas', '6,824 impresiones'],
    nota: 'Datos de Meta Ads. Campaña del 7 al 12 de julio de 2026.',
  },
  {
    id: 'showgol',
    marca: 'Showgol',
    titulo: 'Un balón grabado como comercial',
    resumen: 'Luces, planos de detalle, textos animados y música para lucir el producto.',
    datos: ['Grabación', 'Edición', 'Animación de textos'],
  },
];

export const marcas = [
  ['sozey-motos', 'Sozey Motos'],
  ['stone-rock-bar', 'Stone Rock Bar'],
  ['sumayo-esports', 'Sumayo E-sports'],
  ['ja-travel', 'JYA Travel and Tourism'],
  ['gm-ingenieros', 'G&M Ingenieros'],
  ['eben-ezer-optica', 'Eben-Ezer Óptica y Refracción'],
  ['restobar-el-dorado', 'Resto Bar El Dorado'],
  ['el-jibarito', 'El Jibarito'],
  ['showgol', 'Showgol'],
  ['winstar', 'Winstar'],
  ['matizados-danny', 'Matizados Danny'],
  ['soltronix-peru', 'Soltronix Perú'],
  ['sumatel', 'Sumatel'],
];

export const servicios = {
  titulo: ['Tres cosas,', 'un solo objetivo.'],
  lista: [
    { t: 'Estrategia', d: 'Defino qué publicar, para quién y con qué objetivo. Cada pieza tiene un motivo.' },
    { t: 'Contenido', d: 'Escribo, grabo y edito tus videos y diseños. Tú solo apareces y yo me encargo del resto.' },
    { t: 'Publicidad', d: 'Llevo tu mejor contenido a más personas con Meta Ads y mido cuánto te cuesta cada contacto.' },
  ],
};

export const sobreMi = {
  frase: 'No hago simples posteos. Combino estrategia, video y publicidad para que cada contenido cumpla un objetivo.',
  firma: 'Soy Fer. Trabajo con pocos negocios a la vez para cuidar cada detalle.',
};

export const precio = {
  desde: 1200,
  titulo: 'Tu contenido, resuelto cada mes.',
  incluye: ['Videos y diseños listos para publicar', 'Estrategia, guion, grabación y edición', 'Trato directo conmigo'],
  nota: 'Contrato de 3 meses, con salida libre al terminar el primero. La inversión en anuncios va aparte.',
  boton: 'Pedir mi propuesta',
};

export const preguntas = [
  { p: '¿Cuánto cuesta trabajar contigo?', r: 'Desde S/1,200 al mes. Conversamos, veo qué necesitas y te envío una propuesta clara.' },
  { p: '¿También grabas los videos?', r: 'Sí. Escribo el guion, grabo en tu negocio y edito.' },
  { p: '¿La publicidad está incluida?', r: 'La gestión de campañas depende del plan. El dinero de los anuncios lo pagas directo a Meta y tú decides cuánto.' },
  { p: '¿Cómo empezamos?', r: 'Escríbeme por WhatsApp. En 15 minutos te muestro qué mejoraría en tus redes.' },
];

export const cierre = {
  titulo: ['Hagamos crecer', 'tu negocio.'],
  texto: 'Conversemos 15 minutos y te muestro qué mejoraría en tus redes.',
};
