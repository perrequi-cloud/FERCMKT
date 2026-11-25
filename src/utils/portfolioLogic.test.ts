import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjectsByCategory,
  getCategoryProjectCount,
  formatAspectRatioLabel,
  findProjectById,
  getPrimaryCategory,
  normalizeTextList,
} from './portfolioLogic';
import { SITE_CONFIG, getWhatsAppPackageUrl } from '../data/siteConfig';
import { PORTFOLIO_PROJECTS } from '../data/portfolioProjects';

test('filterProjectsByCategory returns all 3 strategic projects when category is Todos', () => {
  const all = filterProjectsByCategory(SITE_CONFIG.portfolioSection.projects, 'Todos');
  assert.equal(all.length, 3);
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);
  assert.deepEqual(
    all.map((p) => ({
      number: p.number,
      title: p.title,
      client: p.client,
      primaryCategory: getPrimaryCategory(p),
    })),
    [
      {
        number: '01',
        title: 'Producción visual de producto',
        client: 'SHOWGOL.PERU',
        primaryCategory: 'Producción audiovisual',
      },
      {
        number: '02',
        title: 'Contenido orgánico de alto alcance',
        client: 'SOZEY MOTOS',
        primaryCategory: 'Estrategia y contenido',
      },
      {
        number: '03',
        title: 'Campaña audiovisual y publicitaria',
        client: 'STONE ROCK',
        primaryCategory: 'Publicidad digital',
      },
    ]
  );
});

test('Project 01 (SHOWGOL.PERU) matches exact user specifications and real video asset', () => {
  const p1 = PORTFOLIO_PROJECTS[0];
  assert.equal(p1.number, '01');
  assert.equal(p1.client, 'SHOWGOL.PERU');
  assert.deepEqual(p1.categories, ['Producción audiovisual']);
  assert.equal(p1.title, 'Producción visual de producto');
  assert.equal(p1.format, '9:16');
  assert.equal(p1.externalUrl, 'https://www.instagram.com/reel/DIhBhxyzfr3/');
  assert.equal(
    p1.description,
    'Desarrollo de una pieza audiovisual para destacar el diseño y los detalles de un balón de fútbol mediante iluminación controlada, planos de producto, textos en pantalla y musicalización.'
  );
  assert.equal(
    p1.objective,
    'Resaltar los atributos visuales del producto y construir una presentación atractiva, dinámica y de apariencia profesional para redes sociales.'
  );
  assert.deepEqual(normalizeTextList(p1.myRole), [
    'Conceptualización visual y planificación de las tomas.',
    'Grabación de planos de detalle con iluminación controlada.',
    'Edición, composición visual y animación de textos.',
    'Selección y sincronización de música para reforzar el ritmo de la pieza.',
  ]);
  assert.equal(
    p1.mediaUrl,
    '/assets/aistudio/SaveVid.Net_AQOQJ-JHaeGVWlBTy9WdMHuHJZWRw520D6eK7Y1yhWFnIZJ_rZLJ2k8bg23Eb6dnFvR5HreS4QTDPWkUZJ_Tpq-RV3YkaliF_Cw6Bik_0f442f43.mp4'
  );
  assert.equal(p1.thumbnail, '/assets/fer/portfolio-showgol-cover.jpg');
  assert.deepEqual(normalizeTextList(p1.results), []);
});

test('Project 02 (SOZEY MOTOS) matches exact user specifications, video, and 6 Meta Business Suite organic metrics', () => {
  const p2 = PORTFOLIO_PROJECTS[1];
  assert.equal(p2.number, '02');
  assert.equal(p2.client, 'SOZEY MOTOS');
  assert.deepEqual(p2.categories, ['Estrategia y contenido']);
  assert.equal(p2.title, 'Contenido orgánico de alto alcance');
  assert.equal(p2.format, '9:16');
  assert.equal(p2.formatLabel, 'Reel vertical 9:16');
  assert.equal(p2.publishedDate, '22 de julio de 2025');
  assert.equal(
    p2.description,
    'Desarrollo de contenido para redes sociales orientado a destacar los atributos de la TVS King con fibra Raptor Full Deportiva y captar la atención de la audiencia mediante una presentación dinámica del producto.'
  );
  assert.equal(
    p2.objective,
    'Presentar visualmente las características y el diseño de la mototaxi para generar interés en el producto y ampliar la visibilidad orgánica de la marca en redes sociales.'
  );
  assert.deepEqual(normalizeTextList(p2.myRole), [
    'Planificación estratégica y conceptualización de la idea creativa.',
    'Desarrollo del guion y definición de la estructura narrativa del reel.',
    'Dirección visual, planificación de tomas y grabación del producto.',
    'Edición audiovisual, selección musical, ritmo y composición visual.',
    'Adaptación y optimización de la pieza para su publicación en redes sociales.',
  ]);
  assert.equal(
    p2.mediaUrl,
    '/assets/aistudio/FDownloader.net-4936896149868216-_1080p__71e9a9a1.mp4'
  );
  assert.equal(p2.thumbnail, '/assets/fer/portfolio-sozey-organico-cover.jpg');
  assert.deepEqual(normalizeTextList(p2.results), [
    '1,5 millones de visualizaciones.',
    '1,1 millones de alcance.',
    '13,6 mil interacciones.',
    '961 veces compartido.',
    '1,0 mil veces guardado.',
    '454,1 mil reproducciones de al menos 15 segundos.',
  ]);
  assert.equal(p2.resultMetrics?.length, 6);
  assert.equal(p2.resultMetrics?.filter((m) => m.featured).length, 2);
  assert.ok(p2.resultsContextNote?.toLowerCase().includes('orgánico'));
});

test('Project 03 (STONE ROCK) matches exact user specifications, video, and 5 Meta Ads campaign metrics', () => {
  const p3 = PORTFOLIO_PROJECTS[2];
  assert.equal(p3.number, '03');
  assert.equal(p3.client, 'STONE ROCK');
  assert.equal(p3.title, 'Campaña audiovisual y publicitaria');
  assert.deepEqual(p3.categories, ['Publicidad digital']);
  assert.equal(p3.format, '9:16');
  assert.equal(p3.formatLabel, 'Video vertical 9:16');
  assert.equal(p3.publishedDateLabel, 'Periodo de la campaña');
  assert.equal(p3.publishedDate, 'Del 7 al 12 de julio de 2026.');
  assert.equal(
    p3.description,
    'Desarrollo integral de contenido audiovisual y publicidad digital para promocionar la experiencia musical de STONE ROCK. El proyecto combinó la conceptualización creativa, producción del video y gestión de una campaña en Meta Ads orientada a generar conversaciones con potenciales clientes.'
  );
  assert.equal(
    p3.objective,
    'Comunicar la experiencia del local mediante contenido audiovisual atractivo y amplificar su difusión a través de una campaña publicitaria enfocada en iniciar conversaciones con personas interesadas.'
  );
  assert.deepEqual(normalizeTextList(p3.myRole), [
    'Planificación y conceptualización de la propuesta creativa.',
    'Desarrollo de la idea y estructura del contenido audiovisual.',
    'Grabación, dirección visual y producción del video.',
    'Edición audiovisual, musicalización y adaptación de la pieza para redes sociales.',
    'Configuración, gestión y seguimiento de la campaña publicitaria en Meta Ads, orientada a generar conversaciones.',
  ]);
  assert.equal(
    p3.mediaUrl,
    '/assets/aistudio/FBDownloader.to-27472211579101034-_1080p__6b019099.mp4'
  );
  assert.equal(p3.thumbnail, '/assets/fer/portfolio-stonerock-cover.jpg');
  assert.deepEqual(normalizeTextList(p3.results), [
    '85 conversaciones iniciadas.',
    'S/ 0.59 de costo por conversación.',
    'S/ 49.91 de inversión publicitaria.',
    '3,618 personas alcanzadas.',
    '6,824 impresiones.',
  ]);
  assert.equal(p3.resultMetrics?.length, 5);
  assert.equal(p3.resultMetrics?.filter((m) => m.featured).length, 2);
  assert.ok(p3.resultsContextNote?.includes('Meta Ads'));
});

test('filterProjectsByCategory and getCategoryProjectCount match the exact real project categories', () => {
  assert.deepEqual(SITE_CONFIG.portfolioSection.categories, [
    'Todos',
    'Producción audiovisual',
    'Estrategia y contenido',
    'Publicidad digital',
  ]);

  assert.equal(getCategoryProjectCount(PORTFOLIO_PROJECTS, 'Todos'), 3);
  assert.equal(getCategoryProjectCount(PORTFOLIO_PROJECTS, 'Producción audiovisual'), 1);
  assert.equal(getCategoryProjectCount(PORTFOLIO_PROJECTS, 'Estrategia y contenido'), 1);
  assert.equal(getCategoryProjectCount(PORTFOLIO_PROJECTS, 'Publicidad digital'), 1);
});

test('Verifiable results are present only where real data exists (Project 02 and Project 03)', () => {
  const [p1, p2, p3] = PORTFOLIO_PROJECTS;
  assert.deepEqual(normalizeTextList(p1.results), []);
  assert.equal(normalizeTextList(p2.results).length, 6);
  assert.ok(normalizeTextList(p2.results)[0].includes('1,5 millones'));
  assert.equal(normalizeTextList(p3.results).length, 5);
  assert.ok(normalizeTextList(p3.results)[0].includes('85 conversaciones'));
});

test('formatAspectRatioLabel returns Spanish format label for 9:16, 16:9, and null when undefined', () => {
  assert.equal(formatAspectRatioLabel('9:16'), 'Vertical 9:16');
  assert.equal(formatAspectRatioLabel('16:9'), 'Horizontal 16:9');
  assert.equal(formatAspectRatioLabel(undefined), null);
});

test('getPrimaryCategory and normalizeTextList handle project fields cleanly', () => {
  const first = SITE_CONFIG.portfolioSection.projects[0];
  assert.equal(getPrimaryCategory(first), first.categories[0]);
  assert.deepEqual(normalizeTextList('Rol único'), ['Rol único']);
  assert.deepEqual(normalizeTextList(['Rol 1', '  ', 'Rol 2']), ['Rol 1', 'Rol 2']);
  assert.deepEqual(normalizeTextList(''), []);
  assert.deepEqual(normalizeTextList([]), []);
  assert.deepEqual(normalizeTextList(undefined), []);
});

test('Portfolio section header and centralized project schema contain all required fields', () => {
  const { kicker, title, description, projects } = SITE_CONFIG.portfolioSection;
  assert.equal(kicker, 'PORTAFOLIO');
  assert.equal(title, 'Trabajo real. Ideas en acción.');
  assert.equal(
    description,
    'Una selección de proyectos de marketing, estrategia y contenido desarrollados para distintas marcas y negocios.'
  );

  for (const project of projects) {
    assert.ok(project.id);
    assert.ok(project.number);
    assert.ok(project.title);
    assert.ok(Array.isArray(project.categories) && project.categories.length > 0);
    assert.ok(project.shortDescription);
    assert.ok(project.description);
    assert.ok(project.objective);
    assert.ok(normalizeTextList(project.myRole).length > 0);
    assert.ok(project.thumbnail.startsWith('/assets/fer/'));
    assert.ok(project.mediaType === 'video' || project.mediaType === 'image');
    assert.ok('client' in project);
    assert.ok('results' in project);
    assert.ok('year' in project);
  }
});

test('findProjectById locates existing project and returns null for unknown ID', () => {
  const firstId = SITE_CONFIG.portfolioSection.projects[0].id;
  const found = findProjectById(SITE_CONFIG.portfolioSection.projects, firstId);
  assert.ok(found);
  assert.equal(found.id, firstId);
  assert.equal(findProjectById(SITE_CONFIG.portfolioSection.projects, 'non-existent'), null);
  assert.equal(findProjectById(SITE_CONFIG.portfolioSection.projects, null), null);
});

test('SITE_CONFIG brand name and WhatsApp link match user specification', () => {
  assert.equal(SITE_CONFIG.brand.name, 'FERCMKT');
  assert.equal(SITE_CONFIG.contact.whatsappUrl, 'https://wa.link/kyt21v');
  assert.equal(SITE_CONFIG.hero.primaryCta.href, 'https://wa.link/kyt21v');
  assert.equal(SITE_CONFIG.contactSection.whatsappUrl, 'https://wa.link/kyt21v');
});

test('Packages configuration contains 3 primary packages (START | PRO | PREMIUM), IMPULSO entry package, conditions, and WhatsApp messages', () => {
  const { items, entryPackage, conditions } = SITE_CONFIG.packagesSection;
  assert.equal(items.length, 3);
  assert.deepEqual(
    items.map((p) => ({ number: p.number, name: p.name, price: p.price })),
    [
      { number: '01', name: 'START', price: 'S/ 750' },
      { number: '02', name: 'PRO', price: 'S/ 1,000' },
      { number: '03', name: 'PREMIUM', price: 'S/ 1,250' },
    ]
  );

  // PRO is strictly in the center and marked as popular/recommended
  assert.equal(items[1].name, 'PRO');
  assert.equal(items[1].isPopular, true);

  const [start, pro, premium] = items;
  assert.deepEqual(start.features, [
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
  ]);
  assert.ok(start.whatsappMessage.includes('START'));
  assert.ok(start.whatsappMessage.includes('S/750'));

  assert.deepEqual(pro.features, [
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
  ]);
  assert.ok(pro.whatsappMessage.includes('PRO'));
  assert.ok(pro.whatsappMessage.includes('S/1,000'));

  assert.deepEqual(premium.features, [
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
  ]);
  assert.ok(premium.whatsappMessage.includes('PREMIUM'));
  assert.ok(premium.whatsappMessage.includes('S/1,250'));

  // Level 2: Entry package IMPULSO
  const impulso = entryPackage.item;
  assert.equal(entryPackage.kicker, '¿ESTÁS EMPEZANDO?');
  assert.equal(impulso.name, 'IMPULSO');
  assert.equal(impulso.price, 'S/ 500');
  assert.deepEqual(impulso.features, [
    '3 videos mensuales.',
    '1 diseño gráfico para redes sociales.',
    'Planificación estratégica de contenidos.',
    'Guionización de videos.',
    'Grabación y edición audiovisual.',
    'Programación y publicación de contenidos.',
    'Gestión y respuesta a comentarios.',
    'Hasta 1 visita presencial al mes.',
  ]);
  assert.deepEqual(impulso.excludedFeatures, [
    'Gestión de campañas de Meta Ads.',
    'Presupuesto de inversión publicitaria.',
    'Gestión de mensajes privados.',
    'Informes trimestrales.',
  ]);
  assert.ok(impulso.whatsappMessage.includes('IMPULSO'));
  assert.ok(impulso.whatsappMessage.includes('S/500'));

  assert.equal(conditions.length, 6);
  assert.ok(conditions[0].includes('3 meses'));
  assert.ok(conditions[5].includes('Meta Ads'));

  // Test WhatsApp message encoding with existing phone number for all 4 packages
  for (const pkg of [...items, impulso]) {
    const url = getWhatsAppPackageUrl(pkg.whatsappMessage);
    assert.ok(url.includes('phone=51934847047'));
    assert.ok(url.includes(encodeURIComponent(pkg.whatsappMessage)));
  }
});

test('FAQ configuration contains exactly 5 questions matching specification', () => {
  const { items } = SITE_CONFIG.faqSection;
  assert.equal(items.length, 5);
  assert.ok(items[0].question.includes('adecuado'));
  assert.ok(items[1].question.includes('personalizada'));
  assert.ok(items[2].question.includes('grabación'));
  assert.ok(items[3].question.includes('publicitaria'));
  assert.ok(items[4].question.includes('contratar'));
});

test('Navigation bar contains definitive items including Paquetes', () => {
  const labels = SITE_CONFIG.navigation.map((n) => n.label);
  assert.deepEqual(labels, [
    'Inicio',
    'Servicios',
    'Proyectos',
    'Sobre mí',
    'Paquetes',
    'Contacto',
  ]);
});

test('Footer socials contain only Instagram and TikTok with exact URLs and exclude LinkedIn', () => {
  const socialIds = SITE_CONFIG.socials.map((s) => s.id);
  const socialUrls = SITE_CONFIG.socials.map((s) => s.url);
  const socialHandles = SITE_CONFIG.socials.map((s) => s.handlePlaceholder);
  assert.deepEqual(socialIds, ['instagram', 'tiktok']);
  assert.deepEqual(socialUrls, [
    'https://www.instagram.com/fercmkt/',
    'https://www.tiktok.com/@fercmkt',
  ]);
  assert.deepEqual(socialHandles, ['@fercmkt', '@fercmkt']);
});

test('Brands marquee section contains the 13 real brand logos with individual PNG assets', () => {
  const { kicker, subtitle, items } = SITE_CONFIG.brandsSection;
  assert.equal(kicker, 'MARCAS Y PROYECTOS');
  assert.equal(subtitle, 'Experiencia en distintos negocios.');
  assert.equal(items.length, 13);

  const expectedNames = [
    'SOZEY MOTOS',
    'Stone Rock Bar',
    'SUMAYO E-SPORTS',
    'JA Travel and Tourism',
    'G&M Ingenieros',
    'Eben-Ezer Óptica',
    'RestoBar El Dorado',
    'El Jibarito',
    'Showgol',
    'Winstar',
    'Matizados Danny',
    'Soltronix Perú',
    'Sumatel',
  ];
  assert.deepEqual(items.map((item) => item.name), expectedNames);

  for (const item of items) {
    assert.ok(item.id);
    assert.ok(item.logoSrc.startsWith('/assets/fer/brands/'));
    assert.ok(item.logoSrc.endsWith('.png'));
    assert.ok(item.alt.length > 0);
  }
});

test('About section configuration matches optimized copy and three concise pillars', () => {
  const { kicker, title, paragraphs, image, pillars } = SITE_CONFIG.aboutSection;
  assert.equal(kicker, 'SOBRE MÍ');
  assert.equal(title, 'Estrategia para pensar. Creatividad para ejecutar.');
  assert.equal(image.src, '/assets/aistudio/IMG_8319_d5985558.JPG');
  assert.deepEqual(paragraphs, [
    'Soy freelancer de marketing digital y contenido. Combino estrategia, gestión de redes sociales, publicidad digital y producción audiovisual para ayudar a los negocios a fortalecer su presencia digital.',
  ]);
  assert.deepEqual(pillars, [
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
  ]);
});

test('Services section contains 6 complementary areas in order 01 to 06 with icons', () => {
  const { kicker, title, subtitle, items } = SITE_CONFIG.servicesSection;
  assert.equal(kicker, 'QUÉ PUEDO HACER POR TU MARCA');
  assert.equal(title, 'Marketing y contenido para crecer con intención.');
  assert.equal(
    subtitle,
    'Seis áreas complementarias para conectar la estrategia, la creatividad y la ejecución de marketing de tu negocio.'
  );
  assert.equal(items.length, 6);

  assert.deepEqual(
    items.map((s) => ({
      number: s.number,
      title: s.title,
      focusTag: s.focusTag,
      icon: s.icon,
    })),
    [
      {
        number: '01',
        title: 'Estrategia de marketing y contenido',
        focusTag: 'Planificación · Objetivos · Estrategia',
        icon: 'target',
      },
      {
        number: '02',
        title: 'Gestión de redes sociales',
        focusTag: 'Calendario · Publicaciones · Gestión digital',
        icon: 'calendar-days',
      },
      {
        number: '03',
        title: 'Publicidad digital',
        focusTag: 'Meta Ads · Segmentación · Optimización',
        icon: 'chart-no-axes-combined',
      },
      {
        number: '04',
        title: 'Producción audiovisual',
        focusTag: 'Grabación · Fotografía · Edición',
        icon: 'video',
      },
      {
        number: '05',
        title: 'Diseño gráfico',
        focusTag: 'Diseño · Creatividades · Piezas gráficas',
        icon: 'palette',
      },
      {
        number: '06',
        title: 'Análisis y reportes',
        focusTag: 'Métricas · Rendimiento · Reportes',
        icon: 'chart-no-axes-column',
      },
    ]
  );
});



