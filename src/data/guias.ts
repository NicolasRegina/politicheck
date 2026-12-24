import { STREAMING_GUIAS_ARTICLES } from './guias_streamings';

export interface GuiaFaqItem {
  question: string;
  answer: string;
}

export type GuiaCategory = 'propiedad' | 'lineas_editoriales' | 'metodologia' | 'financiamiento' | 'streamings';
export type GuiaCluster = 'medios' | 'streamings';

export interface GuiaArticle {
  slug: string;
  title: string;
  subtitle: string;
  kicker: string;
  category: GuiaCategory;
  cluster?: GuiaCluster;
  isPillar?: boolean;
  shortEntityLabel?: string;
  categoryLabel: string;
  publishedAt: string;
  updatedAt: string;
  isoPublishedAt: string;
  isoUpdatedAt: string;
  readTimeMinutes: number;
  author: string;
  outletName?: string;
  faqTitle?: string;
  excerpt: string;
  heroImageUrl?: string;
  logoUrl?: string;
  imageCaption?: string;
  status: 'publicado' | 'proximamente';
  sources: string[];
  sourceLinks?: Array<{ label: string; url: string }>;
  faq: GuiaFaqItem[];
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  targetSnippet: string;
  content: {
    leadHtml: string;
    sections: Array<{
      id: string;
      title: string;
      bodyHtml: string;
    }>;
  };
}

export const GUIAS_ARTICLES: GuiaArticle[] = [
  {
    slug: 'mapa-de-medios-argentina',
    title: 'Mapa del Ecosistema de Medios en Argentina: Grupos Económicos, Propiedad y Sesgo',
    subtitle: 'Radiografía completa de los 31 medios monitoreados: conglomerados corporativos, medios sindicales, estatales e independientes por suscripción.',
    kicker: 'Pilar Central • Observatorio de Medios',
    category: 'metodologia',
    cluster: 'medios',
    isPillar: true,
    categoryLabel: 'Ecosistema de Medios',
    publishedAt: '12 de Octubre, 2026',
    updatedAt: '3 de Diciembre, 2026',
    isoPublishedAt: '2026-10-12T00:00:00Z',
    isoUpdatedAt: '2026-12-03T00:00:00Z',
    readTimeMinutes: 12,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Observatorio Politicheck',
    faqTitle: 'Preguntas Frecuentes sobre el Mapa de Medios en Argentina',
    excerpt: 'La guía integral sobre la estructura de propiedad, financiamiento y sesgo editorial de los principales conglomerados periodísticos y medios independientes de Argentina.',
    heroImageUrl: '/images/guias/mapa-de-medios-argentina.jpg',
    imageCaption: 'Palacio del Congreso de la Nación Argentina, epicentro de las leyes de medios, pauta y debate público. Foto: Miguel César (CC BY-SA 3.0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'AllSides & Media Bias/Fact Check (MBFC)',
      'Boletín Oficial de la República Argentina',
      'Comscore MMX',
      'Comisión Nacional de Valores (CNV)'
    ],
    metaTitle: 'Mapa de Medios en Argentina: Grupos Económicos, Dueños y Sesgo',
    metaDescription: 'Radiografía completa del ecosistema de medios en Argentina: Grupo Clarín, La Nación, Infobae, Indalo, Octubre, medios independientes, financiamiento y sesgo editorial.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/mapa-de-medios-argentina',
    targetSnippet: 'El ecosistema de medios en Argentina se articula en torno a conglomerados privados concentrados (Clarín, La Nación, Infobae, Indalo, América), el sector sindical-partidario (Octubre), los medios públicos estatales y una creciente red de nativos digitales independientes financiados por membresías y suscripciones (Cenital, elDiarioAR).',
    faq: [
      {
        question: '¿Cuáles son los principales grupos de medios en Argentina?',
        answer: 'Los principales conglomerados privados son Grupo Clarín (Clarín, TN, Mitre), Grupo La Nación (La Nación, LN+), TXH Medios (Infobae), Grupo Indalo (C5N, Ámbito), Grupo América (América TV, A24, La Red) y Editorial Perfil (Perfil, Noticias, Net TV). En el sector sindical destaca Grupo Octubre (Página 12, Canal 9).'
      },
      {
        question: '¿Cómo impactó la eliminación de la pauta publicitaria oficial en 2024?',
        answer: 'La reducción a $0 del presupuesto publicitario del Estado Nacional forzó a los medios a acelerar muros de pago digitales (Clarín y La Nación), apostar al volumen global de publicidad programática (Infobae) o desarrollar comunidades de socios por membresía (Cenital y elDiarioAR).'
      },
      {
        question: '¿Qué medios en Argentina son propiedad de sindicatos u organizaciones gremiales?',
        answer: 'El caso más relevante es Grupo Octubre, presidido por Víctor Santa María (secretario general de SUTERH), que gestiona el diario Página 12, Canal 9, la señal de noticias IP, la radio AM 750 y la revista Caras y Caretas.'
      },
      {
        question: '¿Cómo clasifica Politicheck el sesgo de las redacciones?',
        answer: 'Politicheck triangula la auditoría internacional de AllSides y Media Bias/Fact Check con un algoritmo matemático continuo que mide la prominencia de portada, adjetivación y omisiones temáticas sobre los hechos del día, calculando porcentajes objetivos de Oficialismo, Centro-Datos y Oposición.'
      },
      {
        question: '¿Qué diferencia a los nuevos medios independientes por suscripción?',
        answer: 'Proyectos como Cenital y elDiarioAR prescinden de estructuras corporativas masivas y financiamiento estatal, sosteniéndose mediante suscripciones directas de sus lectores y newsletters de análisis especializado.'
      }
    ],
    content: {
      leadHtml: `<p class="text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-200">
        Comprender <strong>quiénes son los dueños de los medios de comunicación</strong> y cómo se financian es un requisito indispensable para interpretar la cobertura de cualquier acontecimiento público. En Argentina, la agenda periodística no surge en el vacío: está moldeada por intereses corporativos, disputas regulatorias y modelos de negocio en plena transformación. Esta investigación analiza la arquitectura de propiedad, los accionistas clave y el posicionamiento editorial de las <strong>31 redacciones nacionales e internacionales</strong> monitoreadas por el observatorio de Politicheck.
      </p>`,
      sections: [
        {
          id: 'de-la-convergencia-al-fin-de-la-pauta',
          title: '1. De la Convergencia Infocomunicacional al Fin de la Pauta Oficial',
          bodyHtml: `<p>El sistema mediático argentino se distingue por uno de los niveles más altos de concentración de propiedad de América Latina, según reportes sistemáticos del <strong>Media Ownership Monitor</strong> (Reporteros Sin Fronteras). Esta estructura atravesó dos etapas decisivas:</p>
          <div class="my-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm font-sans">
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A]">
              <div class="font-bold text-slate-900 dark:text-white mb-1">📡 La Convergencia (1990–2018)</div>
              <p class="text-slate-600 dark:text-slate-400">Los diarios tradicionales se integraron horizontal y verticalmente con canales de televisión abierta, señales de noticias de cable, emisoras de radio y redes de telecomunicaciones (banda ancha y telefonía móvil), conformando holdings multiplataforma con capacidad de fijación de agenda total.</p>
            </div>
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A]">
              <div class="font-bold text-slate-900 dark:text-white mb-1">📉 El Shock de Pauta Cero (2024–2026)</div>
              <p class="text-slate-600 dark:text-slate-400">La suspensión de la pauta publicitaria del Estado Nacional impulsada por la administración de Javier Milei extinguió un subsidio indirecto vital para decenas de empresas periodísticas, forzando un viraje drástico hacia suscripciones digitales, eventos corporativos y subastas programáticas globales.</p>
            </div>
          </div>`
        },
        {
          id: 'conglomerados-corporativos-privados',
          title: '2. Los Conglomerados Corporativos Privados: El Núcleo de la Concentración',
          bodyHtml: `<p>Seis grandes grupos privados controlan la mayor porción del encendido televisivo, la audiencia radial y el tráfico web de noticias en el país:</p>
          <div class="space-y-4 my-4 text-xs sm:text-sm font-sans">
            <!-- Grupo Clarín -->
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A] space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-slate-900 dark:text-white">1. Grupo Clarín S.A.</span>
                <a href="/guias/quien-es-el-dueno-de-clarin" class="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">Ver investigación monográfica →</a>
              </div>
              <p class="text-slate-600 dark:text-slate-400"><strong>Controlantes:</strong> Héctor Magnetto, José Antonio Aranda, Lucio Pagliaro y herederos de Ernestina Herrera de Noble (GC Dominio S.A.). El Estado retiene 8,9% (FGS/ANSES).</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Activos centrales:</strong> Diario Clarín, Olé, Todo Noticias (TN), Canal 13 (Artear), Radio Mitre, La 100 y participación estratégica en Telecom/Flow.</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Encuadre Politicheck:</strong> Centro-Derecha institucional y pro-mercado.</p>
            </div>

            <!-- Grupo La Nación -->
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A] space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-slate-900 dark:text-white">2. Grupo La Nación (S.A. La Nación)</span>
                <a href="/guias/quien-es-el-dueno-de-la-nacion" class="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">Ver investigación monográfica →</a>
              </div>
              <p class="text-slate-600 dark:text-slate-400"><strong>Controlantes:</strong> Familia Saguier (MNMS Holding / Fernán Saguier).</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Activos centrales:</strong> Diario La Nación, canal de noticias LN+, revistas temáticas y división de agronegocios (Expoagro).</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Encuadre Politicheck:</strong> Derecha liberal-conservadora republicana.</p>
            </div>

            <!-- Infobae -->
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A] space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-slate-900 dark:text-white">3. TXH Medios / Infobae</span>
                <a href="/guias/quien-es-el-dueno-de-infobae" class="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">Ver investigación monográfica →</a>
              </div>
              <p class="text-slate-600 dark:text-slate-400"><strong>Controlante:</strong> Daniel Hadad.</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Activos centrales:</strong> Infobae Argentina y corresponsalías panregionales autónomas en México, Colombia, España, Perú y Miami. Acceso 100% abierto sin muro de pago.</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Encuadre Politicheck:</strong> Centro / Centro-Derecha institucional y atlántico.</p>
            </div>

            <!-- Grupo Indalo -->
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A] space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-slate-900 dark:text-white">4. Grupo Indalo</span>
                <a href="/guias/quien-es-el-dueno-de-ambito-financiero" class="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">Ver investigación monográfica →</a>
              </div>
              <p class="text-slate-600 dark:text-slate-400"><strong>Controlantes:</strong> Cristóbal López y Fabián De Sousa.</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Activos centrales:</strong> Diario económico Ámbito Financiero, señal de noticias C5N, Radio 10 (AM 710) y emisoras FM (Mega 98.3, Vale 97.5, Pop Radio).</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Encuadre Politicheck:</strong> Centro-Izquierda / Oposición peronista y productivista.</p>
            </div>

            <!-- Grupo América -->
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A] space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-slate-900 dark:text-white">5. Grupo América</span>
                <a href="/guias/quien-es-el-dueno-de-grupo-america-el-cronista" class="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">Ver investigación monográfica →</a>
              </div>
              <p class="text-slate-600 dark:text-slate-400"><strong>Controlantes:</strong> Daniel Vila, José Luis Manzano y Claudio Belocopitt.</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Activos centrales:</strong> América TV, canal de noticias A24, Radio La Red (AM 910) y El Cronista Comercial.</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Encuadre Politicheck:</strong> Centro pragmático y coyuntural.</p>
            </div>

            <!-- Editorial Perfil -->
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A] space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-slate-900 dark:text-white">6. Editorial Perfil</span>
                <a href="/guias/quien-es-el-dueno-de-editorial-perfil" class="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">Ver investigación monográfica →</a>
              </div>
              <p class="text-slate-600 dark:text-slate-400"><strong>Fundador y Director:</strong> Jorge Fontevecchia.</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Activos centrales:</strong> Diario Perfil, Revista Noticias, Caras, señales Net TV y Bravo TV, y Radio Perfil (FM 101.9).</p>
              <p class="text-slate-600 dark:text-slate-400"><strong>Encuadre Politicheck:</strong> Centro analítico y periodismo de autor.</p>
            </div>

            <!-- Grupo Olmos -->
            <div class="p-4 rounded-md border border-rule bg-paper space-y-2">
              <div class="flex items-center justify-between">
                <span class="font-bold text-sm text-ink">7. Grupo Olmos (Grupo Crónica)</span>
                <a href="/guias/quien-es-el-dueno-de-cronica-grupo-olmos" class="text-xs font-mono font-semibold text-accent hover:underline">Ver investigación monográfica →</a>
              </div>
              <p class="text-ink-muted"><strong>Controlantes:</strong> Hermanos Raúl Darío y Alejandro Olmos (vertical de salud Grupo Basa y medios Grupo Crónica).</p>
              <p class="text-ink-muted"><strong>Activos centrales:</strong> Diario Crónica (Editorial Sarmiento), Crónica TV (HD) y BAE Negocios.</p>
              <p class="text-ink-muted"><strong>Encuadre Politicheck:</strong> Crónica en Centro-Datos popular; BAE Negocios en Centro-Izquierda industrial.</p>
            </div>
          </div>`
        },
        {
          id: 'medios-sindicales-y-partidarios',
          title: '3. Medios Sindicales, Cooperativos y Nuevas Expresiones Partidarias',
          bodyHtml: `<p>Junto a los conglomerados corporativos, conviven empresas periodísticas gestionadas por sindicatos y plataformas partidarias directas:</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A] space-y-3 text-xs sm:text-sm font-sans">
            <div>
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-900 dark:text-white mb-0.5">Grupo Octubre (Víctor Santa María / SUTERH)</span>
                <a href="/guias/quien-es-el-dueno-de-pagina-12" class="text-xs font-mono font-semibold text-sky-600 dark:text-sky-400 hover:underline">Ver investigación monográfica →</a>
              </div>
              <p class="text-slate-600 dark:text-slate-400">Es el mayor conglomerado mediático de base sindical en la historia argentina. Opera el diario <em>Página 12</em>, <em>Canal 9</em> (Telearte), la señal informativa <em>IP Noticias</em>, <em>AM 750</em>, <em>Revista Caras y Caretas</em> y centros universitarios (UMET). Su línea editorial se inscribe en la Centro-Izquierda progresista, con fuerte foco en derechos laborales, derechos humanos y defensa del Estado.</p>
            </div>
            <div class="border-t border-rule pt-3">
              <div class="flex flex-wrap items-center justify-between gap-2 mb-0.5">
                <span class="font-bold text-ink">La Prensa Partidaria Digital</span>
                <div class="flex flex-wrap items-center gap-3 text-xs font-mono font-semibold">
                  <a href="/guias/quien-es-el-dueno-de-la-izquierda-diario" class="text-accent hover:underline">Guía La Izquierda Diario →</a>
                  <a href="/guias/quien-es-el-dueno-de-la-derecha-diario" class="text-accent hover:underline">Guía La Derecha Diario →</a>
                </div>
              </div>
              <p class="text-ink-muted">En los extremos del arco político, plataformas como <em>La Izquierda Diario</em> (editado por <strong>Nuevas Noticias Coop. de Trab. Ltda.</strong> e impulsado por el PTS / FIT-U) y <em>La Derecha Diario</em> (fundado por Juan Carreira y Fernando Cerimedo y controlado al 100% por Javier Negre desde agosto de 2026) producen coberturas de fuerte combate ideológico con gran repercusión en redes sociales.</p>
            </div>
          </div>`
        },
        {
          id: 'medios-digitales-independientes',
          title: '4. Nativos Digitales por Suscripción y Periodismo de Autor',
          bodyHtml: `<p>Para contrarrestar la polarización y la precarización informativa, emergieron redacciones sostenidas directamente por comunidades de lectores:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <li><strong>Cenital (P35SUR S.R.L. / Iván Schargrodsky):</strong> Modelo financiado por membresías voluntarias ("Mejores Amigos") y expansión en streaming con <em>C+</em>. Desarrolla newsletters temáticas de alta densidad analítica sobre economía, geopolítica, energía y política doméstica.</li>
            <li><strong>elDiarioAR (Prensa Digital S.A.):</strong> Fundado junto a <em>elDiario.es</em> de España y desde enero de 2023 controlado al 100% por sus directivos argentinos, manteniendo alianza editorial y financiamiento abierto por socios.</li>
            <li><strong>El Economista (Esecom S.A. / Familia Radonjic):</strong> Diario económico familiar independiente con 75 años de trayectoria (fundado en 1951) que analiza coyuntura financiera, inflación, reservas del BCRA y políticas macroeconómicas. <a href="/guias/quien-es-el-dueno-de-el-economista" class="text-accent hover:underline font-medium">Ver monografía →</a></li>
          </ul>
          <p class="text-xs font-mono mt-2"><a href="/guias/quien-financia-eldiarioar-y-cenital" class="text-accent hover:underline font-semibold">Ver investigación completa: ¿Quién financia a elDiarioAR y Cenital? →</a></p>`
        },
        {
          id: 'medios-publicos-estatales',
          title: '5. Los Medios Públicos y Estatales: Reestructuración y Redefinición',
          bodyHtml: `<p>El sector público experimentó transformaciones radicales a partir de 2024:</p>
          <div class="my-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm font-sans">
            <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A]">
              <div class="font-bold text-slate-900 dark:text-white mb-1">📺 TV Pública (Canal 7)</div>
              <p class="text-slate-600 dark:text-slate-400 text-xs">Señal abierta pionera. Reorganización de programación orientada a eventos deportivos de interés nacional y reducción de emisiones informativas en vivo.</p>
            </div>
            <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A]">
              <div class="font-bold text-slate-900 dark:text-white mb-1">📻 Radio Nacional</div>
              <p class="text-slate-600 dark:text-slate-400 text-xs">Red federal con 49 repetidoras que garantiza cobertura y comunicación institucional en parajes remotos de frontera y zonas rurales.</p>
            </div>
            <div class="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A]">
              <div class="font-bold text-slate-900 dark:text-white mb-1">🏛️ Agencia Télam / APes</div>
              <p class="text-slate-600 dark:text-slate-400 text-xs">La agencia fundada en 1945 fue clausurada en 2024 y reconvertida en una estructura reducida de publicidad y servicios de prensa oficiales.</p>
            </div>
          </div>`
        },
        {
          id: 'la-mirada-exterior',
          title: '6. La Mirada Exterior: La Prensa Internacional sobre Argentina',
          bodyHtml: `<p>Para evitar el aislamiento del debate doméstico, Politicheck monitorea 16 redacciones globales de primer nivel:</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A] space-y-2 text-xs sm:text-sm font-sans">
            <p><strong>El País (España):</strong> Cobertura exhaustiva de la política latinoamericana desde sus redacciones de Madrid y Buenos Aires.</p>
            <p><strong>Financial Times (Reino Unido):</strong> El pulso de los inversores de Wall Street y la City de Londres sobre las reformas de mercado, la deuda soberana y el régimen cambiario.</p>
            <p><strong>BBC Mundo & France 24:</strong> Periodismo explicativo y de contexto social libre de pasiones partidarias locales.</p>
            <p><strong>The Guardian & Le Monde:</strong> Enfoques críticos sobre derechos sociales, preservación ambiental y políticas de desregulación estatal.</p>
          </div>`
        },
        {
          id: 'tabla-comparativa-31-medios',
          title: '7. Matriz de Auditoría Tripartita (31 Medios Monitoreados)',
          bodyHtml: `<p>A continuación se resume la matriz de auditoría cruzada que Politicheck aplica de forma continua sobre los medios que integran la plataforma:</p>
          <div class="my-4 overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-slate-100 dark:bg-slate-900 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th class="p-3">Medio</th>
                  <th class="p-3">Holding / Propietario</th>
                  <th class="p-3">Propiedad</th>
                  <th class="p-3">Ideología</th>
                  <th class="p-3">Factualidad</th>
                  <th class="p-3">Monografía</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Clarín</td>
                  <td class="p-3">Grupo Clarín S.A.</td>
                  <td class="p-3">Corporativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/10 text-blue-600 dark:text-blue-400">Centro-Derecha</span></td>
                  <td class="p-3">Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-clarin" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">La Nación</td>
                  <td class="p-3">S.A. La Nación (Saguier)</td>
                  <td class="p-3">Corporativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/10 text-blue-600 dark:text-blue-400">Derecha</span></td>
                  <td class="p-3">Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-la-nacion" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Infobae</td>
                  <td class="p-3">TXH Medios (Hadad)</td>
                  <td class="p-3">Corporativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-500/10 text-blue-600 dark:text-blue-400">Centro-Derecha</span></td>
                  <td class="p-3">Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-infobae" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Página 12</td>
                  <td class="p-3">Grupo Octubre (SUTERH)</td>
                  <td class="p-3">Sindical</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-red-500/10 text-red-600 dark:text-red-400">Izquierda</span></td>
                  <td class="p-3">Mixta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-pagina-12" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Ámbito Financiero</td>
                  <td class="p-3">Grupo Indalo</td>
                  <td class="p-3">Corporativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-600 dark:text-amber-400">Centro-Izquierda</span></td>
                  <td class="p-3">Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-ambito-financiero" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">El Cronista</td>
                  <td class="p-3">Grupo América</td>
                  <td class="p-3">Corporativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">Centro</span></td>
                  <td class="p-3">Muy Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-grupo-america-el-cronista" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Diario Perfil</td>
                  <td class="p-3">Editorial Perfil</td>
                  <td class="p-3">Corporativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">Centro</span></td>
                  <td class="p-3">Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-editorial-perfil" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-ink">Crónica / BAE Negocios</td>
                  <td class="p-3">Grupo Olmos</td>
                  <td class="p-3">Corporativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-muted text-ink-muted border border-rule">Centro / Centro-Izq.</span></td>
                  <td class="p-3">Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-cronica-grupo-olmos" class="text-accent font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-ink">La Derecha Diario</td>
                  <td class="p-3">Right News Media (Javier Negre)</td>
                  <td class="p-3">Corporativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-muted text-ink-muted border border-rule">Derecha</span></td>
                  <td class="p-3">Mixta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-la-derecha-diario" class="text-accent font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-ink">elDiarioAR</td>
                  <td class="p-3">Prensa Digital S.A. (alianza elDiario.es)</td>
                  <td class="p-3">Suscripción</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-muted text-ink-muted border border-rule">Centro-Izquierda</span></td>
                  <td class="p-3">Alta</td>
                  <td class="p-3"><a href="/guias/quien-financia-eldiarioar-y-cenital" class="text-accent font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-ink">Cenital</td>
                  <td class="p-3">P35SUR S.R.L. (Iván Schargrodsky)</td>
                  <td class="p-3">Membresía</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-muted text-ink-muted border border-rule">Centro</span></td>
                  <td class="p-3">Muy Alta</td>
                  <td class="p-3"><a href="/guias/quien-financia-eldiarioar-y-cenital" class="text-accent font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-ink">La Izquierda Diario</td>
                  <td class="p-3">PTS / Nuevas Noticias Coop. de Trab. Ltda.</td>
                  <td class="p-3">Partidario / Cooperativo</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-muted text-ink-muted border border-rule">Izquierda</span></td>
                  <td class="p-3">Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-la-izquierda-diario" class="text-accent font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-ink">El Economista</td>
                  <td class="p-3">Esecom S.A. (Familia Radonjic)</td>
                  <td class="p-3">Familiar Independiente</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-surface-muted text-ink-muted border border-rule">Centro</span></td>
                  <td class="p-3">Muy Alta</td>
                  <td class="p-3"><a href="/guias/quien-es-el-dueno-de-el-economista" class="text-accent font-mono text-[11px] hover:underline">Ver Guía →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Financial Times</td>
                  <td class="p-3">Nikkei Inc. (Japón)</td>
                  <td class="p-3">Internacional</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">Centro</span></td>
                  <td class="p-3">Muy Alta</td>
                  <td class="p-3"><a href="/metodologia" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Metodología →</a></td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">El País</td>
                  <td class="p-3">Grupo PRISA (España)</td>
                  <td class="p-3">Internacional</td>
                  <td class="p-3"><span class="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-500/10 text-amber-600 dark:text-amber-400">Centro-Izquierda</span></td>
                  <td class="p-3">Muy Alta</td>
                  <td class="p-3"><a href="/metodologia" class="text-sky-600 dark:text-sky-400 font-mono text-[11px] hover:underline">Metodología →</a></td>
                </tr>
              </tbody>
            </table>
          </div>`
        },
        {
          id: 'metodologia-politicheck',
          title: '8. Cómo audita Politicheck el Sesgo de Cobertura en Tiempo Real',
          bodyHtml: `<p>A diferencia de los monitores tradicionales que emiten veredictos subjetivos, Politicheck procesa de manera automatizada las portadas de los 31 diarios cada 60 minutos mediante modelos avanzados de procesamiento del lenguaje natural (Google Gemini):</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A] space-y-2 text-xs sm:text-sm font-sans">
            <p><strong>1. Clustering de Hechos Centrales:</strong> Agrupa todas las notas que cubren exactamente el mismo acontecimiento, contrastando hasta 8 redacciones en simultáneo.</p>
            <p><strong>2. Barra de Espectro Editorial:</strong> Calcula determinísticamente el porcentaje de encuadre correspondiente a <em>Oficialismo</em>, <em>Centro-Datos</em> y <em>Oposición</em> ponderando la jerarquía visual de la noticia en la portada de cada diario.</p>
            <p><strong>3. Independencia Absoluta ($0 de pauta):</strong> La plataforma se financia exclusivamente de forma cívica, garantizando neutralidad algorítmica y apego estricto a las fuentes primarias.</p>
          </div>
          <p>Para conocer la fórmula matemática y las fuentes de datos, consultá nuestra <a href="/metodologia" class="text-sky-600 dark:text-sky-400 font-semibold hover:underline">Página Institucional de Metodología</a>.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-clarin',
    title: '¿Quién es el Dueño de Clarín? Estructura del Grupo, Accionistas y Línea Editorial',
    subtitle: 'Radiografía societaria y periodística de Grupo Clarín S.A.: quiénes integran GC Dominio S.A., empresas controladas y cómo se audita su sesgo informativo.',
    kicker: 'Cuaderno 01 • Estructura de Medios',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '12 de Octubre, 2026',
    updatedAt: '12 de Octubre, 2026',
    isoPublishedAt: '2026-10-12T00:00:00Z',
    isoUpdatedAt: '2026-10-12T00:00:00Z',
    readTimeMinutes: 7,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Clarín',
    faqTitle: 'Dudas Habituales sobre la Propiedad de Clarín',
    excerpt: 'El diario Clarín pertenece a Grupo Clarín S.A., con control mayoritario de Héctor Magnetto, José Aranda, Lucio Pagliaro y los herederos de Ernestina Herrera de Noble a través de GC Dominio S.A.',
    heroImageUrl: '/images/guias/quien-es-el-dueno-de-clarin.jpg',
    imageCaption: 'Sede del Grupo Clarín en la Ciudad de Buenos Aires. Foto: Guillermo Tomoyose (CC BY 2.0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Comisión Nacional de Valores (CNV Argentina)',
      'Bolsas y Mercados Argentinos (BYMA)',
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'AllSides & Media Bias/Fact Check (MBFC)'
    ],
    metaTitle: '¿Quién es el Dueño de Clarín y TN? Accionistas y Grupo Clarín',
    metaDescription: 'Héctor Magnetto, Aranda, Pagliaro y los herederos Noble controlan Grupo Clarín (TN, El Trece). Accionistas reales, estructura y sesgo editorial.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-clarin',
    targetSnippet: 'El diario Clarín pertenece al Grupo Clarín S.A. Su control accionario mayoritario está en manos de Héctor Magnetto, José Antonio Aranda, Lucio Pagliaro y los herederos de Ernestina Herrera de Noble mediante la sociedad GC Dominio S.A. (70,99% de derechos de voto).',
    faq: [
      {
        question: '¿Quién es el dueño del diario Clarín?',
        answer: 'El diario Clarín pertenece a Grupo Clarín S.A., controlado mayoritariamente por GC Dominio S.A., sociedad cuyos titulares principales son Héctor Magnetto, José Antonio Aranda, Lucio Rafael Pagliaro y los hijos herederos de Ernestina Herrera de Noble (Marcela y Felipe Noble Herrera).'
      },
      {
        question: '¿El Estado argentino tiene acciones en Clarín?',
        answer: 'Sí. A través del Fondo de Garantía de Sustentabilidad (FGS) de la ANSES, el Estado Nacional conserva un 8,9% del capital social ordinario, participación heredada en 2008 tras la estatización de los fondos de las AFJP. Dicho paquete minoritario no otorga control de la línea editorial.'
      },
      {
        question: '¿Clarín es dueño de Telecom y de la señal TN?',
        answer: 'Sí. En el área audiovisual, Artear (Artes Radiotelevisivas Argentinas) opera Canal 13 y la señal Todo Noticias (TN). En telecomunicaciones, los mismos accionistas controlan Cablevisión Holding S.A., empresa con participación determinante en Telecom Argentina y Personal.'
      },
      {
        question: '¿Dónde puedo comparar las noticias de Clarín con otros diarios?',
        answer: 'En Politicheck (www.politicheck.com.ar), plataforma cívica donde cada noticia de portada se analiza junto a más de 30 redacciones con una barra de espectro editorial tripartito (oficialismo, centro y oposición).'
      }
    ],
    content: {
      leadHtml: `<p class="text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-200">
        <strong>¿Quién es el dueño de Clarín?</strong> El diario Clarín pertenece al <strong>Grupo Clarín S.A.</strong>, el conglomerado de medios y telecomunicaciones más influyente de Argentina. El control accionario mayoritario y la dirección ejecutiva están en manos de un consorcio histórico liderado por <strong>Héctor Magnetto</strong>, junto a <strong>José Antonio Aranda</strong>, <strong>Lucio Rafael Pagliaro</strong> y los herederos de <strong>Ernestina Herrera de Noble</strong>. A través de la sociedad controlante GC Dominio S.A., este grupo retiene más del <strong>70% de los derechos de voto</strong> corporativos.
      </p>
      <p class="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
        Comprender la estructura de propiedad del diario no es un mero ejercicio societario: es la clave metodológica para analizar cómo construye su agenda de noticias, qué intereses empresariales defiende y de qué manera condiciona el debate público en el país.
      </p>`,
      sections: [
        {
          id: 'composicion-accionaria',
          title: '1. Composición Accionaria: ¿Quiénes tienen las acciones de Clarín?',
          bodyHtml: `<p>A diferencia de los portales informativos unipersonales o los diarios sostenidos exclusivamente por pauta gubernamental, Clarín es una sociedad anónima abierta que cotiza en Bolsas y Mercados Argentinos (BYMA) y en el mercado bursátil internacional.</p>
          <p>No obstante, su estructura societaria está blindada mediante un esquema de acciones con derechos de voto diferenciados. De acuerdo con los balances públicos presentados ante la <strong>Comisión Nacional de Valores (CNV)</strong> y los relevamientos del <strong>Media Ownership Monitor (MOM / Reporteros Sin Fronteras)</strong>, la propiedad se divide en tres bloques principales:</p>
          
          <div class="overflow-x-auto my-6 border border-slate-200 dark:border-slate-800 rounded-xl">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-slate-100 dark:bg-slate-900/80 font-mono text-[11px] text-slate-700 dark:text-slate-300 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th class="p-3 sm:p-4">Accionista / Grupo</th>
                  <th class="p-3 sm:p-4 text-center">Capital Aprox.</th>
                  <th class="p-3 sm:p-4">Rol y Toma de Decisiones</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td class="p-3 sm:p-4 font-semibold text-slate-900 dark:text-white">GC Dominio S.A.<br><span class="text-[10px] text-slate-500 font-normal">Magnetto, Noble Herrera, Aranda, Pagliaro</span></td>
                  <td class="p-3 sm:p-4 font-mono font-bold text-center text-slate-950 dark:text-slate-100">70,99%</td>
                  <td class="p-3 sm:p-4">Control societario absoluto, designación del directorio y conducción editorial estratégica.</td>
                </tr>
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td class="p-3 sm:p-4 font-semibold text-slate-900 dark:text-white">Flotante Bursátil / Inversores Privados<br><span class="text-[10px] text-slate-500 font-normal">Acciones Clase B en BYMA</span></td>
                  <td class="p-3 sm:p-4 font-mono font-bold text-center text-slate-950 dark:text-slate-100">20,11%</td>
                  <td class="p-3 sm:p-4">Inversores institucionales, fondos y accionistas individuales de mercado sin peso en la dirección.</td>
                </tr>
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td class="p-3 sm:p-4 font-semibold text-slate-900 dark:text-white">FGS - ANSES (Estado Nacional)<br><span class="text-[10px] text-slate-500 font-normal">Estatización AFJP 2008</span></td>
                  <td class="p-3 sm:p-4 font-mono font-bold text-center text-slate-950 dark:text-slate-100">8,90%</td>
                  <td class="p-3 sm:p-4">Participación patrimonial estatal pasiva; no ejerce injerencia editorial directa.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4 class="font-editorial text-lg font-bold text-slate-950 dark:text-white mt-4 mb-2">Los cuatro nombres clave del directorio</h4>
          <ul class="space-y-2 list-disc pl-5 text-sm text-slate-700 dark:text-slate-300">
            <li><strong>Héctor Magnetto:</strong> Histórico CEO y presidente ejecutivo del holding. Considerado por analistas como el artífice de la transformación del diario en multimedios y su posterior salto a las telecomunicaciones.</li>
            <li><strong>Familia Noble Herrera (Marcela y Felipe Noble Herrera):</strong> Hijos y herederos de Ernestina Herrera de Noble, quien asumió la conducción tras la muerte de Roberto Noble en 1969.</li>
            <li><strong>José Antonio Aranda:</strong> Vicepresidente y directivo clave enfocado en la administración interna y diversificación agropecuaria del grupo.</li>
            <li><strong>Lucio Rafael Pagliaro:</strong> Director estratégico orientado a la comercialización publicitaria, producción audiovisual y marketing.</li>
          </ul>`
        },
        {
          id: 'empresas-del-grupo',
          title: '2. El Ecosistema Corporativo: ¿Qué otras empresas integran el Grupo Clarín?',
          bodyHtml: `<p>El diario impreso y el sitio web <code>clarin.com</code> representan solo la cabecera gráfica de un conglomerado que abarca televisión abierta, televisión de cable, señales de radio, agencias de noticias e industrias gráficas.</p>
          <p>En el periodo 2016-2017, el grupo completó una división corporativa estratégica entre <strong>Grupo Clarín S.A.</strong> (medios periodísticos y contenidos) y <strong>Cablevisión Holding S.A.</strong> (telecomunicaciones y conectividad con Telecom Argentina y Personal). Ambas entidades conservan a los mismos accionistas de referencia.</p>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1420]">
              <div class="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Prensa & Digital</div>
              <ul class="space-y-1 text-sm text-slate-800 dark:text-slate-200 font-medium">
                <li>• Diario Clarín (y Clarín.com)</li>
                <li>• Diario Deportivo Olé</li>
                <li>• Revista Viva y Revista Ñ</li>
                <li>• Participación en Papel Prensa S.A.</li>
              </ul>
            </div>
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1420]">
              <div class="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Televisión & Radio</div>
              <ul class="space-y-1 text-sm text-slate-800 dark:text-slate-200 font-medium">
                <li>• Artear (Canal 13 y El Doce de Córdoba)</li>
                <li>• Todo Noticias (TN)</li>
                <li>• Radio Mitre (AM 790)</li>
                <li>• La 100 (FM 99.9)</li>
              </ul>
            </div>
          </div>`
        },
        {
          id: 'linea-editorial-y-sesgo',
          title: '3. ¿Qué línea editorial tiene Clarín? Auditoría de Sesgo e Ideología',
          bodyHtml: `<p>En el estándar internacional de auditoría cruzada que aplica Politicheck siguiendo a <strong>Media Bias/Fact Check (MBFC)</strong> y <strong>AllSides</strong>, el diario Clarín se posiciona en las siguientes coordenadas:</p>
          <ul class="space-y-3 my-4 text-sm text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <span class="inline-block w-2 h-2 rounded-full bg-sky-500 mt-2 shrink-0"></span>
              <div><strong>Sesgo Editorial de Base:</strong> Clasificado como <em>Centro-Derecha</em> con rol contextual de <em>Oposición de Contraste</em>. Manifiesta una línea institucionalista y republicana con énfasis en la libertad de mercado, históricamente enfrentado a los gobiernos peronistas/kirchneristas y manteniendo una postura analítica y de fiscalización sobre la actual gestión libertaria.</div>
            </li>
            <li class="flex items-start gap-2">
              <span class="inline-block w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
              <div><strong>Calidad Factual:</strong> Calificada como <em>Alta</em>. Dispone de un plantel profesional consolidado y rigurosidad documental en datos duros, aunque con fuerte utilización del encuadre adjetival en títulos principales.</div>
            </li>
            <li class="flex items-start gap-2">
              <span class="inline-block w-2 h-2 rounded-full bg-slate-500 mt-2 shrink-0"></span>
              <div><strong>Modelo de Financiamiento:</strong> <em>Privado Corporativo</em>. Sustentado en suscripciones digitales pagas, publicidad privada, eventos corporativos y ventas gráficas, sin dependencia crítica de pauta estatal.</div>
            </li>
          </ul>`
        },
        {
          id: 'encuadre-y-framing',
          title: '4. ¿Cómo opera el Encuadre (Framing) en las portadas de Clarín?',
          bodyHtml: `<p>El sesgo mediático contemporáneo casi nunca se basa en la invención de noticias falsas, sino en la elección del <strong>encuadre (framing)</strong>: la decisión deliberada de qué ángulo enfatizar de un hecho y qué aristas relegar al final del texto.</p>
          <p>Por ejemplo, ante un anuncio económico oficial sobre el índice de inflación o un balance fiscal:</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A] space-y-2 text-xs sm:text-sm font-sans">
            <p><strong>Enfoque de Clarín:</strong> Suele priorizar el impacto del costo de vida en el consumo de la clase media, la advertencia de consultoras privadas o las tensiones políticas de gabinete.</p>
            <p><strong>Enfoque oficialista:</strong> Suele remarcar la desaceleración del IPC y el logro fiscal del superávit primario.</p>
            <p><strong>Enfoque de izquierda / sindical:</strong> Suele enfatizar la pérdida del poder adquisitivo de jubilaciones y salarios y las protestas gremiales.</p>
          </div>
          <p>Al contrastar Clarín con otros medios, la clave ciudadana no es dejar de leerlo, sino <strong>cruzarlo</strong> con redacciones de otros encuadres para acceder a la totalidad de los datos.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-la-nacion',
    title: '¿Quién es el Dueño de La Nación? Familia Saguier, Accionistas y Tradición Centenaria',
    subtitle: 'La historia societaria de S.A. La Nación: de los descendientes de Bartolomé Mitre al control de la familia Saguier (MNMS Holding), el canal LN+ y su perfil conservador institucional.',
    kicker: 'Cuaderno 02 • Estructura de Medios',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '12 de Octubre, 2026',
    updatedAt: '12 de Octubre, 2026',
    isoPublishedAt: '2026-10-12T00:00:00Z',
    isoUpdatedAt: '2026-10-12T00:00:00Z',
    readTimeMinutes: 7,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'La Nación',
    faqTitle: 'Dudas Habituales sobre la Propiedad de La Nación',
    excerpt: 'El diario La Nación y la señal LN+ pertenecen a S.A. La Nación, con control mayoritario de la familia Saguier a través de MNMS Holding.',
    heroImageUrl: '/images/guias/quien-es-el-dueno-de-la-nacion.jpg',
    imageCaption: 'Torre Bouchard Plaza en el centro porteño, histórica sede de S.A. La Nación. Foto: Roberto Fiadone (CC BY-SA 4.0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Inspección General de Justicia (IGJ Argentina)',
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'AllSides & Media Bias/Fact Check (MBFC)'
    ],
    metaTitle: '¿Quién es el Dueño de La Nación y LN+? Familia Saguier y Accionistas',
    metaDescription: 'La familia Saguier (MNMS Holding) controla Diario La Nación y La Nación Más (LN+). Accionistas, vínculo con Mitre y su línea editorial en Argentina.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-la-nacion',
    targetSnippet: 'El diario La Nación y la señal LN+ pertenecen a S.A. La Nación, controlada mayoritariamente por la familia Saguier (a través de MNMS Holding), descendientes de Josefina Mitre, junto a inversores privados del ámbito financiero.',
    faq: [
      {
        question: '¿Quién es el dueño de Diario La Nación y LN+?',
        answer: 'Pertenecen a la empresa S.A. La Nación. La mayoría accionaria está en manos de la familia Saguier a través de la sociedad MNMS Holding, presidida por Julio César Saguier, con Fernán Saguier como director periodístico.'
      },
      {
        question: '¿Mauricio Macri es dueño o accionista de La Nación?',
        answer: 'En los registros formales de accionistas presentados ante los organismos oficiales (IGJ) no figura Mauricio Macri como titular de acciones. Tanto el expresidente como el directorio de La Nación han desmentido categóricamente su participación societaria formal, aunque se ha debatido públicamente el rol de inversores privados en el crecimiento de la señal LN+.'
      },
      {
        question: '¿Clarín y La Nación son del mismo grupo económico?',
        answer: 'No. Son empresas completamente independientes y competidoras. La Nación pertenece a la familia Saguier y Clarín al Grupo Clarín S.A. Solo comparten participación societaria en empresas auxiliares como la fabricante Papel Prensa S.A. y la feria agropecuaria Expoagro.'
      },
      {
        question: '¿Dónde puedo comparar las noticias de La Nación con otros diarios?',
        answer: 'En Politicheck (www.politicheck.com.ar), donde podés comparar en tiempo real el encuadre de La Nación con Clarín, Infobae, Página 12 y más de 30 medios con una barra de espectro editorial tripartito.'
      }
    ],
    content: {
      leadHtml: `<p class="text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-200">
        <strong>¿Quién es el dueño de La Nación?</strong> El diario La Nación y la señal televisiva LN+ pertenecen a la empresa <strong>S.A. La Nación</strong>. El control accionario mayoritario y la conducción estratégica están en manos de la <strong>familia Saguier</strong> (a través de la sociedad MNMS Holding), emparentada con la familia fundadora del prócer <strong>Bartolomé Mitre</strong>. El directorio está encabezado por los hermanos <strong>Julio César</strong>, <strong>Fernán</strong> y <strong>Luis Saguier</strong>, junto a un consorcio de accionistas privados e inversores institucionales vinculados a las finanzas y el agro.
      </p>
      <p class="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
        Fundado en 1870, La Nación es el segundo periódico más antiguo de la Argentina con circulación continua y una de las instituciones periodísticas más influyentes en la conformación de la opinión pública nacional.
      </p>`,
      sections: [
        {
          id: 'composicion-accionaria',
          title: '1. Composición Accionaria: De los Mitre al control de la familia Saguier',
          bodyHtml: `<p>Durante más de un siglo, el control de La Nación estuvo reservado de forma casi exclusiva a los descendientes directos de Bartolomé Mitre. Sin embargo, en las últimas tres décadas, la dispersión hereditaria y la necesidad de capitalización derivaron en una reestructuración societaria profunda.</p>
          <p>De acuerdo con los registros de la <strong>Inspección General de Justicia (IGJ)</strong> y los relevamientos del <strong>Media Ownership Monitor (MOM / Reporteros Sin Fronteras)</strong>, la propiedad se divide en tres bloques principales:</p>
          
          <div class="overflow-x-auto my-6 border border-slate-200 dark:border-slate-800 rounded-xl">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-slate-100 dark:bg-slate-900/80 font-mono text-[11px] text-slate-700 dark:text-slate-300 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th class="p-3 sm:p-4">Accionista / Sociedad</th>
                  <th class="p-3 sm:p-4 text-center">Participación Est.</th>
                  <th class="p-3 sm:p-4">Rol y Función Corporativa</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td class="p-3 sm:p-4 font-semibold text-slate-900 dark:text-white">MNMS Holding (Familia Saguier)<br><span class="text-[10px] text-slate-500 font-normal">Julio César, Fernán y Luis Saguier</span></td>
                  <td class="p-3 sm:p-4 font-mono font-bold text-center text-slate-950 dark:text-slate-100">>65%</td>
                  <td class="p-3 sm:p-4">Mayoría de control, presidencia del directorio y orientación editorial e institucional.</td>
                </tr>
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td class="p-3 sm:p-4 font-semibold text-slate-900 dark:text-white">Descendientes Familia Mitre<br><span class="text-[10px] text-slate-500 font-normal">Ramas familiares históricas</span></td>
                  <td class="p-3 sm:p-4 font-mono font-bold text-center text-slate-950 dark:text-slate-100">~15%</td>
                  <td class="p-3 sm:p-4">Participación accionaria minoritaria y pasiva sin intervención ejecutiva diaria.</td>
                </tr>
                <tr class="hover:bg-slate-50 dark:hover:bg-slate-900/40">
                  <td class="p-3 sm:p-4 font-semibold text-slate-900 dark:text-white">Inversores Privados & Fideicomisos<br><span class="text-[10px] text-slate-500 font-normal">Aportes financieros para LN+</span></td>
                  <td class="p-3 sm:p-4 font-mono font-bold text-center text-slate-950 dark:text-slate-100">~20%</td>
                  <td class="p-3 sm:p-4">Inversores institucionales del sector agropecuario, financiero y audiovisual.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4 class="font-editorial text-lg font-bold text-slate-950 dark:text-white mt-4 mb-2">Los referentes de la conducción</h4>
          <p class="text-sm text-slate-700 dark:text-slate-300 mb-2">Los hermanos Saguier son bisnietos de Bartolomé Mitre a través de su hija Josefina Mitre. Tras consolidar su posición en los años 90:</p>
          <ul class="space-y-2 list-disc pl-5 text-sm text-slate-700 dark:text-slate-300">
            <li><strong>Julio César Saguier:</strong> Presidente del directorio de S.A. La Nación y responsable de las decisiones institucionales y estratégicas.</li>
            <li><strong>Fernán Saguier:</strong> Director periodístico de Diario La Nación, a cargo de la línea informativa gráfica, digital y proyectos de investigación.</li>
            <li><strong>Luis Saguier:</strong> Directivo enfocado en diversificación comercial, eventos corporativos y nuevos negocios.</li>
          </ul>`
        },
        {
          id: 'ecosistema-de-negocios',
          title: '2. El Ecosistema de Negocios: Más allá del papel impreso',
          bodyHtml: `<p>La Nación ha diversificado sustancialmente sus fuentes de ingresos, transformándose de una editora tradicional en una compañía integral de medios, contenidos, gastronomía y entretenimiento en vivo:</p>
          
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1420]">
              <div class="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Prensa & Televisión</div>
              <ul class="space-y-1 text-sm text-slate-800 dark:text-slate-200 font-medium">
                <li>• Diario La Nación y LaNacion.com.ar</li>
                <li>• Señal de televisión y streaming LN+</li>
                <li>• Revista Rolling Stone Argentina</li>
                <li>• Revistas Lugares, Ohlalá! y Living</li>
              </ul>
            </div>
            <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1420]">
              <div class="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">Entretenimiento & Agro</div>
              <ul class="space-y-1 text-sm text-slate-800 dark:text-slate-200 font-medium">
                <li>• Concesión Movistar Arena (CABA)</li>
                <li>• Co-propiedad de Expoagro (con Clarín)</li>
                <li>• Club LA NACION (programa de fidelización)</li>
                <li>• Participación en Papel Prensa S.A.</li>
              </ul>
            </div>
          </div>`
        },
        {
          id: 'linea-editorial-y-sesgo',
          title: '3. ¿Qué línea editorial tiene La Nación? Auditoría de Sesgo e Ideología',
          bodyHtml: `<p>En la metodología de auditoría cruzada de Politicheck basada en <strong>AllSides</strong> y <strong>Media Bias/Fact Check (MBFC)</strong>, La Nación se ubica en las siguientes coordenadas:</p>
          <ul class="space-y-3 my-4 text-sm text-slate-700 dark:text-slate-300">
            <li class="flex items-start gap-2">
              <span class="inline-block w-2 h-2 rounded-full bg-sky-500 mt-2 shrink-0"></span>
              <div><strong>Sesgo Editorial de Base:</strong> Clasificado como <em>Derecha / Centro-Derecha</em>. Línea institucionalista, republicana y conservadora en lo cultural, defensora de la libre empresa, el sector agroexportador y la integración comercial con Occidente.</div>
            </li>
            <li class="flex items-start gap-2">
              <span class="inline-block w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
              <div><strong>Calidad Factual:</strong> Calificada como <em>Alta</em>. Sus investigaciones cuentan con acreditación documental rigurosa y un cuerpo de columnistas de referencia en economía, política exterior y análisis judicial.</div>
            </li>
            <li class="flex items-start gap-2">
              <span class="inline-block w-2 h-2 rounded-full bg-slate-500 mt-2 shrink-0"></span>
              <div><strong>Modelo de Financiamiento:</strong> <em>Privado Corporativo</em>. Apoyado en una base masiva de suscriptores digitales (Club LA NACION y muros de pago), publicidad comercial y el negocio del entretenimiento.</div>
            </li>
          </ul>`
        },
        {
          id: 'caso-macri-ln-mas',
          title: '4. ¿Mauricio Macri es dueño de La Nación o de LN+?',
          bodyHtml: `<p>Uno de los interrogantes más recurrentes en el debate político argentino es si el expresidente <strong>Mauricio Macri</strong> posee acciones en La Nación o en su señal televisiva LN+.</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A] space-y-2 text-xs sm:text-sm font-sans">
            <p><strong>Lo que indican los registros societarios:</strong> En los expedientes oficiales presentados ante la Inspección General de Justicia no figura Mauricio Macri como accionista formal de S.A. La Nación. La titularidad mayoritaria corresponde a la familia Saguier (MNMS Holding).</p>
            <p><strong>El origen de las versiones:</strong> Surgieron a partir de 2021 con la incorporación de figuras periodísticas afines al espacio de Juntos por el Cambio en horario central de LN+, lo que motivó señalamientos de sectores opositores.</p>
            <p><strong>Desmentida oficial:</strong> Tanto el directorio de La Nación presidido por Julio César Saguier como el propio expresidente han desmentido formalmente cualquier participación accionaria en la compañía.</p>
          </div>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-infobae',
    title: '¿Quién es el Dueño de Infobae? De Daniel Hadad a su Expansión Panregional',
    subtitle: 'Cómo se financia y gestiona el portal de noticias más leído del habla hispana: modelo de negocio, redacciones internacionales y línea de centro.',
    kicker: 'Cuaderno 03 • Estructura de Medios',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '12 de Octubre, 2026',
    updatedAt: '12 de Octubre, 2026',
    isoPublishedAt: '2026-10-12T00:00:00Z',
    isoUpdatedAt: '2026-10-12T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Infobae',
    faqTitle: 'Dudas Habituales sobre la Propiedad de Infobae',
    excerpt: 'El portal Infobae pertenece al periodista y empresario Daniel Hadad, quien lo fundó en 2002 como un medio nativo digital sin edición de papel.',
    heroImageUrl: '/images/guias/quien-es-el-dueno-de-infobae.jpg',
    imageCaption: 'Daniel Hadad, periodista y fundador de Infobae. Foto: Coconuto (CC0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Comscore Global Media Metrix Multi-Platform',
      'Reuters Institute for the Study of Journalism (Oxford)',
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'AllSides & Media Bias/Fact Check (MBFC)'
    ],
    metaTitle: '¿Quién es el Dueño de Infobae? Daniel Hadad y Sesgo Editorial',
    metaDescription: 'Daniel Hadad es el dueño de Infobae. Conocé a quién pertenece, cómo se financia sin muro de pago y si su línea editorial es de centro, derecha o izquierda.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-infobae',
    targetSnippet: 'El portal Infobae pertenece en su totalidad al periodista y empresario Daniel Hadad, quien lo fundó en 2002. Opera como un medio nativo digital sin rotativas de papel, con redacciones activas en Argentina, México, Colombia, España, Perú y Estados Unidos.',
    faq: [
      {
        question: '¿Quién es el dueño del portal Infobae?',
        answer: 'Infobae pertenece en su totalidad al periodista y empresario argentino Daniel Hadad a través de las sociedades Infobae América y TXH Medios, ejerciendo la presidencia ejecutiva y la conducción editorial.'
      },
      {
        question: '¿Infobae es de derecha o de izquierda?',
        answer: 'En la auditoría de Politicheck, Infobae se ubica mayormente en el espectro de Centro / Datos en política local, combinando cobertura de alto volumen y tono institucional, aunque en política exterior (EE.UU., Israel, Venezuela) suele adoptar una postura más pro-occidental y liberal.'
      },
      {
        question: '¿Infobae es un medio argentino o extranjero?',
        answer: 'Nació en Argentina en 2002 con sede fundacional en Buenos Aires, pero hoy opera como una red panregional con redacciones autónomas en Ciudad de México, Bogotá, Madrid, Lima y Miami.'
      },
      {
        question: '¿Mauricio Macri o fondos extranjeros tienen acciones en Infobae?',
        answer: 'No. No existen registros societarios de participación de Mauricio Macri ni de fondos de Wall Street. Daniel Hadad ha manifestado en reiteradas oportunidades que mantiene la compañía 100% privada para preservar la agilidad de decisión.'
      },
      {
        question: '¿Cómo se financia Infobae si todas sus notas son gratuitas?',
        answer: 'Se financia mediante subastas de publicidad programática masiva (Google Ad Manager / RTB), patrocinios corporativos y facturación diversificada en divisas (dólares y euros), sin muros de pago por suscripción.'
      },
      {
        question: '¿Dónde puedo comparar las noticias de Infobae con Clarín y La Nación?',
        answer: 'En Politicheck (www.politicheck.com.ar), donde podés auditar en tiempo real cómo titula Infobae frente a más de 30 redacciones con una barra de espectro editorial tripartito.'
      }
    ],
    content: {
      leadHtml: `<p class="text-base sm:text-lg leading-relaxed text-slate-800 dark:text-slate-200">
        <strong>¿Quién es el dueño de Infobae?</strong> El portal de noticias Infobae pertenece en su totalidad al periodista y empresario argentino <strong>Daniel Hadad</strong>, quien lo fundó en el año 2002. A diferencia de conglomerados tradicionales como Grupo Clarín o S.A. La Nación, Infobae nació como un medio <strong>100% nativo digital</strong>, sin edición impresa en papel. Hadad conserva el control accionario absoluto y la presidencia ejecutiva del grupo matriz (Infobae América / TXH Medios), con redacciones periodísticas propias en <strong>Argentina, México, Colombia, España, Perú y Estados Unidos (Miami)</strong>.
      </p>
      <p class="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
        Su modelo representa el caso más exitoso de internacionalización de un medio digital nacido en el Cono Sur: un portal de acceso libre que compite de igual a igual en métricas de tráfico global frente a gigantes centenarios.
      </p>`,
      sections: [
        {
          id: 'origen-sociedad',
          title: '1. El Origen de Infobae: De la venta de C5N y Radio 10 al imperio digital',
          bodyHtml: `<p>A comienzos de la década de 2000, Daniel Hadad era uno de los empresarios audiovisuales más influyentes de la Argentina. Su conglomerado incluía la histórica <strong>Radio 10</strong> (líder absoluta de audiencia en AM), las emisoras FM Mega 98.3, Pop Radio y Vale 97.5, el canal de aire Canal 9 (vendido posteriormente a Albavisión) y la señal de cable <strong>C5N</strong>, creada en 2007 para competir frente a TN.</p>
          <p>En abril de 2012, en un escenario de fuerte polarización política y presiones regulatorias, Hadad concretó un movimiento estratégico decisivo: <strong>vendió la totalidad de sus radios y el canal C5N al Grupo Indalo</strong> (Cristóbal López y Fabián De Sousa).</p>
          <p>Sin embargo, en el acuerdo de venta Hadad fijó una condición innegociable: <strong>se quedó exclusivamente con Infobae</strong>. Mientras el resto del mercado trataba a internet como un subproducto de bajo costo, Hadad reinvirtió el capital de la transacción en tecnología cloud, ingenieros de datos y periodistas digitales.</p>`
        },
        {
          id: 'estructura-y-modelo-de-negocio',
          title: '2. Estructura Societaria y Finanzas: ¿Quién financia a Infobae?',
          bodyHtml: `<p>A diferencia de Grupo Clarín (que cotiza en bolsa con acciones públicas) o La Nación (propiedad de un consorcio familiar multigeneracional), Infobae es una sociedad de control cerrado y personalista.</p>
          <p>De acuerdo con los relevamientos del <strong>Media Ownership Monitor (MOM / Reporteros Sin Fronteras)</strong> y el <strong>Reuters Institute (Universidad de Oxford)</strong>, la estructura societaria se sintetiza en el siguiente esquema:</p>
          
          <div class="overflow-x-auto my-6 border border-slate-200 dark:border-slate-800 rounded-xl">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-slate-100 dark:bg-slate-900/80 font-mono text-[11px] text-slate-700 dark:text-slate-300 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th class="p-3">Entidad / Accionista</th>
                  <th class="p-3">Rol Societario</th>
                  <th class="p-3">Participación</th>
                  <th class="p-3">Sede Operativa</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 dark:divide-slate-800/80 text-slate-700 dark:text-slate-300">
                <tr class="bg-white dark:bg-slate-900/40 font-medium">
                  <td class="p-3 font-semibold text-slate-900 dark:text-white">Daniel Hadad</td>
                  <td class="p-3">Fundador, CEO y Presidente Ejecutivo</td>
                  <td class="p-3 font-mono font-bold text-sky-700 dark:text-sky-400">~100%</td>
                  <td class="p-3">Buenos Aires / Miami</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold">Infobae América / TXH Medios</td>
                  <td class="p-3">Holding paraguas regional</td>
                  <td class="p-3 font-mono">100% filial</td>
                  <td class="p-3">Delaware (EE.UU.) y CABA</td>
                </tr>
                <tr class="bg-slate-50/50 dark:bg-slate-900/20">
                  <td class="p-3 font-semibold">Inversores Externos / Fondos</td>
                  <td class="p-3">Sin participación registrada</td>
                  <td class="p-3 font-mono">0%</td>
                  <td class="p-3">Compañía de capital cerrado</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <p><strong>¿Cómo monetiza sin cobrar suscripción?</strong> Infobae opera con un modelo de acceso 100% libre. Su financiamiento descansa sobre subastas de publicidad programática (Google Ad Manager / RTB), patrocinios corporativos y branded content en múltiples monedas (dólares, euros, pesos mexicanos y colombianos), lo que le otorga resiliencia frente a las fluctuaciones cambiarias de Argentina.</p>`
        },
        {
          id: 'expansion-panregional',
          title: '3. La Expansión Panregional: El medio en español más leído del mundo',
          bodyHtml: `<p>El rasgo que diferencia a Infobae de otros portales es su arquitectura descentralizada. En lugar de limitarse a exportar noticias argentinas, montó redacciones con periodistas locales en cada mercado:</p>
          <ul class="list-disc pl-5 space-y-1 my-3 text-xs sm:text-sm">
            <li><strong>Infobae Argentina:</strong> Sede central en el barrio porteño de Palermo, con más de 200 redactores y mesa audiovisual continua.</li>
            <li><strong>Infobae México (2019):</strong> Disputa los primeros puestos de audiencia con El Universal y Reforma.</li>
            <li><strong>Infobae Colombia:</strong> Cobertura de política, economía y orden público en Bogotá y Medellín.</li>
            <li><strong>Infobae España (2023):</strong> Desembarco en Madrid para disputar audiencia frente a El País y El Mundo.</li>
            <li><strong>Infobae América (Miami):</strong> Foco en el voto latino en EE.UU., geopolítica continental y derechos humanos en Cuba y Venezuela.</li>
          </ul>
          <p>Según auditorías de <strong>Comscore MMX</strong>, el portal promedia entre <strong>45 y 55 millones de usuarios únicos mensuales</strong> en todo el planeta.</p>`
        },
        {
          id: 'encuadre-y-framing',
          title: '4. Línea Editorial y Análisis de Encuadre (Framing) en Politicheck',
          bodyHtml: `<p>En las auditorías de encuadre de Politicheck, Infobae se sitúa habitualmente en el <strong>Centro / Centro-Derecha institucional</strong>, caracterizado por:</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A] space-y-2 text-xs sm:text-sm font-sans">
            <p><strong>Política Argentina:</strong> No responde a una bandera partidaria unívoca. Suele mantener un tono pragmático, con amplio espacio a ministros del gobierno libertario y referentes opositores, privilegiando el minuto a minuto y los entretelones de poder.</p>
            <p><strong>Economía:</strong> Cobertura favorable a la inversión privada, equilibrio fiscal y desregulación económica.</p>
            <p><strong>Geopolítica Continental:</strong> Clara alineación con la política exterior de Estados Unidos, Israel y la Unión Europea, con un encuadre severamente crítico de los regímenes de Venezuela, Nicaragua y Cuba.</p>
            <p><strong>Optimización SEO y Virales:</strong> Alto volumen de artículos de estilo de vida, salud, bienestar, policiales y tendencias para sostener su caudal de tráfico masivo.</p>
          </div>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-ambito-financiero',
    title: '¿Quién es el Dueño de Ámbito Financiero y C5N? Cristóbal López, Grupo Indalo y Línea Editorial',
    subtitle: 'Historia de la venta de Julio Ramos, la consolidación de Indalo Media, las causas judiciales y el rol del diario económico en el ecosistema de medios.',
    kicker: 'Monografía • Grupo Indalo',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '12 de Octubre, 2026',
    updatedAt: '12 de Octubre, 2026',
    isoPublishedAt: '2026-10-12T00:00:00Z',
    isoUpdatedAt: '2026-10-12T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Ámbito Financiero / C5N',
    faqTitle: 'Preguntas Frecuentes sobre Ámbito Financiero y Grupo Indalo',
    excerpt: 'Radiografía corporativa de Editorial Amfin S.A. y el Grupo Indalo: Cristóbal López, Fabián De Sousa, la causa Oil Combustibles y su posicionamiento editorial en Politicheck.',
    heroImageUrl: '/images/guias/quien-es-el-dueno-de-ambito-financiero.jpg',
    imageCaption: 'Móvil de exteriores de C5N (Grupo Indalo) en Plaza Congreso, Buenos Aires. Foto: florafotos (CC BY-SA 2.0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Inspección General de Justicia (IGJ)',
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'Fallo del Tribunal Oral Federal N° 3 (Causa Oil Combustibles)',
      'Comscore MMX Multi-Platform'
    ],
    metaTitle: '¿Quién es el Dueño de C5N y Ámbito Financiero? Grupo Indalo',
    metaDescription: 'Cristóbal López y Fabián De Sousa (Grupo Indalo) controlan C5N y Ámbito Financiero. Historia, causas judiciales, accionistas y línea editorial.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-ambito-financiero',
    targetSnippet: 'Ámbito Financiero y C5N pertenecen al Grupo Indalo, conglomerado empresarial controlado por Cristóbal López y Fabián De Sousa a través de South Media Investments y Editorial Amfin S.A.',
    faq: [
      {
        question: '¿Quién es el dueño de Ámbito Financiero hoy?',
        answer: 'El dueño mayoritario de Ámbito Financiero es el Grupo Indalo, holding empresarial conducido en partes iguales por los empresarios Cristóbal López y Fabián De Sousa a través de la firma South Media Investments y Editorial Amfin S.A.'
      },
      {
        question: '¿A quién le pertenecía Ámbito Financiero originalmente?',
        answer: 'Fue fundado el 9 de diciembre de 1976 por el periodista Julio A. Ramos, quien lo dirigió hasta su muerte en 2006. En 2008 fue vendido a Orlando Vignatti y Raúl Moneta, y en febrero de 2015 pasó a manos del Grupo Indalo.'
      },
      {
        question: '¿Qué otros medios integran el Grupo Indalo además de Ámbito?',
        answer: 'El holding controla la señal de noticias C5N, las emisoras radiales Radio 10 (AM 710), Pop Radio 101.5, Mega 98.3, Vale 97.5 y One 103.7, y el portal informativo minutouno.com.'
      },
      {
        question: '¿En qué estado quedó la causa judicial de Oil Combustibles?',
        answer: 'En diciembre de 2021, el Tribunal Oral Federal N° 3 absolvió a Cristóbal López y Fabián De Sousa al concluir que los planes de facilidades fiscales otorgados por AFIP no constituyeron un delito de defraudación penal. La quiebra fue levantada y los empresarios retomaron la administración de todas sus compañías.'
      },
      {
        question: '¿Cuál es la línea editorial de Ámbito Financiero en Politicheck?',
        answer: 'Politicheck lo clasifica con sesgo de Centro-Izquierda / Heterodoxo en materia de análisis político y macroeconómico, pero con Factualidad Alta en su seguimiento de cotizaciones bursátiles, mercados cambiarios y estadísticas de la City porteña.'
      }
    ],
    content: {
      leadHtml: `<p>El diario económico <strong>Ámbito Financiero</strong> y el canal de noticias <strong>C5N</strong> pertenecen al conglomerado empresarial argentino <strong>Grupo Indalo</strong>, controlado en partes iguales por los empresarios <strong>Cristóbal López</strong> y <strong>Fabián De Sousa</strong>. El diario fue adquirido en febrero de 2015 a través de la compra del paquete mayoritario de <strong>Editorial Amfin S.A.</strong> al empresario Orlando Vignatti, mientras que C5N y su paquete de radios fueron adquiridos previamente en 2012 a Daniel Hadad.</p>`,
      sections: [
        {
          id: 'era-julio-ramos',
          title: '1. El Origen de Ámbito Financiero: La era de Julio Ramos y la City porteña',
          bodyHtml: `<p>El 9 de diciembre de 1976, el periodista <strong>Julio Alberto Ramos</strong> lanzó el primer ejemplar de <strong>Ámbito Financiero</strong> en formato tabloide y en su característico papel color salmón/amarillo, emulando la tradición gráfica del <em>Financial Times</em> británico:</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A] space-y-2 text-xs sm:text-sm font-sans">
            <p><strong>Información para la Toma de Decisiones:</strong> El diario se transformó en la biblia de la City bancaria al sistematizar cotizaciones del dólar en casas de cambio, tasas interbancarias, balances corporativos y operaciones de granos.</p>
            <p><strong>"Charlas de Quincho":</strong> Sección dominical emblemática donde Ramos y sus cronistas filtraban almuerzos de directorio, conspiraciones de gabinete y rumores de pasillos judiciales bajo diálogos informales de alto impacto político.</p>
            <p><strong>Línea Inicial:</strong> Durante tres décadas, el diario defendió posturas liberal-conservadoras y de desregulación económica, confrontando fuertemente tanto con ministros de turno como con la cúpula del Grupo Clarín.</p>
          </div>`
        },
        {
          id: 'adquisicion-indalo',
          title: '2. De la Sucesión Familiar a la Venta al Grupo Indalo (2008–2015)',
          bodyHtml: `<p>Tras el fallecimiento de Julio Ramos en noviembre de 2006, la empresa <strong>Editorial Amfin S.A.</strong> atravesó dos etapas societarias decisivas:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <li><strong>La etapa de Orlando Vignatti (2008–2015):</strong> El empresario santafesino (titular del diario <em>La Capital</em> de Rosario) adquirió el control del medio junto al banquero Raúl Moneta, intentando expandir su circulación en el interior y modernizar el portal web en medio de crecientes tensiones de liquidez.</li>
            <li><strong>La Compra de Grupo Indalo (Febrero de 2015):</strong> Cristóbal López y Fabián De Sousa adquirieron inicialmente el 60% de Editorial Amfin S.A. (además de <em>Editorial Chaco</em> y <em>El Patagónico</em>) y luego elevaron su tenencia al <strong>81%</strong>, completando el desembarco del holding en la prensa gráfica económica.</li>
          </ul>`
        },
        {
          id: 'ecosistema-indalo-media',
          title: '3. Radiografía Corporativa: El Ecosistema de Medios de Grupo Indalo',
          bodyHtml: `<p>Bajo la sociedad matriz <strong>South Media Investments</strong>, la división de medios de Indalo nuclea una de las redes informativas de mayor penetración nacional:</p>
          <div class="my-4 overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-slate-100 dark:bg-slate-900 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th class="p-3">Unidad de Medios</th>
                  <th class="p-3">Formato / Cobertura</th>
                  <th class="p-3">Origen</th>
                  <th class="p-3">Orientación Editorial</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Ámbito Financiero</td>
                  <td class="p-3">Diario impreso y ambito.com</td>
                  <td class="p-3">Compra a Amfin (2015)</td>
                  <td class="p-3">Centro-Izquierda / Heterodoxia Desarrollista</td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">C5N</td>
                  <td class="p-3">Señal de TV por cable 24/7</td>
                  <td class="p-3">Compra a Hadad (2012)</td>
                  <td class="p-3">Oposición peronista / Progresismo</td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Radio 10 (AM 710)</td>
                  <td class="p-3">Amplitud modulada</td>
                  <td class="p-3">Compra a Hadad (2012)</td>
                  <td class="p-3">Centro-Izquierda / Interés Popular</td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Mega 98.3 / Pop 101.5 / Vale / One</td>
                  <td class="p-3">Red de cadenas FM</td>
                  <td class="p-3">Compra a Hadad (2012)</td>
                  <td class="p-3">Música y Magazine Cultural</td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">minutouno.com</td>
                  <td class="p-3">Portal de noticias digital</td>
                  <td class="p-3">Compra en 2012</td>
                  <td class="p-3">Generalista / Tendencias</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="text-xs text-slate-500 font-mono">Composición accionaria del holding: Cristóbal López (50%) y Fabián De Sousa (50%).</p>`
        },
        {
          id: 'conflicto-oil-combustibles',
          title: '4. El Conflicto Judicial de Oil Combustibles y la Absolución del TOF 3',
          bodyHtml: `<p>Entre 2016 y 2021, la estabilidad de las redacciones de Indalo estuvo bajo extrema incertidumbre judicial a raíz de la causa penal por el Impuesto a la Transferencia de Combustibles (ITC):</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0C101A] space-y-3 text-xs sm:text-sm font-sans">
            <div>
              <strong>La Acusación de AFIP (2016):</strong> El organismo recaudador denunció que la petrolera <em>Oil Combustibles</em> retuvo fondos del ITC para financiar la compra de medios y activos comerciales.
            </div>
            <div>
              <strong>Prisión Preventiva e Intento de Venta (2017–2019):</strong> Los empresarios fueron detenidos con prisión preventiva durante casi dos años y la justicia frenó la venta del grupo de medios al fondo OP Investments debido a la inhibición general de bienes y la quiebra judicial de la petrolera.
            </div>
            <div>
              <strong>Veredicto Absolutorio del TOF 3 (Diciembre 2021):</strong> El Tribunal Oral Federal N° 3 absolvió por mayoría a Cristóbal López y Fabián De Sousa al dictaminar que los planes de facilidades de pago otorgados por el Estado no encuadraban en el delito penal de defraudación fraudulenta, levantándose posteriormente la quiebra y restituyendo el control directo del grupo.
            </div>
          </div>`
        },
        {
          id: 'linea-editorial-politicheck',
          title: '5. Línea Editorial y Análisis de Encuadre en Politicheck',
          bodyHtml: `<p>En las auditorías continuas de Politicheck, Ámbito Financiero muestra un comportamiento editorial con rasgos propios dentro de su conglomerado:</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A] space-y-2 text-xs sm:text-sm font-sans">
            <p><strong>Factualidad Alta en Mercados:</strong> A diferencia de coberturas de opinión pura, las secciones de mercados financieros, bonos, tasas del BCRA y cotizaciones del dólar mantienen rigor documental estricto y consulta a operadores de la City.</p>
            <p><strong>Heterodoxia Desarrollista:</strong> El enfoque macroeconómico del diario suele priorizar el impacto del ajuste sobre la industria local, el empleo asalariado y el poder adquisitivo frente a los esquemas de ajuste ortodoxo.</p>
            <p><strong>Diferencia de Tono con C5N:</strong> Mientras C5N apela a un lenguaje de televisión abierta de alta confrontación política contra el gobierno libertario, <em>ambito.com</em> conserva un perfil analítico de lectura corporativa transversal.</p>
          </div>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-grupo-america-el-cronista',
    title: '¿Quién es el Dueño de Grupo América y El Cronista? Daniel Vila, José Luis Manzano y Claudio Belocopitt',
    subtitle: 'El surgimiento en Cuyo, la expansión nacional con América TV y A24, la entrada de Swiss Medical y la compra del decano económico El Cronista.',
    kicker: 'Monografía • Grupo América',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '12 de Octubre, 2026',
    updatedAt: '12 de Octubre, 2026',
    isoPublishedAt: '2026-10-12T00:00:00Z',
    isoUpdatedAt: '2026-10-12T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Grupo América / El Cronista',
    faqTitle: 'Preguntas Frecuentes sobre Grupo América y El Cronista',
    excerpt: 'Radiografía de Grupo América: Daniel Vila, José Luis Manzano, Claudio Belocopitt, la compra de El Cronista Comercial en 2021 y su encuadre en Politicheck.',
    heroImageUrl: '/images/guias/quien-es-el-dueno-de-grupo-america-el-cronista.jpg',
    imageCaption: 'Unidad móvil de América TV en cobertura periodística en Buenos Aires. Foto: Cambalachero (CC0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Ente Nacional de Comunicaciones (ENACOM)',
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'Inspección General de Justicia (IGJ)',
      'Balances Corporativos de El Cronista Comercial S.A.'
    ],
    metaTitle: '¿Quién es el Dueño de América TV, A24 y El Cronista? Grupo América',
    metaDescription: 'Daniel Vila, José Luis Manzano y Claudio Belocopitt son los dueños de América TV, A24, Radio La Red y El Cronista. Composición accionaria y sesgo.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-grupo-america-el-cronista',
    targetSnippet: 'Grupo América es controlado por Daniel Vila y José Luis Manzano, junto a Claudio Belocopitt (Swiss Medical, 40% en TV). Opera América TV, A24, Radio La Red y El Cronista Comercial.',
    faq: [
      {
        question: '¿Quién es el dueño de América TV y A24?',
        answer: 'América TV y A24 pertenecen a Grupo América, cuyos principales accionistas son Daniel Vila, José Luis Manzano e ingresó en 2017 Claudio Belocopitt (presidente de Swiss Medical) con el 40% del paquete accionario de la división televisiva.'
      },
      {
        question: '¿A quién le pertenece el diario El Cronista Comercial?',
        answer: 'El Cronista Comercial pertenece a Grupo América, que adquirió el 100% de sus acciones en julio de 2021 a Francisco De Narváez.'
      },
      {
        question: '¿Qué rol tiene José Luis Manzano en Grupo América?',
        answer: 'José Luis Manzano es socio fundador e histórico accionista de Grupo América a través de Integra Capital, combinando su presencia en medios con inversiones de gran escala en energía (Edenor), petróleo (Phoenix Global Resources) y litio.'
      },
      {
        question: '¿Cuál es la línea editorial de El Cronista en Politicheck?',
        answer: 'Politicheck lo clasifica con calificación de Factualidad Muy Alta y sesgo de Centro Fáctico Pro-Mercado, destacándose por su riguroso seguimiento de variables económicas, cotizaciones financieras y normativas tributarias.'
      }
    ],
    content: {
      leadHtml: `<p><strong>Grupo América</strong> es un conglomerado multimedios argentino controlado principalmente por los empresarios <strong>Daniel Vila</strong> y <strong>José Luis Manzano</strong>, a quienes se sumó en 2017 el empresario <strong>Claudio Belocopitt</strong> (presidente de Swiss Medical Group, con el 40% de la división de televisión). El grupo opera los canales <strong>América TV</strong> y <strong>A24</strong>, la emisora <strong>Radio La Red (AM 910)</strong> y el diario económico <strong>El Cronista Comercial</strong> (adquirido en julio de 2021 a Francisco De Narváez).</p>`,
      sections: [
        {
          id: 'origen-cuyo-supercanal',
          title: '1. El Origen en Cuyo: De Supercanal a la Expansión Porteña',
          bodyHtml: `<p>A mediados de los años 80, <strong>Daniel Vila</strong> inició la expansión familiar en Mendoza a través del diario <em>Uno</em> y la operadora de cable <strong>Supercanal</strong>. En la década de 1990, se sumó como socio estratégico <strong>José Luis Manzano</strong> (ex ministro del Interior de Carlos Menem), conformando <em>Grupo Uno</em>:</p>
          <div class="my-4 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0C101A] space-y-2 text-xs sm:text-sm font-sans">
            <p><strong>Desembarco Porteño (2000–2002):</strong> Adquirió Radio La Red (AM 910), tomó el control de América TV (Canal 2) y creó la señal de noticias de cable A24.</p>
            <p><strong>Entrada de Claudio Belocopitt (2017):</strong> El titular de Swiss Medical Group adquirió el 40% del paquete accionario de América TV y A24, inyectando capital estratégico a la división audiovisual.</p>
          </div>`
        },
        {
          id: 'adquisicion-el-cronista',
          title: '2. La Adquisición de El Cronista Comercial (2021)',
          bodyHtml: `<p>En julio de 2021, Grupo América cerró la compra del 100% de <strong>El Cronista Comercial</strong> y sus portales asociados (<em>cronista.com</em>, <em>Apertura</em>) al empresario Francisco De Narváez:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <li><strong>El Decano de la Prensa Económica:</strong> Fundado en 1908 por Antonio Martín Giménez, es el diario económico en circulación continua más antiguo de la Argentina.</li>
            <li><strong>Valor Estratégico Digital:</strong> Aportó a Grupo América uno de los portales de finanzas de mayor audiencia del país, con liderazgo en cotizaciones del dólar blue, dólar MEP, balances corporativos y comercio exterior.</li>
          </ul>`
        },
        {
          id: 'activos-y-radiografia',
          title: '3. Radiografía de Activos de Grupo América',
          bodyHtml: `<p>El holding cuenta con una fuerte presencia multiplataforma:</p>
          <div class="my-4 overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-slate-100 dark:bg-slate-900 font-mono text-[11px] uppercase tracking-wider text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th class="p-3">Unidad</th>
                  <th class="p-3">Plataforma</th>
                  <th class="p-3">Orientación Editorial</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">El Cronista</td>
                  <td class="p-3">Diario impreso y cronista.com</td>
                  <td class="p-3">Centro Fáctico / Pro-Mercado Institucional</td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">América TV</td>
                  <td class="p-3">Canal de TV abierta (Canal 2 CABA)</td>
                  <td class="p-3">Centro pragmático / Actualidad y Espectáculos</td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">A24</td>
                  <td class="p-3">Señal de noticias 24/7 en cable</td>
                  <td class="p-3">Debate político / Coyuntural</td>
                </tr>
                <tr>
                  <td class="p-3 font-bold text-slate-900 dark:text-white">Radio La Red (AM 910)</td>
                  <td class="p-3">Amplitud modulada y repetidoras</td>
                  <td class="p-3">Fútbol, deportes y periodismo popular</td>
                </tr>
              </tbody>
            </table>
          </div>`
        },
        {
          id: 'linea-editorial-politicheck',
          title: '4. Línea Editorial y Análisis de Encuadre en Politicheck',
          bodyHtml: `<p>En las auditorías de Politicheck, Grupo América se caracteriza por su flexibilidad editorial coyuntural, con una separación profesional muy marcada en <strong>El Cronista</strong>, clasificado con <strong>Factualidad Muy Alta</strong> gracias a la precisión de sus métricas bursátiles, normativas del BCRA y datos del sector productivo.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-pagina-12',
    title: '¿Quién es el Dueño de Página 12 e IP Noticias? Víctor Santa María, SUTERH y Grupo Octubre',
    subtitle: 'El diario fundado en 1987 por Lanata y Tiffenberg, la adquisición sindical de 2016 y la creación de un holding multiplataforma con Canal 9 y AM 750.',
    kicker: 'Monografía • Grupo Octubre',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '12 de Octubre, 2026',
    updatedAt: '12 de Octubre, 2026',
    isoPublishedAt: '2026-10-12T00:00:00Z',
    isoUpdatedAt: '2026-10-12T00:00:00Z',
    readTimeMinutes: 10,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Página 12 / Grupo Octubre',
    faqTitle: 'Preguntas Frecuentes sobre Página 12 y Grupo Octubre',
    excerpt: 'Radiografía de Página 12 y Grupo Octubre: Víctor Santa María, SUTERH, Canal 9, IP Noticias, su línea editorial progresista y calificación en Politicheck.',
    heroImageUrl: '/images/guias/quien-es-el-dueno-de-pagina-12.jpg',
    imageCaption: 'Estudios de Canal 9 en Colegiales, señal televisiva controlada por Grupo Octubre. Foto: Roberto Fiadone (CC BY 4.0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Inspección General de Justicia (IGJ)',
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'Editorial La Página S.A. Balances',
      'Comscore MMX'
    ],
    metaTitle: '¿Quién es el Dueño de Página 12 y Canal 9? Víctor Santa María',
    metaDescription: 'Víctor Santa María, el gremio SUTERH y Grupo Octubre controlan Página 12, IP Noticias y Canal 9. Historia, financiamiento y línea editorial.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-pagina-12',
    targetSnippet: 'Página 12 e IP Noticias pertenecen al Grupo Octubre, administrado por el sindicato de encargados de edificios (SUTERH) y presidido por el dirigente Víctor Santa María.',
    faq: [
      {
        question: '¿Quién es el dueño de Página 12?',
        answer: 'Página 12 pertenece al Grupo Octubre, conglomerado administrado por el gremio de encargados de edificios (SUTERH) y presidido por el dirigente sindical Víctor Santa María a través de la Fundación Octubre y Editorial La Página S.A.'
      },
      {
        question: '¿Quién fundó originalmente Página 12?',
        answer: 'Fue fundado el 26 de mayo de 1987 por los periodistas Jorge Lanata y Ernesto Tiffenberg junto al empresario cinematográfico Fernando Sokolowicz.'
      },
      {
        question: '¿Qué medios pertenecen al Grupo Octubre además de Página 12?',
        answer: 'El grupo opera Canal 9 (TV abierta), la señal de cable IP Noticias, las radios AM 750, Aspen 102.3 y Like 97.1, la histórica revista Caras y Caretas y la plataforma Octubre TV.'
      },
      {
        question: '¿Cómo clasifica Politicheck la línea editorial de Página 12?',
        answer: 'Politicheck lo clasifica con un encuadre de Izquierda / Oposición Progresista, con fuerte foco en derechos humanos, reclamos sindicales, defensa de la universidad pública y crítica severa al programa de desregulación y ajuste fiscal libertario.'
      }
    ],
    content: {
      leadHtml: `<p>El diario <strong>Página 12</strong>, el canal de aire <strong>Canal 9</strong> (Telearte) y la señal de cable <strong>IP Noticias</strong> pertenecen al <strong>Grupo Octubre</strong>, conglomerado multimedios educativo y cultural administrado por el sindicato de encargados de edificios (<strong>SUTERH</strong>) y presidido por el dirigente <strong>Víctor Santa María</strong>. Página 12 fue adquirido en mayo de 2016 a través de Editorial La Página S.A.</p>`,
      sections: [
        {
          id: 'origen-contracultura-lanata',
          title: '1. El Origen de Página 12: Contracultura e Investigación (1987)',
          bodyHtml: `<p>El 26 de mayo de 1987, bajo el gobierno de Raúl Alfonsín, los periodistas <strong>Jorge Lanata</strong> y <strong>Ernesto Tiffenberg</strong>, junto a <strong>Fernando Sokolowicz</strong>, fundaron <strong>Página 12</strong>. El diario revolucionó el periodismo argentino con tapas irónicas, sin fotografías directas y con investigaciones de alto calibre (los casos <em>Swiftgate</em> y <em>Yomagate</em>), consolidándose como la voz insigne de los derechos humanos y el pensamiento progresista.</p>`
        },
        {
          id: 'adquisicion-grupo-octubre',
          title: '2. La Adquisición por el Grupo Octubre (2016–Presente)',
          bodyHtml: `<p>En mayo de 2016, el <strong>Grupo Octubre</strong> tomó el control formal de <strong>Editorial La Página S.A.</strong> Convirtió al medio en el eje gráfico de un holding sindical inédito que en 2020 incorporó a <strong>Canal 9</strong> (Telearte), <strong>IP Noticias</strong> y emisoras líderes como <strong>Aspen 102.3</strong> y <strong>AM 750</strong>.</p>`
        },
        {
          id: 'linea-editorial-politicheck',
          title: '3. Línea Editorial y Análisis de Encuadre en Politicheck',
          bodyHtml: `<p>En Politicheck, Página 12 ocupa de forma consistente el polo de <strong>Izquierda / Oposición Progresista</strong>, con Factualidad <strong>Mixta</strong> debido a su adjetivación editorial militante, pero con amplio despliegue en problemáticas de empleo, salario real, jubilaciones y derechos civiles.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-editorial-perfil',
    title: '¿Quién es el Dueño de Editorial Perfil? Jorge Fontevecchia, Noticias y Diario Perfil',
    subtitle: 'La historia de la editorial fundada en 1976, la persecución dictatorial, el crimen de José Luis Cabezas y el modelo de diario analítico de fin de semana.',
    kicker: 'Monografía • Editorial Perfil',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '12 de Octubre, 2026',
    updatedAt: '12 de Octubre, 2026',
    isoPublishedAt: '2026-10-12T00:00:00Z',
    isoUpdatedAt: '2026-10-12T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Editorial Perfil',
    faqTitle: 'Preguntas Frecuentes sobre Editorial Perfil',
    excerpt: 'Radiografía de Editorial Perfil: Jorge Fontevecchia, Diario Perfil, Revista Noticias, Net TV, su modelo editorial de fin de semana y su posición en Politicheck.',
    heroImageUrl: '/images/guias/quien-es-el-dueno-de-editorial-perfil.jpg',
    imageCaption: 'Edificio corporativo y redacción de Editorial Perfil en el barrio de Barracas, Buenos Aires. Foto: BugWarp (CC BY 3.0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'Fallos Históricos de la Corte Interamericana de Derechos Humanos (Caso Fontevecchia)',
      'Balances Comerciales de Editorial Perfil S.A.',
      'Comscore MMX'
    ],
    metaTitle: '¿Quién es el Dueño de Diario Perfil y Noticias? Jorge Fontevecchia',
    metaDescription: 'Jorge Fontevecchia es el dueño de Editorial Perfil, Diario Perfil, Revista Noticias y Net TV. Historia, modelo editorial y análisis de sesgo.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-editorial-perfil',
    targetSnippet: 'Editorial Perfil pertenece a la familia Fontevecchia, fundada y presidida por el periodista Jorge Fontevecchia. Opera Diario Perfil, Revista Noticias, Caras y Net TV.',
    faq: [
      {
        question: '¿Quién es el dueño de Editorial Perfil y Revista Noticias?',
        answer: 'El dueño y CEO de Editorial Perfil es el periodista y editor Jorge Fontevecchia, quien fundó la compañía en 1976 junto a su padre Alberto Fontevecchia.'
      },
      {
        question: '¿Por qué Diario Perfil sale como diario de fin de semana?',
        answer: 'Tras un lanzamiento diario en 1998 que duró 84 días debido a una guerra de precios con otros medios, Fontevecchia lo relanzó en 2005 como un diario tabloide de fin de semana (sábados y domingos) enfocado en análisis conceptual, reflexión y ensayo, volcando las noticias de último momento a su portal web perfil.com.'
      },
      {
        question: '¿A quién pertenece la señal de televisión Net TV?',
        answer: 'Net TV es propiedad de Editorial Perfil en alianza de contenidos con la productora Kuarzo Entertainment Argentina (Martín Kweller).'
      },
      {
        question: '¿Cómo califica Politicheck a Perfil?',
        answer: 'Politicheck lo clasifica con un encuadre de Centro Analítico y Factualidad Alta, caracterizado por columnas de firmas ideológicamente contrapuestas y periodismo de investigación de contrapoder.'
      }
    ],
    content: {
      leadHtml: `<p><strong>Editorial Perfil</strong> es una compañía de medios argentina fundada y presidida por el periodista y editor <strong>Jorge Fontevecchia</strong>, junto a su padre Alberto Fontevecchia. La empresa opera el <strong>Diario Perfil</strong> (edición impresa de fin de semana y portal <code>perfil.com</code>), la revista política <strong>Noticias</strong>, la revista del espectáculo <strong>Caras</strong>, los canales de televisión abierta <strong>Net TV</strong> y <strong>Bravo TV</strong>, y la emisora <strong>Radio Perfil (FM 101.9)</strong>.</p>`,
      sections: [
        {
          id: 'origen-dictadura-cabezas',
          title: '1. De la Censura Dictatorial al Crimen de Cabezas',
          bodyHtml: `<p>Fundada en 1976, la editorial sufrió reiteradas clausuras durante la dictadura militar. En la década de 1990, su revista insignia <strong>Noticias</strong> denunció casos resonantes de corrupción gubernamental y empresarial. El 25 de enero de 1997, su reportero gráfico <strong>José Luis Cabezas</strong> fue asesinado en Pinamar tras fotografiar a Alfredo Yabrán, marcando el hecho más trágico para la prensa en democracia.</p>`
        },
        {
          id: 'modelo-fin-de-semana-net-tv',
          title: '2. El Formato de Fin de Semana y la Llegada a la Televisión',
          bodyHtml: `<p>En 2005, Fontevecchia relanzó <strong>Diario Perfil</strong> como un periódico de fin de semana (sábados y domingos) para privilegiar el análisis reposado y la reflexión profunda. En 2018 dio el salto a la televisión abierta digital con <strong>Net TV</strong> en alianza con Kuarzo Entertainment, seguido de <strong>Bravo TV</strong> y <strong>Radio Perfil</strong>.</p>`
        },
        {
          id: 'linea-editorial-politicheck',
          title: '3. Línea Editorial y Análisis de Encuadre en Politicheck',
          bodyHtml: `<p>En Politicheck, Editorial Perfil se sitúa en el <strong>Centro Analítico</strong> con <strong>Factualidad Alta</strong>, distinguiéndose por publicar columnas de autores con visiones opuestas y entrevistas en profundidad sin alineamiento partidario orgánico.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-cronica-grupo-olmos',
    title: '¿Quién es el Dueño de Crónica y BAE Negocios? Grupo Olmos, Origen Sindical y Línea Editorial',
    subtitle: 'Radiografía del holding de los hermanos Raúl Darío y Alejandro Olmos: el vínculo histórico con la UOM, Grupo Basa, Crónica TV, BAE Negocios y su financiamiento.',
    kicker: 'Investigación de Propiedad • Grupo Olmos',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '2 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-02T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Grupo Olmos (Crónica / BAE)',
    faqTitle: 'Preguntas Frecuentes sobre Grupo Olmos, Crónica y BAE Negocios',
    excerpt: 'Quiénes son los dueños de Crónica TV, Diario Crónica y BAE Negocios: la historia del Grupo Olmos, su red de salud Grupo Basa, la venta de Bravo TV y su pauta provincial.',
    status: 'publicado',
    sources: [
      'Media Ownership Monitor (MOM / Reporteros Sin Fronteras)',
      'Chequeado — Relevamiento de Pauta Oficial de la Provincia de Buenos Aires (Febrero 2026)',
      'TAVI Latam / Editorial Perfil — Operación Bravo TV (Diciembre 2024)',
      'Registros institucionales de Grupo Crónica, BAE Negocios y Grupo Basa'
    ],
    metaTitle: '¿Quién es el Dueño de Crónica y BAE Negocios? Grupo Olmos y su Estructura',
    metaDescription: 'Crónica, Crónica TV y BAE Negocios pertenecen al Grupo Olmos, de los hermanos Raúl Darío y Alejandro Olmos. Origen en salud/UOM, venta de Bravo TV y financiamiento.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-cronica-grupo-olmos',
    targetSnippet: 'Crónica, Crónica TV y BAE Negocios pertenecen al Grupo Olmos, un conglomerado conducido por los hermanos mendocinos Raúl Darío y Alejandro Olmos que combina medios de comunicación (Grupo Crónica) con una extensa red de salud privada y sindical (Grupo Basa).',
    faq: [
      {
        question: '¿Quiénes son los dueños actuales de Crónica TV y el diario Crónica?',
        answer: 'Son los hermanos mendocinos Raúl Darío Olmos (presidente y CEO) y Alejandro Olmos (vicepresidente), propietarios del Grupo Olmos. Adquirieron el diario Crónica y Editorial Sarmiento en 2005 y completaron el 100% de Crónica TV en 2016.'
      },
      {
        question: '¿Qué relación tiene el Grupo Olmos con la UOM y el sector salud?',
        answer: 'Raúl Olmos inició su expansión empresarial como administrador financiero y prestador de salud vinculado a la Unión Obrera Metalúrgica (UOM). A través de Forjar Salud y Grupo Basa / Red Basa opera sanatorios, clínicas y redes prestacionales para obras sociales sindicales y PAMI.'
      },
      {
        question: '¿Sigue perteneciendo Bravo TV al Grupo Olmos?',
        answer: 'No. En diciembre de 2024 el Grupo Olmos vendió el 50% accionario que tenía en la señal abierta Bravo TV a Editorial Perfil, que quedó con el 100% de la licencia.'
      },
      {
        question: '¿Cómo se financian Crónica y BAE Negocios tras el recorte de pauta nacional?',
        answer: 'Combinan publicidad comercial, abonos de distribución de cable para Crónica HD, respaldo del vertical extraperiodístico de salud (Grupo Basa) y pauta oficial subnacional: según Chequeado (febrero de 2026), en 2025 fue el 2° conglomerado receptor de pauta bonaerense (6,2%, ~$3.617 millones).'
      }
    ],
    content: {
      leadHtml: `<p><strong>Crónica</strong>, <strong>Crónica TV (HD)</strong> y el diario económico <strong>BAE Negocios</strong> pertenecen al <strong>Grupo Olmos</strong>, un conglomerado empresario fundado y conducido por los hermanos mendocinos <strong>Raúl Darío Olmos</strong> (presidente y CEO) y <strong>Alejandro Olmos</strong> (vicepresidente). El holding articula dos grandes verticales: <strong>Grupo Basa</strong> (salud, seguros y tecnología) y <strong>Grupo Crónica</strong> (medios gráficos, digitales y audiovisuales).</p>`,
      sections: [
        {
          id: 'origen-salud-uom',
          title: '1. Del Sector Salud y la UOM a los Medios Masivos',
          bodyHtml: `<p>Contador público egresado de la Universidad Nacional de Cuyo, Raúl Olmos construyó la base patrimonial del grupo a fines de los años noventa y principios de los 2000 mediante servicios financieros y gerenciamiento de obras sociales vinculados a la <strong>Unión Obrera Metalúrgica (UOM)</strong> —primero con Lorenzo Miguel y luego con Antonio Caló.</p>
          <p>A través de gerenciadoras como <strong>Forjar Salud</strong> y la red <strong>Grupo Basa / Red Basa</strong>, el holding consolidó sanatorios y clínicas (entre ellos el Centro Gallego de Buenos Aires y el Sanatorio San José), centros de diagnóstico y farmacias que atienden a afiliados sindicales y beneficiarios de PAMI. Ese músculo extraperiodístico le permitió luego expandirse en medios sin depender exclusivamente de la venta de ejemplares.</p>`
        },
        {
          id: 'cronologia-grupo-cronica',
          title: '2. Estructura de Grupo Crónica y Venta de Bravo TV',
          bodyHtml: `<p>El desembarco mediático del Grupo Olmos se consolidó en cuatro etapas verificables:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-sm text-ink-muted">
            <li><strong>2005 — Diario Crónica:</strong> Compra del diario y de <em>Editorial Sarmiento S.A.</em> a su fundador histórico, Héctor Ricardo García.</li>
            <li><strong>2010 — BAE Negocios:</strong> Adquisición en noviembre de 2010 del diario económico <em>Buenos Aires Económico</em>.</li>
            <li><strong>2016 — 100% de Crónica TV:</strong> Acuerdo judicial con Héctor Ricardo García que consolidó el control total sobre la señal de cable de las "placas rojas".</li>
            <li><strong>Diciembre 2024 — Salida de Bravo TV:</strong> Venta del 50% accionario de la señal abierta <em>Bravo TV</em> a <a href="/guias/quien-es-el-dueno-de-editorial-perfil" class="text-accent hover:underline font-medium">Editorial Perfil</a>, concentrando el negocio audiovisual en <em>Crónica HD</em> y activos regionales como <em>Canal 10 de Mar del Plata</em>.</li>
          </ul>`
        },
        {
          id: 'financiamiento-pauta-bonaerense',
          title: '3. Modelo de Negocio y Pauta Oficial Subnacional (2024–2026)',
          bodyHtml: `<p>Frente a la suspensión de la pauta publicitaria del Estado Nacional desde 2024, el conglomerado sostuvo sus operaciones mediante pauta privada, ingresos de distribución de cable, su vertical de salud y publicidad oficial provincial.</p>
          <p>De acuerdo con un relevamiento de <strong>Chequeado</strong> publicado en febrero de 2026 sobre la pauta oficial de la Provincia de Buenos Aires correspondiente a 2025 (sobre un total cercano a $58.300 millones), el <strong>Grupo Olmos fue el segundo conglomerado más beneficiado</strong> —detrás de <a href="/guias/quien-es-el-dueno-de-ambito-financiero" class="text-accent hover:underline font-medium">Grupo Indalo</a>— con el <strong>6,2% del total (~$3.617 millones)</strong>: más de $3.000 millones para <em>Crónica TV</em> y el diario/web <em>Crónica</em>, $309 millones para <em>BAE Negocios</em> y $215 millones para <em>Canal 10 de Mar del Plata</em>.</p>`
        },
        {
          id: 'perfil-editorial-politicheck',
          title: '4. Perfil Editorial y Factualidad en Politicheck',
          bodyHtml: `<p>Politicheck monitorea dos redacciones del holding con encuadres diferenciados, ambas con <strong>Factualidad Alta</strong>:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-sm text-ink-muted">
            <li><strong>Crónica:</strong> Clasificado en <strong>Centro-Datos</strong> (ideología <em>Centro</em>). Agenda popular de alto impacto centrada en precios en la calle, transporte, jubilaciones, seguridad y reclamos barriales.</li>
            <li><strong>BAE Negocios:</strong> Clasificado en <strong>Oposición</strong> (ideología <em>Centro-Izquierda</em>). Foco económico en industria nacional, PyMEs, paritarias y movimiento obrero organizado.</li>
          </ul>
          <p>Según el <em>Media Ownership Monitor</em> (RSF), el principal punto de atención sobre el grupo no es la desinformación sistemática, sino la <strong>concentración intersectorial</strong> entre medios masivos y negocios regulados de salud y contratos públicos. Podés comparar su posición frente al resto de los holdings en el <a href="/guias/mapa-de-medios-argentina" class="text-accent hover:underline font-medium">Mapa de Medios en Argentina</a>.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-la-derecha-diario',
    title: '¿Quién es el Dueño de La Derecha Diario? De Juan Doe y Cerimedo a Javier Negre (EDA TV)',
    subtitle: 'Evolución societaria de Madero Media Group SRL (2020–2026): el rol de Juan Carreira en el Gobierno, la salida de Fernando Cerimedo en agosto de 2026, pauta subnacional y auditorías de factualidad.',
    kicker: 'Investigación de Propiedad • Medios Nativos Digitales',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '2 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-02T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'La Derecha Diario',
    faqTitle: 'Preguntas Frecuentes sobre La Derecha Diario',
    excerpt: 'Quién es el propietario actual de La Derecha Diario: de su fundación por Juan Carreira y Fernando Cerimedo a la adquisición del 100% por el empresario español Javier Negre en agosto de 2026.',
    status: 'publicado',
    sources: [
      'Media Bias/Fact Check (MBFC) — Ficha de La Derecha Diario (Far-Right / Mixed)',
      'Chequeado y Factchequeado (2024–2026) — Investigación sobre red regional y pauta subnacional a Madero Media Group SRL',
      'Cobertura periodística verificada (Clarín, Infobae, Perfil, La Voz — agosto/septiembre 2026)',
      'Boletín Oficial y registros públicos sobre comunicación digital nacional'
    ],
    metaTitle: '¿Quién es el Dueño de La Derecha Diario? Javier Negre, Cerimedo y Financiamiento',
    metaDescription: 'La Derecha Diario fue fundado por Juan Carreira ("Juan Doe") y Fernando Cerimedo. En agosto de 2026 Javier Negre (EDA TV) compró el 100%. Auditoría de sesgo y pauta.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-la-derecha-diario',
    targetSnippet: 'La Derecha Diario fue fundado hacia 2020 por Juan Pablo Carreira ("Juan Doe"), Fernando Cerimedo y Ezequiel Acuña bajo Madero Media Group SRL. Tras comprar el 50% en agosto de 2024 y el 50% restante en agosto de 2026, el empresario español Javier Negre (Right News Media / EDA TV) es su propietario único.',
    faq: [
      {
        question: '¿Quién es el dueño actual de La Derecha Diario?',
        answer: 'Desde agosto de 2026, el propietario único (100%) de Madero Media Group SRL / La Derecha Diario es el periodista y empresario español Javier Negre (titular de Right News Media y EDA TV), tras adquirir la mitad restante que pertenecía a Fernando Cerimedo.'
      },
      {
        question: '¿Qué relación tiene Juan Pablo Carreira ("Juan Doe") con el medio y el Gobierno?',
        answer: 'Carreira fue cofundador del portal hacia 2020. Tras la llegada de La Libertad Avanza al Poder Ejecutivo, fue designado Director Nacional de Comunicación Digital de la Presidencia y se apartó formalmente de la gestión diaria del sitio.'
      },
      {
        question: '¿Por qué salió Fernando Cerimedo de la sociedad en 2026?',
        answer: 'Javier Negre ya había comprado el 50% en agosto de 2024. En agosto de 2026, tras la detención de Cerimedo en Bolivia en el marco de una causa judicial, se formalizó la compra del 50% restante por parte de Negre.'
      },
      {
        question: '¿Recibe La Derecha Diario pauta oficial?',
        answer: 'Aunque sus referentes rechazaron públicamente la pauta estatal, pedidos de acceso a la información pública relevados por Chequeado y Factchequeado documentaron al menos $32 millones en pauta subnacional a Madero Media Group SRL (Córdoba, Tucumán, CABA y Rosario), además de avisos de YPF y Banco Nación.'
      },
      {
        question: '¿Cómo califican Media Bias/Fact Check y Politicheck su calidad factual?',
        answer: 'Media Bias/Fact Check lo clasifica como Far-Right Biased con precisión factual Mixed (mixta). Politicheck lo ubica en Oficialismo / Derecha con Factualidad Mixta.'
      }
    ],
    content: {
      leadHtml: `<p><strong>La Derecha Diario</strong> es un portal nativo digital de orientación libertaria y conservadora creado alrededor de 2020 bajo la firma <strong>Madero Media Group SRL</strong>. Su propiedad atravesó tres etapas bien definidas hasta quedar, en <strong>agosto de 2026</strong>, bajo control del <strong>100% del empresario español Javier Negre</strong> (fundador de <em>EDA TV</em> y <em>Right News Media</em>).</p>`,
      sections: [
        {
          id: 'evolucion-societaria-2020-2026',
          title: '1. De Madero Media Group al Control Total de Javier Negre (2020–2026)',
          bodyHtml: `<ul class="list-disc pl-5 space-y-2 my-3 text-sm text-ink-muted">
            <li><strong>Etapa fundacional (2020–2023):</strong> Impulsado por <strong>Juan Pablo Carreira</strong> (conocido en X como <em>"Juan Doe"</em>), el consultor político <strong>Fernando Cerimedo</strong> y <strong>Ezequiel Acuña</strong>, articulando un ecosistema digital de alta viralidad en torno al movimiento libertario.</li>
            <li><strong>Ingreso al Gobierno y sociedad al 50% (2024):</strong> Con la asunción de Javier Milei, Carreira fue nombrado <strong>Director Nacional de Comunicación Digital</strong> de la Presidencia y dejó la conducción formal del sitio. En <strong>agosto de 2024</strong>, el periodista español <strong>Javier Negre</strong> compró el 50% de las acciones, escalando la marca a una red internacional con presencia en 11 países de América Latina, España y Estados Unidos.</li>
            <li><strong>Salida de Cerimedo y control 100% (agosto de 2026):</strong> Tras la detención de Fernando Cerimedo en Bolivia por una causa judicial, Javier Negre adquirió el <strong>50% restante de Madero Media Group</strong> a fines de agosto de 2026, asumiendo el control absoluto de la operación regional.</li>
          </ul>`
        },
        {
          id: 'modelo-negocio-pauta-subnacional',
          title: '2. Modelo de Financiamiento y Controversia por Pauta Subnacional',
          bodyHtml: `<p>El portal combina alto volumen de publicación, monetización programática, amplificación masiva en X y YouTube (con ciclos como <em>The Right News Show</em>) y aportes voluntarios de lectores.</p>
          <p>A pesar de que el medio se presenta como ajeno a los recursos públicos, investigaciones de <strong>Chequeado</strong> (en colaboración con <em>Factchequeado</em> y <em>La Silla Vacía</em>) basadas en pedidos de acceso a la información pública documentaron que <strong>Madero Media Group SRL percibió al menos $32 millones en pauta oficial subnacional</strong> de administraciones de distinto signo político: las provincias de <strong>Córdoba</strong> y <strong>Tucumán</strong>, la <strong>Ciudad de Buenos Aires (CABA)</strong> y el municipio de <strong>Rosario</strong>, además de exhibir anuncios comerciales de empresas públicas como YPF y Banco Nación.</p>`
        },
        {
          id: 'auditoria-mbfc-factualidad',
          title: '3. Auditoría Internacional (MBFC) y Encuadre en Politicheck',
          bodyHtml: `<p>A diferencia de otros medios nativos locales, <em>La Derecha Diario</em> cuenta con una evaluación formal en <strong>Media Bias/Fact Check (MBFC)</strong>:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-sm text-ink-muted">
            <li><strong>Sesgo político (MBFC):</strong> <em>Far-Right Biased</em> (extrema derecha).</li>
            <li><strong>Precisión factual (MBFC):</strong> <em>Mixed</em> (mixta), señalando uso frecuente de lenguaje emocionalmente cargado, superposición de opinión con información y verificación insuficiente de fuentes.</li>
            <li><strong>Chequeado / Factchequeado (2024–2026):</strong> Documentaron episodios reiterados de desinformación, videos recortados fuera de contexto y amplificación de afirmaciones no verificadas en ciclos electorales.</li>
          </ul>
          <p>En Politicheck figura en <strong>Oficialismo / Derecha</strong> con <strong>Factualidad Mixta</strong> y financiamiento <strong>Privado Corporativo</strong> por su integración en el holding internacional de <em>Right News Media</em>. Explorá su ubicación relativa en el <a href="/guias/mapa-de-medios-argentina" class="text-accent hover:underline font-medium">Mapa de Medios en Argentina</a> o contrastá su modelo digital frente a <a href="/guias/quien-financia-eldiarioar-y-cenital" class="text-accent hover:underline font-medium">elDiarioAR y Cenital</a>.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-financia-eldiarioar-y-cenital',
    title: '¿Quién Financia a elDiarioAR y Cenital? El Modelo de Medios Independientes por Suscripción en Argentina',
    subtitle: 'Estructura societaria de Prensa Digital S.A. y P35SUR S.R.L., membresías abiertas sin paywall, la expansión de Cenital en streaming (C+) y su diferencia con los grandes conglomerados.',
    kicker: 'Financiamiento y Modelos • Periodismo Independiente',
    category: 'financiamiento',
    cluster: 'medios',
    categoryLabel: 'Financiamiento y Modelos',
    publishedAt: '2 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-02T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'elDiarioAR y Cenital',
    faqTitle: 'Preguntas Frecuentes sobre elDiarioAR y Cenital',
    excerpt: 'Cómo se financian elDiarioAR y Cenital en Argentina: quiénes son los accionistas reales de Prensa Digital S.A. y P35SUR S.R.L., membresías abiertas, C+ y transparencia.',
    status: 'publicado',
    sources: [
      'elDiarioAR — Página de Transparencia "Quiénes somos" y comunicados societarios (2020–2026)',
      'Cenital — "Nuestro periodismo", "Mejores Amigos" y legales de P35SUR S.R.L.',
      'SembraMedia / FOPEA — Programas de sustentabilidad de medios nativos digitales',
      'Chequeado (Febrero 2026 y Diciembre 2026) — Relevamientos de pauta oficial bonaerense 2025 y ene–sep 2026 ($53,3M en YouTube PBA para P35SUR S.R.L.)'
    ],
    metaTitle: '¿Quién Financia a elDiarioAR y Cenital? Medios Independientes en Argentina',
    metaDescription: 'elDiarioAR (Prensa Digital S.A.) y Cenital (P35SUR S.R.L.) operan con membresías voluntarias y acceso abierto. Propiedad real a 2026, streaming C+ y comparativa.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-financia-eldiarioar-y-cenital',
    targetSnippet: 'elDiarioAR (editado por Prensa Digital S.A., 100% en manos de sus directivos argentinos desde enero de 2023) y Cenital (P35SUR S.R.L., dirigido por Iván Schargrodsky) se financian mediante membresías voluntarias de lectores con acceso abierto, complementadas con sponsors privados, grants y pauta subnacional.',
    faq: [
      {
        question: '¿Sigue siendo elDiario.es dueño de elDiarioAR?',
        answer: 'No. Aunque el medio español cofundó el proyecto en diciembre de 2020, en enero de 2023 cedió el 100% de las acciones de Prensa Digital S.A. a los socios argentinos (Guillermo Culell, Marcelo Franco y Eduardo Bianco), manteniendo una alianza editorial y tecnológica.'
      },
      {
        question: '¿Quién es el dueño de Cenital y qué es P35SUR S.R.L.?',
        answer: 'Cenital fue fundado en junio de 2019 por un equipo de periodistas encabezado por Iván Schargrodsky. Opera bajo la razón social P35SUR S.R.L. (CUIT 33-71631245-9), con Schargrodsky como director y gerente.'
      },
      {
        question: '¿Qué es C+ y cómo cambió el modelo de Cenital entre 2024 y 2026?',
        answer: 'C+ es el canal de streaming en YouTube lanzado por Cenital en mayo de 2024 con programas como On The Record, 540° y Falla de Mercado. Superó los 100.000 suscriptores y amplió su audiencia sub-35, sumando sponsors audiovisuales a la membresía.'
      },
      {
        question: '¿Cuál es la diferencia entre una membresía abierta y un paywall tradicional?',
        answer: 'En el paywall tradicional (como Clarín o La Nación) el lector paga para destrabar artículos bloqueados. En la membresía abierta de elDiarioAR y Cenital todas las notas son gratuitas y los socios aportan voluntariamente para sostener el acceso universal.'
      },
      {
        question: '¿Reciben pauta oficial los medios independientes por suscripción?',
        answer: 'Su base principal son los socios y auspiciantes privados, pero pueden recibir pauta institucional subnacional: según Chequeado (febrero y diciembre de 2026), P35SUR S.R.L. / Cenital ocupó el 5.° puesto en pauta bonaerense de YouTube entre enero y septiembre de 2026 con $53,3 millones.'
      }
    ],
    content: {
      leadHtml: `<p>Frente a la concentración de los grandes conglomerados y el retiro de la pauta nacional, <strong>elDiarioAR</strong> y <strong>Cenital</strong> consolidaron el principal experimento de <strong>periodismo nativo digital financiado por membresías voluntarias</strong> en Argentina. Ambos comparten el principio de <strong>acceso abierto sin paywall</strong>, pero presentan trayectorias societarias y formatos distintos.</p>`,
      sections: [
        {
          id: 'eldiarioar-propiedad-2023-2026',
          title: '1. elDiarioAR: De Filial Española a Propiedad 100% Argentina',
          bodyHtml: `<p>Lanzado el <strong>10 de diciembre de 2020</strong> como diario hermano de <em>elDiario.es</em> (dirigido por Ignacio Escolar en España), el proyecto atravesó una reestructuración societaria clave en <strong>enero de 2023</strong>:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-sm text-ink-muted">
            <li><strong>Traspaso accionario total:</strong> La editora española cedió el <strong>100% de sus acciones</strong> de la firma local <strong>Prensa Digital S.A.</strong> a los directivos argentinos, manteniéndose desde entonces como aliada editorial y tecnológica pero sin participación accionaria. En esa reorganización también se desvinculó Martín Sivak.</li>
            <li><strong>Conducción vigente (2023–2026):</strong> El capital de <em>Prensa Digital S.A.</em> pertenece íntegramente a <strong>Guillermo Culell</strong> (Director General), <strong>Marcelo Franco</strong> (Director Periodístico) y <strong>Eduardo Bianco</strong> (Administración y Finanzas).</li>
            <li><strong>Ingresos y línea editorial:</strong> Combina cuotas mensuales de socias y socios, publicidad privada y grants internacionales para periodismo de investigación. En Politicheck se ubica en <strong>Oposición / Centro-Izquierda</strong> con <strong>Factualidad Alta</strong>.</li>
          </ul>`
        },
        {
          id: 'cenital-mejores-amigos-c-mas',
          title: '2. Cenital (P35SUR S.R.L.): Newsletters, "Mejores Amigos" y Streaming C+',
          bodyHtml: `<p>Fundado el <strong>7 de junio de 2019</strong> por un equipo encabezado por <strong>Iván Schargrodsky</strong>, Cenital opera bajo la sociedad <strong>P35SUR S.R.L.</strong> (CUIT 33-71631245-9) con un enfoque centrado en newsletters analíticos y periodismo explicativo.</p>
          <p>Su columna vertebral financiera es la comunidad de aportantes <strong>"Mejores Amigos"</strong>, bajo la premisa de que quienes pueden aportar financian la lectura libre del resto. En <strong>mayo de 2024</strong> dio un salto audiovisual con el lanzamiento de <strong>C+</strong> en YouTube (<em>On The Record</em>, <em>540°</em> con María O'Donnell y Ernesto Tenembaum, <em>Falla de Mercado</em>), superando los 100.000 suscriptores y sumando sponsors comerciales. Ese mismo año incorporó como socio minoritario al matemático y empresario <strong>Sebastián Ceria</strong>. También participó en programas de sustentabilidad de <strong>SembraMedia</strong> y, según <strong>Chequeado</strong> (febrero y diciembre de 2026), <em>P35SUR S.R.L.</em> ocupó el <strong>5.° puesto</strong> de pauta bonaerense en YouTube entre enero y septiembre de 2026 con <strong>$53,3 millones</strong> (ver cápsula de <em>Cenital+</em> en el <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>). En Politicheck registra <strong>Centro-Datos</strong> y <strong>Factualidad Muy Alta</strong>.</p>`
        },
        {
          id: 'comparativa-modelos-ecosistema',
          title: '3. Membresía Abierta vs. Conglomerados Tradicionales',
          bodyHtml: `<div class="my-4 overflow-x-auto border border-rule rounded-md">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-surface-muted font-mono text-[11px] uppercase tracking-wider text-ink-muted border-b border-rule">
                <tr>
                  <th class="p-3">Dimensión</th>
                  <th class="p-3">Independientes (elDiarioAR / Cenital)</th>
                  <th class="p-3">Conglomerados (Clarín / LN / Indalo / Olmos)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-rule text-ink-muted">
                <tr>
                  <td class="p-3 font-semibold text-ink">Propiedad</td>
                  <td class="p-3">Periodistas y directivos locales sin holdings extraperiodísticos.</td>
                  <td class="p-3">Grupos diversificados (telecomunicaciones, salud, energía, finanzas).</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold text-ink">Acceso</td>
                  <td class="p-3">Abierto y gratuito; aporte voluntario de lectores.</td>
                  <td class="p-3">Muros de pago (paywalls) o publicidad masiva abierta.</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold text-ink">Vulnerabilidad</td>
                  <td class="p-3">Menor costo fijo, pero expuestos a la caída del ingreso disponible de sus socios.</td>
                  <td class="p-3">Mayor espalda financiera, pero altos costos fijos de TV, papel y redacciones masivas.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Para ver cómo se compara este modelo con todos los holdings nacionales e internacionales, consultá el <a href="/guias/mapa-de-medios-argentina" class="text-accent hover:underline font-medium">Mapa del Ecosistema de Medios en Argentina</a> y las investigaciones sobre <a href="/guias/quien-es-el-dueno-de-clarin" class="text-accent hover:underline font-medium">Grupo Clarín</a> y <a href="/guias/quien-es-el-dueno-de-cronica-grupo-olmos" class="text-accent hover:underline font-medium">Grupo Olmos</a>.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-la-izquierda-diario',
    title: '¿Quién es el Dueño de La Izquierda Diario? PTS, Cooperativa Editora y Financiamiento',
    subtitle: 'Estructura legal de Nuevas Noticias Coop. de Trab. Ltda., impulso político del PTS (FIT-U), Red Internacional de Diarios de la CRP-CI y modelo sin pauta oficial.',
    kicker: 'Investigación de Propiedad • Prensa Partidaria',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '3 de Diciembre, 2026',
    updatedAt: '3 de Diciembre, 2026',
    isoPublishedAt: '2026-12-03T00:00:00Z',
    isoUpdatedAt: '2026-12-03T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'La Izquierda Diario',
    faqTitle: 'Preguntas Frecuentes sobre La Izquierda Diario',
    excerpt: 'Quién es el dueño legal y político de La Izquierda Diario: Nuevas Noticias Coop. de Trab. Ltda., el rol del PTS, su red internacional en 7 idiomas y su financiamiento sin pauta oficial.',
    status: 'publicado',
    sources: [
      'La Izquierda Diario — Quiénes somos, Red Internacional y Términos Legales (Nuevas Noticias Coop. de Trab. Ltda.)',
      'Padrón INAES / Registro de Entidades de la Economía Social (Matrícula 53822, CUIT 30-71465477-9)',
      'Media Bias/Fact Check (MBFC) — Referencia comparada de la edición hermana estadounidense Left Voice',
      'Chequeado (Febrero 2026) — Relevamiento de pauta oficial bonaerense 2025'
    ],
    metaTitle: '¿Quién es el Dueño de La Izquierda Diario? PTS, Cooperativa y Financiamiento',
    metaDescription: 'La Izquierda Diario es editado en Argentina por Nuevas Noticias Coop. de Trab. Ltda. e impulsado políticamente por el PTS (FIT-U). Conocé su financiamiento, red internacional y sesgo.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-la-izquierda-diario',
    targetSnippet: 'La Izquierda Diario es editado legalmente en Argentina por Nuevas Noticias Coop. de Trab. Ltda. (CUIT 30-71465477-9, Matrícula INAES 53822) e impulsado políticamente por el Partido de los Trabajadores Socialistas (PTS), dentro de la Red Internacional de Diarios de la CRP-CI. Dirigido por Fernando Rosso, opera sin paywall y sin pauta oficial.',
    faq: [
      {
        question: '¿Quién es el dueño legal y político de La Izquierda Diario?',
        answer: 'Legalmente la edición argentina es publicada por Nuevas Noticias Cooperativa de Trabajo Limitada (CUIT 30-71465477-9, Matrícula INAES 53822). Políticamente es impulsado de forma explícita por el Partido de los Trabajadores Socialistas (PTS), integrante del Frente de Izquierda y de Trabajadores - Unidad (FIT-U), bajo la dirección de Fernando Rosso.'
      },
      {
        question: '¿Cómo se financia La Izquierda Diario y recibe pauta oficial?',
        answer: 'Sostiene una política editorial explícita de no recibir pauta oficial estatal ni aportes de grandes grupos empresarios. Opera con acceso abierto sin muro de pago y se financia mediante aportes militantes y partidarios del PTS (incluyendo contribuciones de dietas de sus legisladores), suscripciones voluntarias de Comunidad La Izquierda Diario, campañas financieras y ediciones del IPS.'
      },
      {
        question: '¿Qué es la Red Internacional de Diarios y en cuántos idiomas publica?',
        answer: 'Es una red global de portales hermanos impulsada por la Corriente Revolución Permanente - Cuarta Internacional (CRP-CI) con presencia en más de 10 países y 7 idiomas, incluyendo Left Voice (Estados Unidos), Révolution Permanente (Francia), Esquerda Diário (Brasil), Klasse Gegen Klasse (Alemania) y La Voce delle Lotte (Italia).'
      },
      {
        question: '¿Tiene La Izquierda Diario evaluación en Media Bias/Fact Check o MOM Argentina?',
        answer: 'No integra la muestra principal de grandes conglomerados de MOM Argentina ni cuenta con ficha propia en Media Bias/Fact Check. Su portal hermano en Estados Unidos (Left Voice) sí figura en MBFC como Left / Factual Reporting: Mixed, distinción que Politicheck consigna sin equiparar automáticamente ambas ediciones.'
      }
    ],
    content: {
      leadHtml: `<p><strong>La Izquierda Diario</strong> es un portal nativo digital fundado el <strong>16 de septiembre de 2014</strong> en la Argentina. Su titular legal en el país es <strong>Nuevas Noticias Cooperativa de Trabajo Limitada</strong> (CUIT 30-71465477-9, Matrícula INAES 53822), mientras que su impulso político e ideológico corresponde explícitamente al <strong>Partido de los Trabajadores Socialistas (PTS)</strong>, integrante del Frente de Izquierda y de Trabajadores - Unidad (FIT-U).</p>`,
      sections: [
        {
          id: 'estructura-legal-y-conduccion',
          title: '1. Estructura Legal, Cooperativa y Pertenencia Partidaria',
          bodyHtml: `<p>A diferencia de los conglomerados comerciales o de las cooperativas periodísticas sin adscripción política, <em>La Izquierda Diario</em> declara abiertamente su doble arquitectura institucional:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-sm text-ink-muted">
            <li><strong>Razón social editora:</strong> <em>Nuevas Noticias Coop. de Trab. Ltda.</em> (domicilio declarado en Coronel Martín Thompson 507, CABA; Matrícula INAES 53822).</li>
            <li><strong>Impulso político:</strong> Órgano de prensa diario impulsado por el <strong>PTS</strong> en la Argentina, dentro de la <strong>Red Internacional de Diarios</strong> de la <strong>Corriente Revolución Permanente - Cuarta Internacional (CRP-CI)</strong>.</li>
            <li><strong>Dirección y ecosistema:</strong> Dirigido en Argentina por el periodista <strong>Fernando Rosso</strong>. Articula redacciones provinciales, el canal de streaming y YouTube <strong>LID+</strong> (consolidado desde su 10.° aniversario en 2024), el ciclo radial <em>El Círculo Rojo</em>, la revista teórica <em>Ideas de Izquierda</em> y la editorial <em>Ediciones IPS</em>.</li>
          </ul>`
        },
        {
          id: 'red-internacional-y-alcance',
          title: '2. La Red Internacional de Diarios (2014–2026)',
          bodyHtml: `<p>Tras su lanzamiento en septiembre de 2014, el formato fue replicado por organizaciones hermanas de la CRP-CI en más de una decena de países y <strong>7 idiomas</strong> (español, inglés, portugués, francés, alemán, italiano y catalán), conformando una red coordinada con ediciones autónomas locales:</p>
          <div class="my-4 overflow-x-auto border border-rule rounded-md">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-surface-muted font-mono text-[11px] uppercase tracking-wider text-ink-muted border-b border-rule">
                <tr>
                  <th class="p-3">Edición</th>
                  <th class="p-3">País / Idioma</th>
                  <th class="p-3">Organización impulsora</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-rule text-ink-muted">
                <tr>
                  <td class="p-3 font-semibold text-ink">La Izquierda Diario</td>
                  <td class="p-3">Argentina (y ediciones Latam / España)</td>
                  <td class="p-3">PTS (FIT-U) / organizaciones hermanas</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold text-ink">Left Voice</td>
                  <td class="p-3">Estados Unidos (Inglés)</td>
                  <td class="p-3">Left Voice / CRP-CI</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold text-ink">Révolution Permanente</td>
                  <td class="p-3">Francia (Francés)</td>
                  <td class="p-3">Révolution Permanente</td>
                </tr>
                <tr>
                  <td class="p-3 font-semibold text-ink">Esquerda Diário</td>
                  <td class="p-3">Brasil (Portugués)</td>
                  <td class="p-3">MRT (Movimento Revolucionário de Trabalhadores)</td>
                </tr>
              </tbody>
            </table>
          </div>`
        },
        {
          id: 'financiamiento-sin-pauta',
          title: '3. Modelo de Financiamiento: Aportes Militantes y Política de Pauta Cero',
          bodyHtml: `<p>Todo el contenido del portal es de <strong>acceso abierto y sin muro de pago</strong>. Su política institucional rechaza de forma explícita tanto la pauta publicitaria oficial como el financiamiento de grupos empresarios, lo que se corresponde con su ausencia en los relevamientos públicos de pauta nacional y en el ranking bonaerense 2025 relevado por <strong>Chequeado</strong> (febrero de 2026).</p>
          <p>El sostenimiento operativo descansa en cuatro pilares: aportes militantes y partidarios del PTS (incluyendo el excedente de dietas de sus legisladores que equiparan su ingreso al salario docente/trabajador), suscripciones voluntarias de la <strong>Comunidad La Izquierda Diario</strong>, campañas financieras periódicas y ventas del ecosistema editorial <em>Ediciones IPS</em>.</p>`
        },
        {
          id: 'perfil-editorial-politicheck',
          title: '4. Perfil Editorial y Posicionamiento en Politicheck',
          bodyHtml: `<p>En Politicheck figura en <strong>Oposición / Izquierda</strong>, con financiamiento <strong>Sindical / Partidario</strong> y <strong>Factualidad Alta</strong> en sus crónicas documentadas sobre conflictividad laboral, paritarias y sesiones legislativas, aunque con un encuadre abiertamente militante de raíz marxista-trotskista crítico del FMI, las reformas de libre mercado y tanto de gobiernos de derecha como del peronismo.</p>
          <p>Si bien la edición argentina no posee ficha directa en <em>Media Bias/Fact Check</em> (a diferencia de su edición hermana estadounidense <em>Left Voice</em>, calificada allí como <em>Left / Mixed</em>), su transparencia declarada respecto de su filiación partidaria permite al lector identificar sin ambigüedades su punto de vista. Podés compararlo con el extremo opuesto del arco digital en nuestra guía sobre <a href="/guias/quien-es-el-dueno-de-la-derecha-diario" class="text-accent hover:underline font-medium">La Derecha Diario</a> o en el <a href="/guias/mapa-de-medios-argentina" class="text-accent hover:underline font-medium">Mapa de Medios en Argentina</a>.</p>`
        }
      ]
    }
  },
  {
    slug: 'quien-es-el-dueno-de-el-economista',
    title: '¿Quién es el Dueño de El Economista? Esecom S.A., Familia Radonjic y 75 Años de Historia',
    subtitle: 'Propiedad 100% familiar e independiente fuera de los grandes conglomerados, la fundación en 1951 por Milan Stojadinović, la transición directiva de 2026 y su modelo B2B.',
    kicker: 'Investigación de Propiedad • Prensa Económica',
    category: 'propiedad',
    cluster: 'medios',
    categoryLabel: 'Propiedad & Grupos',
    publishedAt: '3 de Diciembre, 2026',
    updatedAt: '3 de Diciembre, 2026',
    isoPublishedAt: '2026-12-03T00:00:00Z',
    isoUpdatedAt: '2026-12-03T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'El Economista',
    faqTitle: 'Preguntas Frecuentes sobre El Economista (Argentina)',
    excerpt: 'Quién es el dueño del diario El Economista de Argentina (eleconomista.com.ar): Esecom S.A., la familia Radonjic, sus 75 años de historia y su diferencia con los homónimos de España y México.',
    status: 'publicado',
    sources: [
      'El Economista — Institucional, Quiénes somos y legales de Esecom S.A. (RNPI 66640933)',
      'Boletín Oficial de la República Argentina — Registros societarios de Esecom S.A. (CUIT 30-70774909-8)',
      'ADEPA y cobertura periodística (Febrero 2026) — Trayectoria y fallecimiento de Juan "Boni" Radonjic',
      'Media Ownership Monitor (MOM / RSF) y Chequeado (Febrero 2026) — Contexto de concentración y pauta provincial'
    ],
    metaTitle: '¿Quién es el Dueño de El Economista (Argentina)? Esecom S.A. y Familia Radonjic',
    metaDescription: 'El Economista (eleconomista.com.ar) pertenece al 100% a la familia Radonjic a través de Esecom S.A. Historia desde 1951, dirección de Alejandro Radonjic y modelo de negocio.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-el-economista',
    targetSnippet: 'El Economista de Argentina (eleconomista.com.ar) es propiedad de Esecom S.A. (CUIT 30-70774909-8), una empresa periodística familiar independiente controlada al 100% por la familia Radonjic y socia de ADEPA. Fundado el 30 de junio de 1951 por Milan Stojadinović, es dirigido actualmente por Alejandro Radonjic.',
    faq: [
      {
        question: '¿Quién es el dueño actual del diario El Economista de Argentina?',
        answer: 'Pertenece al 100% a la familia Radonjic a través de la firma editora Esecom S.A. (CUIT 30-70774909-8, domicilio en Paraguay 776, CABA). Es una empresa periodística familiar independiente sin vínculos accionarios con conglomerados extraperiodísticos.'
      },
      {
        question: '¿Tiene relación El Economista de Argentina con El Economista de España o México?',
        answer: 'No. El Economista de Argentina (eleconomista.com.ar, editado por Esecom S.A.) es una publicación completamente independiente y sin ningún vínculo societario con los diarios homónimos de España (eleconomista.es) ni de México (eleconomista.com.mx).'
      },
      {
        question: '¿Quién fundó El Economista en 1951 y cómo fue la sucesión directiva en 2026?',
        answer: 'Fue fundado el 30 de junio de 1951 en Buenos Aires por el economista y ex primer ministro yugoslavo Milan Stojadinović. Lo sucedieron su yerno Dusan Radonjic (1961) y luego Juan "Boni" Radonjic (director desde 1987 y editor desde 2001). Tras el fallecimiento de Juan Radonjic el 12 de febrero de 2026, su hijo Alejandro Radonjic ejerce como Director Periodístico y Responsable.'
      },
      {
        question: '¿Cómo se financia El Economista frente a los grandes conglomerados económicos?',
        answer: 'Opera con una estructura ágil sostenida por suscripciones digitales (El Economista Digital, con acceso a archivo histórico), publicidad y branded content B2B enfocado en finanzas, agro y energía, newsletters especializados y acuerdos de distribución como Google News Showcase.'
      },
      {
        question: '¿Cuál es la línea editorial y la calidad factual de El Economista en Politicheck?',
        answer: 'Politicheck lo clasifica en Centro-Datos (ideología Centro) con Factualidad Muy Alta, destacándose por su tono técnico, seguimiento riguroso de indicadores de INDEC y BCRA y publicación plural de economistas y consultores.'
      }
    ],
    content: {
      leadHtml: `<p><strong>El Economista</strong> (<code>eleconomista.com.ar</code>) es editado y propiedad de <strong>Esecom S.A.</strong> (CUIT 30-70774909-8, RNPI Nº 66640933), una empresa periodística independiente controlada al <strong>100% por la familia Radonjic</strong>. En un segmento económico dominado por holdings multisectoriales —como <a href="/guias/quien-es-el-dueno-de-ambito-financiero" class="text-accent hover:underline font-medium">Ámbito Financiero</a> (Grupo Indalo), <a href="/guias/quien-es-el-dueno-de-grupo-america-el-cronista" class="text-accent hover:underline font-medium">El Cronista</a> (Grupo América) o <a href="/guias/quien-es-el-dueno-de-cronica-grupo-olmos" class="text-accent hover:underline font-medium">BAE Negocios</a> (Grupo Olmos)—, constituye una excepción de propiedad exclusivamente periodística y familiar.</p>`,
      sections: [
        {
          id: 'origen-1951-y-familia-radonjic',
          title: '1. 75 Años de Historia: De Milan Stojadinović a la Tercera Generación Radonjic',
          bodyHtml: `<p>La trayectoria del medio atraviesa cuatro generaciones de conducción familiar sin cambios de control accionario:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-sm text-ink-muted">
            <li><strong>30 de junio de 1951 — Fundación:</strong> Creado en Buenos Aires como semanario técnico por <strong>Milan Stojadinović</strong>, economista que había sido Ministro de Finanzas, Canciller y Primer Ministro del Reino de Yugoslavia.</li>
            <li><strong>1961 — Continuidad con Dusan Radonjic:</strong> Al fallecer Stojadinović, su yerno Dusan Radonjic asumió la conducción y consolidó su prestigio entre analistas y empresarios.</li>
            <li><strong>1987 / 2001 — Etapa de Juan "Boni" Radonjic:</strong> Economista, exdiputado nacional (UCR, 1983–1985) y exsecretario de Información Pública de Raúl Alfonsín, asumió la dirección en 1987 y la edición general en 2001. Bajo su liderazgo, en <strong>marzo de 2016</strong> el semanario dio el salto a <strong>diario de lunes a viernes</strong> y aceleró su transformación digital.</li>
            <li><strong>Febrero–Junio de 2026 — Transición y 75.° aniversario:</strong> Tras el fallecimiento de Juan "Boni" Radonjic el <strong>12 de febrero de 2026</strong> a los 71 años (destacado institucionalmente por <strong>ADEPA</strong>, entidad de la cual el diario es socio), su hijo <strong>Alejandro Radonjic</strong> ejerce como Director Periodístico y Director Responsable en el año del 75.° aniversario de la publicación.</li>
          </ul>`
        },
        {
          id: 'modelo-negocio-b2b-y-suscripciones',
          title: '2. Modelo de Negocio Multiplataforma y Posición frente a la Pauta',
          bodyHtml: `<p>Al carecer de negocios paralelos en obra pública, salud o telecomunicaciones, la sustentabilidad de <em>Esecom S.A.</em> descansa en una estructura editorial enfocada y diversificación comercial B2B:</p>
          <ul class="list-disc pl-5 space-y-2 my-3 text-sm text-ink-muted">
            <li><strong>El Economista Digital:</strong> Planes de suscripción mensual y anual con acceso a la edición diaria digital y al archivo histórico del periódico, orientados a economistas, ejecutivos, PyMEs y decisores públicos.</li>
            <li><strong>Publicidad B2B y Branded Content:</strong> Suplementos sectoriales, formatos digitales de alto impacto y contenidos patrocinados en banca, mercados de capitales, agroindustria, energía y tecnología.</li>
            <li><strong>Distribución digital y pauta:</strong> Participa en <strong>Google News Showcase</strong> y newsletters especializados. No figura entre los grandes conglomerados receptores en el relevamiento de <strong>Chequeado</strong> (febrero de 2026) sobre la pauta bonaerense 2025.</li>
          </ul>`
        },
        {
          id: 'desambiguacion-y-encuadre-politicheck',
          title: '3. Desambiguación Internacional y Perfil Editorial en Politicheck',
          bodyHtml: `<p>Por rigor documental, conviene aclarar que <em>El Economista</em> de Argentina (<code>eleconomista.com.ar</code>) <strong>no guarda vínculo accionario ni editorial</strong> con <em>elEconomista.es</em> (España) ni con <em>El Economista</em> de México, con los cuales comparte únicamente el nombre histórico.</p>
          <p>En el observatorio de Politicheck, <em>El Economista</em> se ubica en <strong>Centro-Datos</strong> (ideología <em>Centro</em>) con <strong>Factualidad Muy Alta</strong>. Su agenda combina el seguimiento técnico de estadísticas del INDEC, balances del BCRA, comercio exterior y acuerdos con organismos internacionales con columnas de economistas y politólogos de diversas corrientes. Podés contrastar su estructura con los demás diarios económicos del país en el <a href="/guias/mapa-de-medios-argentina" class="text-accent hover:underline font-medium">Mapa de Medios en Argentina</a>.</p>`
        }
      ]
    }
  },
  ...STREAMING_GUIAS_ARTICLES
];

export function getGuiaBySlug(slug: string): GuiaArticle | undefined {
  return GUIAS_ARTICLES.find(a => a.slug === slug);
}

export interface OutletGuideMatcher {
  match: string[];
  slug: string;
  label: string;
}

export const OUTLET_GUIDE_MATCHERS: OutletGuideMatcher[] = [
  { match: ['clarin', 'clarín', 'todo noticias', 'tn'], slug: 'quien-es-el-dueno-de-clarin', label: 'Quién es el dueño de Clarín y su grupo económico' },
  { match: ['la nacion', 'la nación', 'ln+'], slug: 'quien-es-el-dueno-de-la-nacion', label: 'Quién es el dueño de La Nación y LN+' },
  { match: ['infobae'], slug: 'quien-es-el-dueno-de-infobae', label: 'Quién es el dueño de Infobae y cómo se financia' },
  { match: ['ambito', 'ámbito', 'c5n'], slug: 'quien-es-el-dueno-de-ambito-financiero', label: 'Quién es el dueño de Ámbito Financiero y C5N' },
  { match: ['cronista', 'america', 'américa', 'a24'], slug: 'quien-es-el-dueno-de-grupo-america-el-cronista', label: 'Quién es el dueño de Grupo América y El Cronista' },
  { match: ['pagina', 'página', 'ip noticias'], slug: 'quien-es-el-dueno-de-pagina-12', label: 'Quién es el dueño de Página/12 y Grupo Octubre' },
  { match: ['perfil'], slug: 'quien-es-el-dueno-de-editorial-perfil', label: 'Quién es el dueño de Editorial Perfil' },
  { match: ['cronica', 'crónica', 'bae negocios'], slug: 'quien-es-el-dueno-de-cronica-grupo-olmos', label: 'Quién es el dueño de Crónica y BAE Negocios (Grupo Olmos)' },
  { match: ['derecha diario'], slug: 'quien-es-el-dueno-de-la-derecha-diario', label: 'Quién es el dueño de La Derecha Diario' },
  { match: ['eldiarioar', 'cenital'], slug: 'quien-financia-eldiarioar-y-cenital', label: 'Quién financia a elDiarioAR y Cenital' },
  { match: ['izquierda diario'], slug: 'quien-es-el-dueno-de-la-izquierda-diario', label: 'Quién es el dueño de La Izquierda Diario (PTS)' },
  { match: ['el economista', 'eleconomista'], slug: 'quien-es-el-dueno-de-el-economista', label: 'Quién es el dueño de El Economista (Familia Radonjic)' },
];

export function matchGuidesForOutlets(outletNames: string[]): OutletGuideMatcher[] {
  const normalized = outletNames.map((n) => (n || '').toLowerCase());
  return OUTLET_GUIDE_MATCHERS.filter((guide) =>
    normalized.some((name) => guide.match.some((kw) => name.includes(kw)))
  );
}
