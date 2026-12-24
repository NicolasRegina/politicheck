import type { GuiaArticle } from './guias';

const EVIDENCE_BADGE_DOC = `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-surface-muted border border-rule font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">Documentado</span>`;
const EVIDENCE_BADGE_PRESS = `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-surface-muted border border-rule font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">Reportado por prensa</span>`;
const EVIDENCE_BADGE_GAP = `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-surface border border-dashed border-rule font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Sin registro público verificable</span>`;

type StreamingGroup = 'nativos_politicos' | 'generalistas' | 'radio_visual_multimedios';

interface StreamingChannelRecord {
  id: string;
  name: string;
  tableName: string;
  group: StreamingGroup;
  logoUrl: string;
  href?: string;
  linkLabel?: string;
  badge: string;
  entitySummary: string;
  ownersSummary: string;
  fundingSummary: string;
  framingSummary: string;
  ownersDetail: string;
  fundingDetail: string;
  framingDetail: string;
}

const STREAMING_DIRECTORY: StreamingChannelRecord[] = [
  {
    id: 'carajo',
    name: 'Carajo',
    tableName: 'Carajo',
    group: 'nativos_politicos',
    logoUrl: '/images/streamings/carajo.jpg',
    href: '/guias/quien-es-el-dueno-de-carajo',
    badge: 'Canal Nativo de Streaming • Activo',
    entitySummary: 'Carajo S.A. (controlada por Cale Group Media S.A.)',
    ownersSummary: 'Augusto Marini (~65%) y Daniel Parisini (~35%) según prensa',
    fundingSummary: 'Sin pauta directa verificada a Carajo S.A.',
    framingSummary: 'Liberal / libertario, afín al oficialismo nacional',
    ownersDetail: '<strong>Carajo S.A.</strong>, controlada por <strong>Cale Group Media S.A.</strong> (ex <em>Multist S.A.</em>). La prensa reporta <strong>Augusto Marini (~65%)</strong> y <strong>Daniel Parisini (~35%)</strong>. En agosto de 2026, Cale Group Media adjudicó la concesión del Canal de la Ciudad (GCBA).',
    fundingDetail: 'YouTube, aportes voluntarios (<code>carajostream.tv/suscribite</code>) y sponsors privados. Sin pauta directa verificada a <em>Carajo S.A.</em> en <em>Chequeado</em> ni boletines consultados.',
    framingDetail: 'Línea editorial explícitamente liberal/libertaria y afín al Gobierno nacional, con presencia de funcionarios en ejercicio en el ciclo <em>Las Tres Anclas</em>.',
  },
  {
    id: 'neura',
    name: 'Neura Media',
    tableName: 'Neura',
    group: 'nativos_politicos',
    logoUrl: '/images/streamings/neura.jpg',
    href: '/guias/quien-es-el-dueno-de-neura',
    badge: 'Canal Nativo de Streaming • Activo en digital',
    entitySummary: 'Sin edicto "Neura Media S.A."; FM 89.7: 121 One To One S.A.',
    ownersSummary: 'Fantino, A. Rodríguez y L. Torres (Figliuolo vendió su 25% en 2025)',
    fundingSummary: 'Sin pauta directa verificada en Chequeado/BORA',
    framingSummary: 'Economía pro-mercado y política afín con cruces puntuales',
    ownersDetail: 'Fundado en partes iguales (25% c/u) por <strong>Alejandro Fantino</strong>, <strong>Sergio "Tronco" Figliuolo</strong>, <strong>Agustín Rodríguez</strong> y <strong>Leonardo Torres</strong>. A fines de 2025 Figliuolo vendió su 25% al asumir como diputado nacional. Licencia FM 89.7: <em>121 One To One de Publicidad S.A.</em>',
    fundingDetail: 'Sponsors corporativos y monetización digital. Sin pauta directa verificada. Fantino reconoció públicamente amistad y "ayuda" de Pablo Toviggino (AFA) en los inicios del canal (sin participación accionaria formal registrada).',
    framingDetail: 'Actualidad política, entrevistas extensas y fuerte eje económico-financiero de perfil pro-mercado.',
  },
  {
    id: 'gelatina',
    name: 'Gelatina',
    tableName: 'Gelatina',
    group: 'nativos_politicos',
    logoUrl: '/images/streamings/gelatina.jpg',
    href: '/guias/quien-es-el-dueno-de-gelatina',
    badge: 'Canal Nativo de Streaming • Activo',
    entitySummary: 'Una Offshore S.A. (<span class="font-mono">30-71618087-1</span>)',
    ownersSummary: 'Pedro Rosemblat (90%) y Sergio Rosemblat (10%)',
    fundingSummary: 'Anexo PBA Exp. 2140-4708-2023 (monto no accesible); fuera del top 5 YT',
    framingSummary: 'Progresista / peronista-kirchnerista (entrevistas transversales)',
    ownersDetail: '<strong>Una Offshore S.A.</strong> (CUIT <code>30-71618087-1</code>, transformada desde S.S. en marzo de 2024): <strong>Pedro Rosemblat Amado (90%)</strong> y <strong>Sergio Adrián Rosemblat (10%)</strong>.',
    fundingDetail: 'Modelo híbrido: ~20.000 socios mensuales (~50% de los ingresos según programación), área comercial (~40%) y shows en estadios/teatros. Fuera del top 5 YouTube PBA de <em>Chequeado</em>; consta anexo oficial PBA Exp. <code>2140-4708-2023</code> (monto no accesible).',
    framingDetail: 'Identidad progresista/peronista y humor político, con entrevistas transversales a Cristina Fernández de Kirchner (2024) y Javier Milei (23/12/2026).',
  },
  {
    id: 'carnaval',
    name: 'Carnaval Stream',
    tableName: 'Carnaval',
    group: 'nativos_politicos',
    logoUrl: '/images/streamings/carnaval.jpg',
    href: '/guias/quien-es-el-dueno-de-carnaval-stream',
    badge: 'Canal Nativo de Streaming • En pausa (27/11/2026)',
    entitySummary: 'Clase 79 Producciones S.R.L. (<span class="font-mono">30-71818974-4</span>)',
    ownersSummary: 'Pablo Jiménez y Guido Valeri (ex Buktus Sure S.R.L.)',
    fundingSummary: '$21,7 M PBA 2025; 3.° YouTube PBA ene–sep 2026 ($60 M)',
    framingSummary: 'Confrontativo, crítico del oficialismo (en pausa desde 27/11/2026)',
    ownersDetail: 'Debutó bajo <strong>Buktus Sure S.R.L.</strong> (Héctor Federico Gauna) y a los ~22 días pasó a <strong>Clase 79 Producciones S.R.L.</strong> (<code>30-71818974-4</code>), encabezada por <strong>Pablo Jiménez</strong> y <strong>Guido Valeri</strong>.',
    fundingDetail: '<em>Chequeado</em> documentó $21,7 M de pauta PBA en 2025 y <strong>$60 M en ene–sep 2026 (3.° lugar YouTube PBA)</strong>. Bajo escrutinio periodístico y judicial por presuntos vínculos financieros con Pablo Toviggino, quien los niega.',
    framingDetail: 'Tono confrontativo y fuertemente crítico del oficialismo nacional. Tras salidas de Tinelli, Fantino (jun 2026) y Rial (oct 2026), cerró su grilla anual en noviembre con retorno incierto para 2027.',
  },
  {
    id: 'blender',
    name: 'Blender',
    tableName: 'Blender',
    group: 'nativos_politicos',
    logoUrl: '/images/streamings/blender.jpg',
    href: '/guias/quien-es-el-dueno-de-blender',
    badge: 'Canal Nativo de Streaming • Activo (giro 2026)',
    entitySummary: 'Blender Media S.A. (<span class="font-mono">30-71854737-3</span>)',
    ownersSummary: 'Augusto Marini / Cale Group (compró tenencia MediaHub en 2025)',
    fundingSummary: 'Orden 71/2025 Defensoría del Pueblo PBA ($108 M)',
    framingSummary: '2023–mid 2026 progresista; giro a entretenimiento en 2026',
    ownersDetail: '<strong>Blender Media S.A.</strong> (CUIT <code>30-71854737-3</code>; antecedente inicial <em>Multist S.A.</em>). En 2025 <strong>Augusto Marini (Cale Group)</strong> compró las acciones de MediaHub y consolidó el control simultáneo con <em>Carajo</em>.',
    fundingDetail: 'Sponsors privados y YouTube (~15–20% est.). Pauta pública documentada: <strong>Orden N.° 71/2025 de la Defensoría del Pueblo PBA por $108 M</strong> (abr–dic 2025).',
    framingDetail: 'Entre 2023 y mediados de 2026 tuvo impronta progresista/peronista; tras el conflicto laboral de junio de 2026 y la salida de Tomás Rebord (julio), giró hacia entretenimiento y actualidad general.',
  },
  {
    id: 'olga',
    name: 'Olga',
    tableName: 'Olga',
    group: 'generalistas',
    logoUrl: '/images/streamings/olga.jpg',
    href: '/guias/quien-es-el-dueno-de-olga',
    badge: 'Canal Nativo de Streaming • Activo',
    entitySummary: 'BSL S.A. (<span class="font-mono">30-71800271-7</span>)',
    ownersSummary: 'Cella (40%), Guemdjian (40%) y Granados (20%) según prensa',
    fundingSummary: 'EMTURyC Mar del Plata: $120 M (2024) y $60 M (may 2026)',
    framingSummary: 'Entretenimiento masivo sin alineamiento partidario explícito',
    ownersDetail: '<strong>BSL S.A.</strong> (CUIT <code>30-71800271-7</code>, titular de la marca <em>"Olga en Vivo"</em> en INPI). Prensa concordante reporta <strong>Cella (40%) / Guemdjian (40%) / Migue Granados (20%)</strong>. En nov–dic 2026 se reportó interés exploratorio de Sebastián Ceria; el canal descartó una venta inminente.',
    fundingDetail: 'Líder en PNT privado (<em>Seenka</em>), shows en estadios/teatros y <code>olga.store</code>. Fuera del top 5 YouTube PBA, pero registra pauta municipal en <strong>Mar del Plata (EMTURyC)</strong>: $120 M cuestionados en 2024 y $60 M en mayo de 2026.',
    framingDetail: 'Entretenimiento, humor y música sin alineamiento partidario explícito, con franja informativa matutina (<em>Paraíso fiscal</em>) y coberturas electorales especiales.',
  },
  {
    id: 'luzu',
    name: 'Luzu TV',
    tableName: 'Luzu TV',
    group: 'generalistas',
    logoUrl: '/images/streamings/luzu-tv.jpg',
    href: '/guias/quien-es-el-dueno-de-luzu-tv',
    badge: 'Canal Nativo de Streaming • Activo',
    entitySummary: 'Luzu TV S.A. (<span class="font-mono">30-71750960-5</span>)',
    ownersSummary: 'Occhiato y Rivero (75%); Moncayo y Rojas (25%)',
    fundingSummary: 'CEO negó pauta estatal; fuera del top 5 YT PBA',
    framingSummary: 'Entretenimiento y cultura joven sin polarización política',
    ownersDetail: '<strong>Luzu TV S.A.</strong> (CUIT <code>30-71750960-5</code>, Av. Cabildo 1507, CABA). <strong>Nicolás Occhiato y Gabriela Rivero (75% conjunto)</strong>; <strong>Santiago Moncayo y Martín Rojas (25%)</strong>. Alianza de contenidos con Telefe en mayo de 2025 sin cesión accionaria.',
    fundingDetail: 'Cuatro unidades: Media (74%), <em>Luzu Experience</em> (21%), <em>Luzu Produce</em> y <code>luzutv.shop</code>. La CEO declaró a <em>Forbes</em> no recibir pauta estatal; <em>FM La Boca</em> enumeró a YPF entre las marcas vistas en pantalla (sin desglose público).',
    framingDetail: 'Entretenimiento y cultura joven; evita deliberadamente la polarización partidaria cotidiana.',
  },
  {
    id: 'bondi',
    name: 'Bondi Live',
    tableName: 'Bondi Live',
    group: 'generalistas',
    logoUrl: '/images/streamings/bondi-live.jpg',
    href: '/guias/quien-es-el-dueno-de-bondi-live',
    badge: 'Canal Nativo de Streaming • Comprado por Grupo Octubre (oct. 2026)',
    entitySummary: 'More Televisión S.A. (<span class="font-mono">30-71400757-9</span>) / Grupo Octubre',
    ownersSummary: 'Grupo Octubre (100% desde 28/10/2026; ex Mandarina / Chihade)',
    fundingSummary: 'Sin top 5 YT PBA individual; antecedentes TV abierta en More TV',
    framingSummary: 'Espectáculos y farándula; propiedad sindical-política desde oct. 2026',
    ownersDetail: 'Lanzado por <strong>Mandarina Contenidos</strong> (<strong>More Televisión S.A.</strong>, CUIT <code>30-71400757-9</code>, Mariano Chihade). El <strong>28 de octubre de 2026</strong>, el <strong>Grupo Octubre</strong> (Víctor Santa María) adquirió el 100% de la productora y del canal.',
    fundingDetail: 'PNT privado, YouTube (>420k subs) y sinergia con TV abierta (<em>LAM</em>, <em>DDM</em>). No figura como beneficiario individual destacado en YouTube PBA (<em>Chequeado</em>, dic. 2026), aunque pasa a integrar un multimedio receptor de pauta.',
    framingDetail: 'Espectáculos, farándula y actualidad televisiva sin franja político-partidaria diaria. El 23/12/2026 Ángel de Brito anunció su desvinculación de <em>Bondi</em> y <em>Mandarina</em>.',
  },
  {
    id: 'lacasa',
    name: 'La Casa Streaming',
    tableName: 'La Casa',
    group: 'generalistas',
    logoUrl: '/images/streamings/la-casa-streaming.jpg',
    href: '/guias/quien-es-el-dueno-de-la-casa-streaming',
    badge: 'Canal Nativo de Streaming • Activo',
    entitySummary: 'Expansión S.A.S. (<span class="font-mono">30-71583702-8</span>, ref. holding)',
    ownersSummary: 'Iván Sasovsky (y familia declarada); fundado c/ Mellino y Novoa',
    fundingSummary: 'PNT, recitales y YouTube (~1,34M subs); sin pauta estatal verificada',
    framingSummary: 'Juvenil, pop, música y entretenimiento sin agenda partidaria',
    ownersDetail: 'Impulsado en enero de 2024 por <strong>Iván Sasovsky</strong> (<em>Expansion Holding</em> / <strong>Expansión S.A.S.</strong>), <strong>Sebastián Mellino</strong> (<em>Once Loops</em>) y <strong>Matías Novoa</strong> (<em>Twenty Seven</em>). En agosto de 2026 el canal ratificó que Sasovsky y su familia son los propietarios.',
    fundingDetail: 'YouTube (~1,34M suscriptores), PNT privado, activaciones de verano en Punta del Este y transmisiones de recitales multitudinarios. Sin pauta estatal verificada en <em>Chequeado</em>.',
    framingDetail: 'Entretenimiento joven, moda, cocina y música (<em>Rumis</em>, <em>Al horno con Maru</em>), sin cobertura político-electoral sistemática.',
  },
  {
    id: 'eldestape',
    name: 'El Destape (AM 1070 / Sin Fin)',
    tableName: 'El Destape',
    group: 'radio_visual_multimedios',
    logoUrl: '/images/streamings/el-destape.jpg',
    href: '/guias/quien-es-el-dueno-de-el-destape',
    badge: 'Radio Visual / Streaming de Radio • Multimedio activo',
    entitySummary: 'Talar Producciones S.A. (<span class="font-mono">33-71448833-9</span>) / La Ñata S.A.',
    ownersSummary: 'Roberto Navarro, Nicolás Navarro y M. Florencia Navarro',
    fundingSummary: '2.° general PBA ene–sep 2026: $3.372 M (web + radio)',
    framingSummary: 'Peronista / kirchnerista, crítico de gestiones liberales',
    ownersDetail: '<strong>Talar Producciones S.A.</strong> (<code>33-71448833-9</code>), <strong>Producciones La Ñata S.A.</strong> (<code>30-71490926-2</code>) y <em>El Destape Radio S.A.</em> Propiedad familiar de <strong>Roberto Daniel Navarro</strong> y sus hijos Nicolás y María Florencia.',
    fundingDetail: 'Comunidad de suscriptores (sin conteo auditado), publicidad privada y pauta estatal PBA: 5.° lugar en 2025 (~4,9% de $58.300 M) y <strong>2.° lugar general ene–sep 2026 con $3.372 M (10,2%)</strong> ($1.916 M web + $1.455 M radio, <em>Chequeado</em>).',
    framingDetail: 'Línea editorial peronista/kirchnerista y crítica de gobiernos liberales/conservadores. Único caso del bloque con ficha en <em>Media Ownership Monitor / RSF</em>.',
  },
  {
    id: 'futurock',
    name: 'Futurock',
    tableName: 'Futurock',
    group: 'radio_visual_multimedios',
    logoUrl: '/images/streamings/futurock.jpg',
    href: '/guias/quien-es-el-dueno-de-futurock',
    badge: 'Radio Visual / Streaming de Radio • Nativa digital activa',
    entitySummary: 'Futurock Producciones S.R.L. (<span class="font-mono">30-71521370-9</span>)',
    ownersSummary: 'Julia Mengolini, Federico Vázquez y Matías Messoulam',
    fundingSummary: '2.° YouTube PBA ene–sep 2026 ($87,1 M)',
    framingSummary: 'Progresista / cultural-político, crítico del oficialismo',
    ownersDetail: '<strong>Futurock Producciones S.R.L.</strong> (CUIT <code>30-71521370-9</code>, constituida el 03/03/2016). Propiedad de <strong>Julia Mengolini, Federico Vázquez y Matías Messoulam</strong> (Sebastián Vázquez figuró en el acta original). <strong>No es una cooperativa</strong> ni transmite en FM 95.1.',
    fundingDetail: 'Aportes mensuales de <em>Comunidad Futurock</em>, publicidad privada, <em>Ediciones Futurock</em> y pauta pública: <strong>2.° mayor receptor en YouTube PBA (ene–sep 2026) con $87,1 millones</strong> (<em>Chequeado</em>).',
    framingDetail: 'Actualidad política, feminismo, derechos humanos, cultura y humor con postura progresista y crítica del Gobierno nacional.',
  },
  {
    id: 'vorterix',
    name: 'Vorterix',
    tableName: 'Vorterix',
    group: 'radio_visual_multimedios',
    logoUrl: '/images/streamings/vorterix.jpg',
    href: '/guias/quien-es-el-dueno-de-vorterix',
    badge: 'Radio Visual / Streaming de Radio • Concurso preventivo',
    entitySummary: 'Vorterix S.A. (<span class="font-mono">30-71219108-9</span>); FM 92.1: Zirma S.A.',
    ownersSummary: 'Mario Pergolini (~85,15%) y South Media / Indalo (14,85%)',
    fundingSummary: 'PNT privado y Teatro Vorterix; fuera del top 5 YT PBA 2026',
    framingSummary: 'Rock, cultura pop y humor irónico sin línea partidaria orgánica',
    ownersDetail: '<strong>Vorterix S.A.</strong> (CUIT <code>30-71219108-9</code>): <strong>Mario Pergolini (~85,15%)</strong> y <strong>South Media Investment / Grupo Indalo (14,85%)</strong>. Licencia FM 92.1 MHz a nombre de <strong>Zirma S.A.</strong> (ENACOM).',
    fundingDetail: 'PNT privado (<em>Seenka</em>), YouTube (~1,03M subs) y explotación del Teatro Vorterix. En concurso preventivo judicial (plan ARCA 8 años por $704,5M frenado por reclamo laboral de $241M). Sin presencia destacada en YouTube PBA 2026.',
    framingDetail: 'Cultura rock, entretenimiento y opinión irónica sobre coyuntura (<em>Paren la Mano</em>, Pergolini; <em>¿Y qué?</em> de Guille Aquino cerró a fines de dic. 2026).',
  },
  {
    id: 'cenital',
    name: 'Cenital+ (C+)',
    tableName: 'Cenital+ (C+)',
    group: 'radio_visual_multimedios',
    logoUrl: '/images/streamings/cenital.jpg',
    href: '/guias/quien-financia-eldiarioar-y-cenital',
    linkLabel: 'Ver guía de Cenital →',
    badge: 'Canal Nativo de Streaming • Cápsula del Mapa Pilar',
    entitySummary: 'P35SUR S.R.L. (<span class="font-mono">33-71631245-9</span>)',
    ownersSummary: 'Iván Schargrodsky y socio minoritario Sebastián Ceria',
    fundingSummary: '5.° YouTube PBA ene–sep 2026 ($53,3 M)',
    framingSummary: 'Análisis político de nicho y entrevistas plurales',
    ownersDetail: '<strong>P35SUR S.R.L.</strong> (CUIT <code>33-71631245-9</code>, Mercedes 3880, CABA). Gerente: <strong>Iván Schargrodsky</strong>. Desde 2024 cuenta con el matemático y empresario <strong>Sebastián Ceria</strong> como socio minoritario.',
    fundingDetail: 'Membresías de lectores (<em>Mejores Amigos</em>), sponsors y eventos. Según <em>Chequeado</em> (dic. 2026), ocupó el <strong>5.° puesto en YouTube PBA (ene–sep 2026) con $53,3 millones</strong>.',
    framingDetail: 'Análisis político y económico especializado con entrevistas plurales. La edición digital de Cenital sí forma parte de las 31 redacciones monitoreadas por Politicheck.',
  },
  {
    id: 'urbana',
    name: 'Urbana Play (FM 104.3)',
    tableName: 'Urbana Play',
    group: 'radio_visual_multimedios',
    logoUrl: '/images/streamings/urbana-play.jpg',
    badge: 'Radio Visual / Streaming de Radio • Cápsula del Mapa Pilar',
    entitySummary: 'Urbana Play S.A. (<span class="font-mono">30-71728103-5</span>); LRL322 (FM 104.3)',
    ownersSummary: 'Kuarzo Entertainment (Martín Kweller, Guido Kaczka y socios)',
    fundingSummary: 'Líder en frecuencia de PNT privado (Seenka ~32% inserciones)',
    framingSummary: 'Radio visual generalista / periodística sin militancia partidaria',
    ownersDetail: 'Emisora híbrida lanzada el 17/02/2021 (señal <strong>LRL322</strong>). Operada por <strong>Kuarzo Entertainment Argentina</strong> y constituida como <strong>Urbana Play S.A.</strong> (<code>30-71728103-5</code>) por Martín Kweller, Guido Kaczka, Eduardo Cohen Watkins y Viviana Koffman.',
    fundingDetail: 'Según <em>Seenka</em> (Cámara Argentina de Anunciantes), ocupa el 3.° puesto en marcas únicas y lidera junto a <em>Olga</em> la frecuencia diaria de PNT (~32% de inserciones). Menciones menores de pauta PBA a Kuarzo en análisis sectoriales de 2025.',
    framingDetail: 'Periodismo de actualidad, cultura y entretenimiento (<em>Perros de la Calle</em>, <em>De Acá en Más</em>, <em>Todo Pasa</em>, <em>Vuelta y Media</em>), con fuerte tracción en clips digitales.',
  },
];

function buildMasterTableRowsHtml(): string {
  return STREAMING_DIRECTORY.map((c) => {
    const nameHtml = c.href
      ? `<a href="${c.href}" class="hover:text-accent hover:underline align-middle">${c.tableName}</a>`
      : `<span class="align-middle">${c.tableName}</span>`;
    return `<tr>
      <td class="p-3 font-semibold text-ink whitespace-nowrap"><img src="${c.logoUrl}" alt="${c.name}" width="24" height="24" class="w-6 h-6 rounded-sm border border-rule object-cover inline-block mr-2 align-middle" loading="lazy" />${nameHtml}</td>
      <td class="p-3">${c.entitySummary}</td>
      <td class="p-3">${c.ownersSummary}</td>
      <td class="p-3">${c.fundingSummary}</td>
      <td class="p-3">${c.framingSummary}</td>
    </tr>`;
  }).join('\n');
}

function buildPillarGroupCardsHtml(group: StreamingGroup): string {
  return STREAMING_DIRECTORY.filter((c) => c.group === group)
    .map((c) => {
      const linkHtml = c.href
        ? `<a href="${c.href}" class="font-mono text-[11px] font-semibold text-accent hover:underline whitespace-nowrap shrink-0">${c.linkLabel || 'Ver investigación →'}</a>`
        : '';
      return `<div class="p-4 rounded-md border border-rule bg-surface space-y-2.5 font-sans text-xs sm:text-sm">
        <div class="flex items-start justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <img src="${c.logoUrl}" alt="Logo oficial de ${c.name}" width="44" height="44" class="w-11 h-11 rounded-md border border-rule object-cover shrink-0 bg-surface-muted" loading="lazy" />
            <div class="min-w-0">
              <div class="font-editorial text-base sm:text-lg font-bold text-ink leading-tight">${c.name}</div>
              <div class="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-0.5">${c.badge}</div>
            </div>
          </div>
          ${linkHtml}
        </div>
        <p class="text-ink-secondary leading-relaxed"><strong class="text-ink">Propiedad y socios:</strong> ${c.ownersDetail}</p>
        <p class="text-ink-secondary leading-relaxed"><strong class="text-ink">Monetización y pauta:</strong> ${c.fundingDetail}</p>
        <p class="text-ink-secondary leading-relaxed"><strong class="text-ink">Encuadre editorial:</strong> ${c.framingDetail}</p>
      </div>`;
    })
    .join('\n');
}

function streamingIdentityCard(opts: {
  logoUrl: string;
  name: string;
  entity: string;
  status: string;
  launched: string;
  platforms: string;
  owners: string;
  brand: string;
}): string {
  return `<div class="p-4 rounded-md bg-surface-muted border border-rule space-y-3 my-4 font-sans text-xs sm:text-sm">
    <div class="flex items-center gap-3 pb-3 border-b border-rule">
      <img src="${opts.logoUrl}" alt="Logo oficial de ${opts.name}" width="44" height="44" class="w-11 h-11 rounded-md border border-rule object-cover shrink-0 bg-surface" loading="lazy" />
      <div class="min-w-0">
        <div class="font-editorial text-base font-bold text-ink leading-tight">${opts.name}</div>
        <div class="font-mono text-[11px] text-ink-muted truncate">${opts.status}</div>
      </div>
    </div>
    <dl class="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
      <div><dt class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Razón social / CUIT</dt><dd class="text-ink font-medium mt-0.5">${opts.entity}</dd></div>
      <div><dt class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Marca / licencia</dt><dd class="text-ink mt-0.5">${opts.brand}</dd></div>
      <div><dt class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Lanzamiento</dt><dd class="text-ink mt-0.5">${opts.launched}</dd></div>
      <div><dt class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Plataforma principal</dt><dd class="text-ink mt-0.5">${opts.platforms}</dd></div>
      <div class="sm:col-span-2"><dt class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">Socios / conducción reportada</dt><dd class="text-ink mt-0.5">${opts.owners}</dd></div>
    </dl>
  </div>`;
}

function evidenceThreeTiersHtml(opts: {
  documentedHtml: string;
  pressTitle?: string;
  pressHtml: string;
  gapsHtml: string;
}): string {
  const pressTitle = opts.pressTitle || 'Versiones e investigaciones periodísticas (y descargos)';
  return `<div class="space-y-4">
    <div class="p-4 rounded-md border border-rule bg-surface space-y-2">
      <div class="flex flex-wrap items-center gap-2">${EVIDENCE_BADGE_DOC}<span class="font-mono text-xs font-semibold text-ink">Hechos documentados</span></div>
      ${opts.documentedHtml}
    </div>
    <div class="p-4 rounded-md border border-rule bg-surface space-y-2">
      <div class="flex flex-wrap items-center gap-2">${EVIDENCE_BADGE_PRESS}<span class="font-mono text-xs font-semibold text-ink">${pressTitle}</span></div>
      ${opts.pressHtml}
    </div>
    <div class="p-4 rounded-md border border-dashed border-rule bg-surface-muted space-y-2">
      <div class="flex flex-wrap items-center gap-2">${EVIDENCE_BADGE_GAP}<span class="font-mono text-xs font-semibold text-ink-muted">Datos sin registro público verificable</span></div>
      <p class="text-sm text-ink-secondary">${opts.gapsHtml}</p>
    </div>
  </div>`;
}

export const STREAMING_GUIAS_ARTICLES: GuiaArticle[] = [
  {
    slug: 'mapa-de-streamings-politicos-argentina',
    title: 'Mapa de Streamings Políticos en Argentina: Quiénes son los Dueños, Financiamiento y Pauta',
    subtitle: 'Radiografía societaria de 14 señales clave —nativos de streaming y radios visuales—: razones sociales, socios, pauta estatal verificada y encuadres.',
    kicker: 'Pilar Central • Observatorio de Streamings',
    category: 'streamings',
    cluster: 'streamings',
    isPillar: true,
    categoryLabel: 'Streamings Políticos',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 16,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Observatorio de Streamings Politicheck',
    faqTitle: 'Preguntas Frecuentes sobre el Mapa de Streamings Políticos en Argentina',
    excerpt: 'Quiénes son los dueños reales detrás de los principales canales de streaming y radios visuales de Argentina, cómo se financian entre PNT, membresías y pauta subnacional, y qué no es público todavía.',
    heroImageUrl: '/images/guias/mapa-de-streamings-politicos-argentina.jpg',
    imageCaption: 'Estudio en vivo de OLGA en Palermo (CABA), ejemplo de la estética de streaming visual en Argentina. Foto: Gonzalo Nenna en OLGA En Vivo — Gfn1234 (CC0 1.0, Wikimedia Commons).',
    status: 'publicado',
    sources: [
      'Boletín Oficial de la República Argentina (BORA) y Boletín Oficial GCBA (LPU N.° 10002-0321-LPU26)',
      'Chequeado (Abril, Junio, Noviembre y Diciembre 2026) — Relevamientos de pauta PBA, Banco Nación e YPF',
      'ENACOM (Res. 3897/2019), SIBOM PBA y Normas PBA (Exp. 2140-4708-2023)',
      'Cámara Argentina de Anunciantes / Seenka Media Data y Media Ownership Monitor Argentina (RSF)',
      'Investigaciones de Clarín, La Nación, Perfil, Forbes Argentina, Infobae, elDiarioAR e iProfesional'
    ],
    sourceLinks: [
      { label: 'Chequeado — Publicidad oficial de Kicillof ene–sep 2026 y ranking YouTube PBA (05/12/2026, act. 09/12/2026)', url: 'https://chequeado.com/investigaciones/la-publicidad-oficial-del-gobierno-de-kicillof-indalo-recibio-el-18-del-total-y-el-destape-duplico-su-participacion/' },
      { label: 'Chequeado — YPF gastó casi $121 mil millones en publicidad en 2026 (14/11/2026)', url: 'https://chequeado.com/investigaciones/ypf-gasto-casi-121-mil-millones-en-publicidad-en-2026-y-alcanzo-el-tercer-valor-real-mas-alto-desde-2012/' },
      { label: 'Chequeado — Banco Nación aumentó 86% real la pauta en 2 años (07/04/2026)', url: 'https://chequeado.com/investigaciones/publicidad-oficial-en-el-gobierno-de-milei-el-banco-nacion-aumento-un-86-la-pauta-en-medios-en-2-anos/' },
      { label: 'Cámara Argentina de Anunciantes — Reporte Seenka de publicidad en streaming', url: 'https://anunciantes.org.ar/seenka-tv-streaming-reporte-de-publicidad/' },
      { label: 'Perfil — Informe Seenka: marcas que publicitan en streaming argentino', url: 'https://www.perfil.com/noticias/protagonistas/cuantas-marcas-publicitan-en-streaming-argentino-olga-luzuocchiato-migue-granados.phtml' },
      { label: 'Infobae — Grupo Octubre compró Mandarina Contenidos y Bondi (28/10/2026)', url: 'https://www.infobae.com/economia/2026/10/28/grupo-octubre-compro-la-productora-mandarina-contenidos-y-el-canal-de-streaming-bondi/' },
      { label: 'Boletín Oficial (2.ª Sección, 09/03/2016) — Edicto Futurock Producciones S.R.L. (copia Scribd)', url: 'https://es.scribd.com/document/303898470/Boletin-Oficial-2016-03-09-2%C2%BA-Seccion' },
      { label: 'SIBOM PBA — Acto oficial Futurock Producciones S.R.L. (Boletín 12013)', url: 'https://sibom.slyt.gba.gob.ar/bulletins/12013/contents/2158366' },
      { label: 'GCBA Boletín Oficial — Preadjudicación LPU N.° 10002-0321-LPU26 (Canal de la Ciudad)', url: 'https://documentosboletinoficial.buenosaires.gob.ar/publico/ck_LIC-LPU-PREADJUDICACION-MHFGC-DGCOYP-0321-26-7390.pdf' },
      { label: 'Boletín Oficial — Aviso societario de Vorterix S.A. (CUIT 30-71219108-9)', url: 'https://www.boletinoficial.gob.ar/pdf/linkQR/NmRXalE0Z25QMForeFpJZ1U0d1UwZz09' },
      { label: 'Clarín — Comunicado oficial de La Casa Streaming sobre su propiedad (agosto 2026)', url: 'https://www.clarin.com/fama/casa-streaming-desmintio-hermano-tini-stoessel-dueno-canal-dice-comunicado_0_wPciIUJ67n.html' },
      { label: 'Boletín Oficial (2.ª Sección, 22/06/2021) — Constitución de Urbana Play S.A. (copia Scribd)', url: 'https://es.scribd.com/document/744234392/2021-06-22segunda-1' }
    ],
    metaTitle: 'Mapa de Streamings Políticos en Argentina: Dueños, Pauta y Financiamiento',
    metaDescription: 'Radiografía verificada de 14 señales clave del streaming y la radio visual argentina: sociedades, socios, pauta pública y sesgo editorial.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/mapa-de-streamings-politicos-argentina',
    targetSnippet: 'El mapa del streaming y la radio visual argentina reúne 12 monografías individuales (Carajo, Neura, Gelatina, Carnaval, Blender, Olga, Luzu TV, Bondi Live, La Casa Streaming, El Destape, Futurock y Vorterix) más cápsulas sobre Cenital+ (C+) y Urbana Play, diferenciando evidencia documentada, reportes periodísticos y vacíos registrales.',
    faq: [
      {
        question: '¿Quiénes son los dueños de los principales streamings políticos en Argentina?',
        answer: 'Carajo y Blender están bajo control de Augusto Marini (Cale Group); Gelatina opera bajo Una Offshore S.A. (Pedro y Sergio Rosemblat); Neura fue fundado por Fantino, Figliuolo (vendió su 25% en 2025), Rodríguez y Torres; Carnaval pasó a Clase 79 Producciones S.R.L. (Jiménez y Valeri); Olga opera bajo BSL S.A. (Cella, Guemdjian y Granados); Luzu TV bajo Luzu TV S.A. (Occhiato, Rivero, Moncayo y Rojas); Bondi Live fue adquirido al 100% por el Grupo Octubre en octubre de 2026; La Casa Streaming se vincula a Iván Sasovsky (Expansión S.A.S.); El Destape a la familia Navarro; Futurock a Futurock Producciones S.R.L. (Mengolini, F. Vázquez y Messoulam); y Vorterix a Vorterix S.A. (Pergolini ~85,15% y South Media/Indalo 14,85%).'
      },
      {
        question: '¿Qué canales recibieron pauta oficial bonaerense en YouTube en 2026?',
        answer: 'Según Chequeado (publicado el 5 y actualizado el 9 de diciembre de 2026), entre enero y septiembre de 2026 la Provincia de Buenos Aires destinó $524 millones en órdenes que identifican expresamente a YouTube (+10% real). El top 5 fue: THX Medios S.A. (Infobae, $103,5M), Futurock Producciones S.R.L. ($87,1M), Clase 79 Producciones S.R.L. (Carnaval, $60M), Nydia Ximena Caligiuri ($55M) y P35SUR S.R.L. (Cenital, $53,3M). Aparte, El Destape recibió $3.372 millones entre web y radio (2.° lugar general).'
      },
      {
        question: '¿Qué diferencia a un canal nativo de streaming de una radio visual?',
        answer: 'Un canal nativo de streaming nace directamente para emisión audiovisual en YouTube o Twitch (como Carajo, Gelatina, Olga, Luzu TV, Bondi Live o La Casa Streaming), mientras que una radio visual o streaming de radio combina licencia FM/AM o estructura radial/multimedio con transmisión audiovisual diaria (como El Destape, Futurock, Vorterix o Urbana Play).'
      },
      {
        question: '¿Por qué no puede verificarse cuánta pauta reciben de YPF o Banco Nación?',
        answer: 'Aunque el Gobierno nacional redujo al mínimo la pauta de la administración central, Chequeado documentó que YPF gastó casi $121 mil millones en publicidad en los primeros nueve meses de 2026 y el Banco Nación destinó $30.411 millones en 2025 (+86% real en dos años). Ambas empresas se niegan a publicar el desglose por medio o canal alegando secreto comercial.'
      },
      {
        question: '¿Están auditados los streamings por MBFC o AllSides como los medios tradicionales?',
        answer: 'No. Ninguna de las señales analizadas cuenta con calificación externa de Media Bias/Fact Check (MBFC) ni de AllSides. Únicamente El Destape posee ficha societaria en el Media Ownership Monitor Argentina (Reporteros Sin Fronteras).'
      }
    ],
    content: {
      leadHtml: `<p class="text-sm sm:text-base leading-relaxed text-ink">
        Entre 2022 y 2026, los <strong>canales nativos de streaming</strong> y las <strong>radios visuales</strong> pasaron a ocupar un rol central en la agenda política, cultural y electoral de Argentina. Esta guía pilar —generada desde un registro unificado— audita <strong>14 señales clave</strong> (12 monografías individuales + 2 cápsulas complementarias: <em>Cenital+</em> y <em>Urbana Play</em>), separando estrictamente los hechos documentados de las versiones periodísticas y de los datos sin registro público verificable.
      </p>`,
      sections: [
        {
          id: 'auge-streaming-y-shock-pauta',
          title: '1. Del Boom de la Radio Visual al Shock de la Pauta (2023–2026)',
          bodyHtml: `<p>La consolidación del ecosistema se apoya en tres dinámicas económicas simultáneas documentadas entre 2024 y diciembre de 2026:</p>
          <div class="my-4 grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs sm:text-sm">
            <div class="p-4 rounded-md border border-rule bg-surface-muted space-y-1.5">
              <div class="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Publicidad privada (PNT)</div>
              <div class="font-editorial text-lg font-bold text-ink">122 marcas activas</div>
              <p class="text-ink-secondary leading-relaxed">El relevamiento inaugural con IA de <strong>Seenka</strong> detectó predominio de Publicidad No Tradicional en vivo, liderada en marcas por <strong>Olga y Luzu TV</strong> y en frecuencia diaria por <strong>Urbana Play</strong> y <strong>Olga</strong> (<em>Perfil</em> / CAA).</p>
            </div>
            <div class="p-4 rounded-md border border-rule bg-surface-muted space-y-1.5">
              <div class="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Opacidad en empresas estatales</div>
              <div class="font-editorial text-lg font-bold text-ink">YPF y Banco Nación</div>
              <p class="text-ink-secondary leading-relaxed">Con la pauta central nacional en mínimos, <strong>YPF</strong> gastó casi <strong>$121.000 M</strong> en ene–sep 2026 (litigio de <em>Chequeado</em> en la Corte Suprema) y <strong>Banco Nación</strong> $30.411 M en 2025 (+86% real). Ninguna publica el desglose por canal.</p>
            </div>
            <div class="p-4 rounded-md border border-rule bg-surface-muted space-y-1.5">
              <div class="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-muted">Pauta subnacional YouTube</div>
              <div class="font-editorial text-lg font-bold text-ink">$524 M (+10% real)</div>
              <p class="text-ink-secondary leading-relaxed">En ene–sep 2026 la Provincia de Buenos Aires redujo 55% real su pauta total ($32.925 M), pero las órdenes etiquetadas para <strong>YouTube</strong> subieron de $366 M a <strong>$524 M</strong> (<em>Chequeado</em>, 5 y 9 de diciembre de 2026).</p>
            </div>
          </div>
          <p>En ese ranking bonaerense específico de YouTube (ene–sep 2026) se ubicaron: <strong>1.° THX Medios S.A.</strong> (<em>Infobae</em>, $103,5 M), <strong>2.° Futurock Producciones S.R.L.</strong> ($87,1 M), <strong>3.° Clase 79 Producciones S.R.L.</strong> (<em>Carnaval</em>, $60 M), <strong>4.° Nydia Ximena Caligiuri</strong> ($55 M) y <strong>5.° P35SUR S.R.L.</strong> (<em>Cenital</em>, $53,3 M).</p>`
        },
        {
          id: 'tabla-maestra-propiedad-streamings',
          title: '2. Tabla Maestra Comparativa de Propiedad, Pauta y Encuadre',
          bodyHtml: `<p>Síntesis unificada de las <strong>12 monografías individuales</strong> y las <strong>2 cápsulas complementarias</strong> (<em>Cenital+</em> y <em>Urbana Play</em>). Estado actualizado al 24 de diciembre de 2026:</p>
          <div class="my-4 overflow-x-auto border border-rule rounded-md">
            <table class="w-full text-left text-xs font-sans">
              <thead class="bg-surface-muted font-mono text-[10px] uppercase tracking-wider text-ink-muted border-b border-rule">
                <tr>
                  <th class="p-3 whitespace-nowrap">Canal</th>
                  <th class="p-3">Razón social / CUIT</th>
                  <th class="p-3">Socios / controlantes</th>
                  <th class="p-3">Pauta pública verificable</th>
                  <th class="p-3">Encuadre descriptivo</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-rule text-ink-secondary bg-surface">
                ${buildMasterTableRowsHtml()}
              </tbody>
            </table>
          </div>`
        },
        {
          id: 'nativos-politicos-y-economicos',
          title: '3. Canales Nativos Políticos y Económicos (5 Monografías)',
          bodyHtml: `<p>El núcleo duro del debate político en YouTube concentra los casos más relevantes de cruces societarios, cambios de grilla y controversias por financiamiento:</p>
          <div class="space-y-4 my-4">
            ${buildPillarGroupCardsHtml('nativos_politicos')}
          </div>`
        },
        {
          id: 'generalistas-masivos-agenda-publica',
          title: '4. Canales Nativos Generalistas y de Entretenimiento Masivo (4 Monografías)',
          bodyHtml: `<p>Con grillas no partidarias, estas cuatro señales concentran gran parte del PNT privado, eventos masivos y movimientos de propiedad recientes como la compra de <strong>Bondi Live</strong> por el <strong>Grupo Octubre</strong>:</p>
          <div class="space-y-4 my-4">
            ${buildPillarGroupCardsHtml('generalistas')}
          </div>`
        },
        {
          id: 'multimedios-y-radios-con-streaming',
          title: '5. Radios Visuales y Multimedios con Brazo de Streaming (3 Monografías + 2 Cápsulas)',
          bodyHtml: `<p>Este bloque reúne señales que combinan radio FM/AM, nativa digital o portal periodístico con transmisión audiovisual diaria, e incluye a los mayores receptores verificados de pauta pública bonaerense y al líder en frecuencia diaria de PNT privado:</p>
          <div class="space-y-4 my-4">
            ${buildPillarGroupCardsHtml('radio_visual_multimedios')}
          </div>`
        },
        {
          id: 'estandar-probatorio-y-vacios',
          title: '6. Estándar Probatorio de 3 Niveles y Vacíos de Transparencia',
          bodyHtml: `<p>A diferencia de los grupos que cotizan en bolsa o están obligados a reportar ante la CNV, la mayoría de las señales de streaming argentinas son sociedades privadas cerradas. Por rigor cívico, cada monografía etiqueta la información en tres categorías estrictas:</p>
          <ul class="space-y-2.5 my-4 text-sm text-ink-secondary">
            <li class="flex items-start gap-2.5">${EVIDENCE_BADGE_DOC}<span>Boletín Oficial (BORA / GCBA / SIBOM), padrones ARCA, resoluciones ENACOM, expedientes de pauta pública o declaraciones públicas <em>on-the-record</em> de sus propios titulares.</span></li>
            <li class="flex items-start gap-2.5">${EVIDENCE_BADGE_PRESS}<span>Investigaciones firmadas en redacciones identificadas, consignando siempre medio, fecha y eventuales desmentidas o respuestas oficiales de los protagonistas.</span></li>
            <li class="flex items-start gap-2.5">${EVIDENCE_BADGE_GAP}<span>Porcentajes accionarios privados cerrados, balances, facturación comercial privada, actas exactas no indexadas en INPI o pauta de empresas públicas que rechazan desglosar beneficiarios (YPF y Banco Nación).</span></li>
          </ul>
          <p>Para contrastar este ecosistema digital con los grupos tradicionales de prensa, TV y radio del país, visitá el <a href="/guias/mapa-de-medios-argentina" class="text-accent hover:underline font-medium">Mapa del Ecosistema de Medios en Argentina</a>.</p>`
        }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-carajo',
    title: '¿Quién es el Dueño de Carajo? Carajo S.A., Cale Group y el Vínculo con Blender',
    subtitle: 'Estructura societaria de Carajo S.A., el control reportado de Augusto Marini junto a Daniel Parisini, la licitación del Canal de la Ciudad y su situación ante la pauta pública.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Carajo S.A. / Marini',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Carajo',
    logoUrl: '/images/streamings/carajo.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Carajo',
    excerpt: 'Quién controla Carajo Stream: Carajo S.A., el ingreso de Cale Group Media S.A. (Augusto Marini), la participación de Daniel Parisini ("Gordo Dan"), la sociedad paralela con Blender y sus fuentes de ingresos.',
    status: 'publicado',
    sources: [
      'Boletín Oficial de la Ciudad de Buenos Aires — Preadjudicación LPU N.° 10002-0321-LPU26 (Canal de la Ciudad, 2026)',
      'Clarín (Alejandro Alfie, 12/05/2026 y 14/08/2026) — Adjudicación del Canal de la Ciudad al dueño de Carajo y Blender',
      'La Nación (19/06/2025) — Carajo y Blender: dos streamings opuestos políticamente con un mismo dueño',
      'Perfil (07/06/2026), elDiarioAR (26/06/2026) y Diario Huarpe (03/07/2026)',
      'Realpolitik (30/05/2025 y 11/06/2025), Infocielo (19/06/2025) y El Economista (23/04/2025)',
      'Observatorio del Derecho a la Ciudad (12/10/2026) y Chequeado (07/04/2026 y 29/06/2026)'
    ],
    sourceLinks: [
      { label: 'Boletín Oficial GCBA — Preadjudicación LPU N.° 10002-0321-LPU26 (Canal de la Ciudad)', url: 'https://documentosboletinoficial.buenosaires.gob.ar/publico/ck_LIC-LPU-PREADJUDICACION-MHFGC-DGCOYP-0321-26-7390.pdf' },
      { label: 'Clarín — Adjudicación del Canal de la Ciudad al dueño de Carajo y Blender (14/08/2026)', url: 'https://www.clarin.com/politica/gobierno-porteno-adjudico-canal-ciudad-duenos-carajo-blender-transfiere-fines-octubre_0_48rkk4ADKG.html' },
      { label: 'La Nación — Carajo y Blender: dos streamings opuestos con un mismo dueño (19/06/2025)', url: 'https://www.lanacion.com.ar/politica/carajo-y-blender-dos-streamings-opuestos-politicamente-pero-con-un-mismo-dueno-nid19062025/' },
      { label: 'Perfil — Entrevista a Augusto Marini (07/06/2026)', url: 'https://www.perfil.com/noticias/politica/augusto-marini-el-estado-argentino-hace-cinco-meses-que-no-me-paga-y-me-debe-mas-de-5000-millones.phtml' },
      { label: 'elDiarioAR — Augusto Marini: entre Blender y el imperio de medios (26/06/2026)', url: 'https://www.eldiarioar.com/politica/augusto-marini-conflicto-blender-carrera-construir-nuevo-imperio-medios-negocios_1_13337493.html' },
      { label: 'Diario Huarpe — Cruce público de Parisini contra Marini (03/07/2026)', url: 'https://www.diariohuarpe.com/nota/el-gordo-dan-acuso-al-dueno-de-blender-de-lavar-dinero-y-apunto-contra-adorni-2026738410' },
      { label: 'Realpolitik — Carajo SA: escribanía y presidencia (11/06/2025)', url: 'https://realpolitik.com.ar/nota/66880/carajo-sa-vidalismo-contratos-en-el-estado-y-una-escandalosa-escribania/' },
      { label: 'El Economista — Tres funcionarios de Economía en Las Tres Anclas (23/04/2025)', url: 'https://eleconomista.com.ar/economia/tres-funcionarios-ministerio-economia-tendran-programa-canal-gordo-dan-quienes-son-n84143' },
      { label: 'Chequeado — Litigio ante la Corte Suprema por pauta de YPF (29/06/2026)', url: 'https://chequeado.com/investigaciones/chequeado-va-a-la-corte-suprema-para-que-ypf-informe-como-y-donde-distribuye-la-pauta-publicitaria/' }
    ],
    metaTitle: '¿Quién es el Dueño de Carajo? Carajo S.A., Augusto Marini y Gordo Dan',
    metaDescription: 'Investigación sobre la propiedad de Carajo Stream: Carajo S.A., Cale Group Media S.A. (Augusto Marini), Daniel Parisini, su vínculo societario con Blender y la pauta pública.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-carajo',
    targetSnippet: 'Carajo opera bajo Carajo S.A., constituida en mayo de 2024. Según investigaciones coincidentes de La Nación, Clarín y Perfil, en 2025 Augusto Marini (Cale Group Media S.A., ex Multist S.A.) adquirió las tenencias de MediaHub y controla el 65%, mientras Daniel Parisini ("Gordo Dan") retiene el 35% y la conducción editorial.',
    faq: [
      { question: '¿Quién es el dueño de Carajo Stream?', answer: 'La sociedad operadora es Carajo S.A. (constituida en mayo de 2024). Prensa nacional coincidente (La Nación, Clarín, Perfil) reporta que desde 2025 Augusto Marini —a través de Cale Group / Cale Group Media S.A.— posee el control mayoritario (~65%) tras adquirir las acciones de MediaHub, mientras Daniel Parisini ("Gordo Dan") conserva el ~35% y la línea editorial.' },
      { question: '¿Qué relación societaria existe entre Carajo y Blender?', answer: 'Ambas empresas se publicaron en el Boletín Oficial el mismo día (10 de mayo de 2024) con escrituras correlativas y domicilio legal compartido en Ortiz de Ocampo 3302, CABA. Tras la compra de las participaciones de MediaHub en 2025, ambas quedaron bajo el mismo holding controlante: Cale Group, de Augusto Marini.' },
      { question: '¿Carajo recibe pauta oficial pública?', answer: 'En los relevamientos públicos consultados y en los informes de Chequeado no constan órdenes de publicidad oficial emitidas directamente a nombre de Carajo S.A. Sí se documentó una orden por $108 millones de la Defensoría del Pueblo PBA dirigida a su firma hermana Blender Media S.A. (2025).' },
      { question: '¿Qué es Cale Group Media S.A. y el Canal de la Ciudad?', answer: 'Es la sociedad holding antes llamada Multist S.A., que cambió de denominación en mayo de 2025. En agosto de 2026 ganó la licitación pública del Gobierno porteño (LPU 10002-0321-LPU26) para gerenciar el Canal de la Ciudad por cinco años con un canon mensual inicial de $50 millones.' }
    ],
    content: {
      leadHtml: `<p><strong>Carajo</strong> (<em>Carajo Stream</em>, lanzado el 11 de julio de 2024) opera bajo la razón social <strong>Carajo S.A.</strong>, constituida en mayo de 2024 con socios fundadores provenientes de la productora <strong>MediaHub</strong> y <strong>Daniel Parisini</strong> («Gordo Dan»). Desde 2025, investigaciones concordantes de <em>La Nación</em>, <em>Clarín</em> y <em>Perfil</em> señalan que <strong>Augusto Marini</strong> (holding <strong>Cale Group / Cale Group Media S.A.</strong>) tomó el control mayoritario (~65%) en simultáneo con <em>Blender</em>.</p>`,
      sections: [
        { id: 'ficha-societaria-carajo', title: '1. Ficha Societaria, Razón Social y Conducción', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/carajo.jpg', name: 'Carajo (Carajo Stream)', entity: 'Carajo S.A. (controlada por Cale Group Media S.A., ex Multist S.A.). CUIT de Carajo S.A. no verificado en fuentes abiertas.', brand: 'Acta/expediente INPI no recuperado en registros públicos consultados.', launched: '11 de julio de 2024 (edicto constitutivo publicado el 10/05/2024).', platforms: 'YouTube y web oficial (carajostream.tv).', owners: 'Acta inicial: Sebastián Tabakman, Diego Abatecola (MediaHub) y Daniel Parisini. Tras 2025 (prensa): Augusto Marini (~65%) / Parisini (~35%). Presidente reportado: Enrique Saraví O\'Keefe.', status: 'Estado dic. 2026: Activo • Sin cierre ni cambio de nombre' })}<p>Según reconstrucciones del Boletín Oficial (<em>El Ciudadano</em>, <em>Realpolitik</em> e <em>Infocielo</em>), el edicto constitutivo de <strong>Carajo S.A.</strong> se publicó el <strong>10 de mayo de 2024</strong> el mismo día y con escrituras correlativas a <strong>Blender Media S.A.</strong>, compartiendo domicilio legal en <strong>Ortiz de Ocampo 3302, CABA</strong>. <em>Realpolitik</em> (11/06/2025) reportó que la presidencia quedó a cargo del abogado <strong>Enrique Saraví O'Keefe</strong>, exfuncionario del Ministerio de Justicia bonaerense durante la gestión de María Eugenia Vidal.</p>` },
        { id: 'evidencia-tres-niveles-carajo', title: '2. Capital, Vínculos y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Control compartido con Blender:</strong> <em>Carajo S.A.</em> y <em>Blender Media S.A.</em> comparten holding controlante (<em>Cale Group</em> de Augusto Marini) y origen societario correlativo.</li><li><strong>Contratos estatales de Cale Group y Canal de la Ciudad:</strong> En entrevista con <em>Perfil</em> (07/06/2026), Marini reconoció relaciones contractuales del grupo con el Estado nacional (estimando una deuda impaga superior a $5.000 millones). En mayo–agosto de 2026, el GCBA preadjudicó y adjudicó a <em>Cale Group Media S.A.</em> el gerenciamiento del <strong>Canal de la Ciudad</strong> (LPU N.° 10002-0321-LPU26, canon inicial de $50 millones/mes).</li><li><strong>Funcionarios en pantalla:</strong> El ciclo semanal <em>Las Tres Anclas</em> reúne a Pablo Pazos junto a funcionarios en ejercicio del equipo económico: <strong>Federico Furiase</strong> (BCRA), <strong>Martín Vauthier</strong> (BICE) y <strong>Felipe Núñez</strong> (BICE / Economía). Por su parte, Nicolás Promanzio colaboró brevemente en el Ministerio de Defensa (dic. 2025 – mar. 2026).</li></ul>`, pressHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Cruce público Parisini–Marini (julio 2026):</strong> Tras la crisis y despidos en <em>Blender</em>, <em>Diario Huarpe</em> (03/07/2026) reportó que Daniel Parisini acusó en vivo desde <em>La Misa</em> a su socio mayoritario de supuesto lavado de dinero. <em>Respuesta oficial:</em> Marini afirmó públicamente (<em>Perfil</em>, <em>elDiarioAR</em>) haber delegado por completo la editorial de <em>Carajo</em> en Parisini y negó trato privilegiado del presidente Javier Milei.</li><li><strong>Acusación por presuntos fondos de la SIDE (dic. 2025):</strong> En los premios Martín Fierro de Streaming, Pedro Rosemblat acusó a <em>Carajo</em> de estar financiado por la SIDE (<em>Perfil</em>, <em>Cadena 3</em>). No se aportó prueba documental ni registro público que respalde esa afirmación.</li><li><strong>Cuestionamientos a la licitación porteña (oct. 2026):</strong> El <em>Observatorio del Derecho a la Ciudad</em> y <em>El Cohete a la Luna</em> cuestionaron el índice de liquidez exigido en el pliego y eventuales compensaciones del canon mediante espacios institucionales.</li></ul>`, gapsHtml: `CUIT exacto de <em>Carajo S.A.</em>, número de acta/clase de marca en el INPI, libro de accionistas actualizado a diciembre de 2026 (especialmente tras el cruce público de julio de 2026), balances auditados y desglose de anunciantes privados.` }) },
        { id: 'monetizacion-y-pauta-carajo', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p><em>Carajo</em> combina monetización programática en YouTube, aportes voluntarios recurrentes o únicos desde <code>carajostream.tv/suscribite</code> y acuerdos comerciales con patrocinadores privados (sin listado público auditado).</p><p>En las fuentes oficiales y relevamientos de <em>Chequeado</em> revisados <strong>no constan órdenes de publicidad estatal emitidas directamente a nombre de Carajo S.A.</strong> El único contrato público específico verificado dentro del mismo holding corresponde a su firma hermana <strong>Blender Media S.A.</strong> ($108 millones de la Defensoría del Pueblo PBA en 2025, reportado por <em>Realpolitik</em>), además de un acto municipal bonaerense vinculado a <em>Multist</em> en el SIBOM. Por la falta de desglose público de YPF y Banco Nación, no es posible verificar ni descartar eventual pauta indirecta.</p>` },
        { id: 'perfil-editorial-carajo', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Descriptivamente, <em>Carajo</em> es un canal nativo digital de debate político, actualidad y economía con línea editorial <strong>explícitamente afín al ideario liberal/libertario y al oficialismo nacional</strong>. Su grilla principal incluye <em>La Misa</em> (Daniel Parisini), <em>Las Tres Anclas</em>, <em>La Trinchera</em> (Alejandro Sarubbi Benítez), <em>La Fuerza</em> (Martín Almeida), <em>Línea Roja</em> y <em>Un Café con Ruckauf</em> (Nicolás Promanzio y Carlos Ruckauf). No consta que Alexia Toumikian integre su grilla estable.</p><p><strong>Aclaración metodológica:</strong> <em>Carajo</em> <strong>no posee auditoría externa de Media Bias/Fact Check (MBFC) ni de AllSides</strong>. Podés contrastar su estructura con su empresa hermana en nuestra guía sobre <a href="/guias/quien-es-el-dueno-de-blender" class="text-accent hover:underline font-medium">Blender</a> o explorar el <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-neura',
    title: '¿Quién es el Dueño de Neura Media? Socios, Salida de Figliuolo y Licencia FM 89.7',
    subtitle: 'Composición societaria de Neura tras la venta del 25% de Sergio "Tronco" Figliuolo a fines de 2025, el titular legal de su dial en ENACOM y sus vínculos públicos.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Fantino y socios',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Neura Media',
    logoUrl: '/images/streamings/neura.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Neura Media',
    excerpt: 'Quiénes son los dueños de Neura Media: Alejandro Fantino, Agustín Rodríguez y Leonardo Torres tras la venta de Sergio "Tronco" Figliuolo, el titular de FM 89.7 y su financiamiento.',
    status: 'publicado',
    sources: [
      'Perfil (15/12/2025) y Clarín (Alejandro Alfie, 13/12/2025) — Venta del 25% de Figliuolo en Neura',
      'Clarín (Alejandro Alfie, 08/05/2026 y 09/06/2026) — Salida de Fantino de Carnaval y vínculo con Toviggino',
      'Boletín Oficial (BORA) — Edicto de 121 One To One de Publicidad S.A. (CUIT 30-71038337-1)',
      'ENACOM — Resolución 3897/2019 (licencia FM 89.7 MHz)',
      'C5N (29/03/2024), Corta (12/03/2026) y Chequeado (07/04/2026, 29/06/2026 y 05/12/2026)'
    ],
    sourceLinks: [
      { label: 'Perfil — Fantino aumentó su participación en Neura (15/12/2025)', url: 'https://www.perfil.com/noticias/politica/alejandro-fantino-aumento-su-participacion-accionaria-en-neura-el-canal-creado-con-la-ayuda-de-pablo-toviggino.phtml' },
      { label: 'Clarín — Fantino aumentó su participación en Neura (13/12/2025)', url: 'https://www.clarin.com/politica/alejandro-fantino-aumento-participacion-neura-canal-ayudo-crear-toviggino_0_I4xRfn6Mda.html' },
      { label: 'Clarín — Alejandro Fantino dejó Carnaval (09/06/2026)', url: 'https://www.clarin.com/politica/alejandro-fantino-dejo-carnaval-canal-toviggino-medio-fuertes-polemicas_0_OP6lDnjues.html' },
      { label: 'BORA — Edicto societario 121 One To One de Publicidad S.A. (CUIT 30-71038337-1)', url: 'https://www.boletinoficial.gob.ar/pdf/linkQR/Snl3V0RKQ0wycjUreFpJZ1U0d1UwZz09' },
      { label: 'ENACOM — Resolución 3897/2019 (licencia FM 89.7 MHz)', url: 'https://www.enacom.gob.ar/multimedia/normativas/2019/res3897.pdf' },
      { label: 'Chequeado — Litigio ante la Corte Suprema por pauta de YPF (29/06/2026)', url: 'https://chequeado.com/investigaciones/chequeado-va-a-la-corte-suprema-para-que-ypf-informe-como-y-donde-distribuye-la-pauta-publicitaria/' },
      { label: 'Chequeado — Banco Nación aumentó 86% real la pauta en 2 años (07/04/2026)', url: 'https://chequeado.com/investigaciones/publicidad-oficial-en-el-gobierno-de-milei-el-banco-nacion-aumento-un-86-la-pauta-en-medios-en-2-anos/' }
    ],
    metaTitle: '¿Quién es el Dueño de Neura Media? Fantino, Socios y FM 89.7',
    metaDescription: 'Quiénes controlan Neura Media: Fantino, Agustín Rodríguez y Leonardo Torres tras la salida accionaria de Tronco Figliuolo. Licencia FM 89.7, financiamiento y línea editorial.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-neura',
    targetSnippet: 'Neura Media fue fundado en agosto de 2022 en partes iguales (25% cada uno) por Alejandro Fantino, Sergio "Tronco" Figliuolo, Agustín Rodríguez y Leonardo Torres. A fines de 2025 Figliuolo vendió su 25% a sus tres socios al asumir como diputado nacional. La licencia radial FM 89.7 pertenece a 121 One To One de Publicidad S.A.',
    faq: [
      { question: '¿Quiénes son los dueños actuales de Neura Media?', answer: 'Según Clarín y Perfil (diciembre de 2025), tras la salida accionaria de Sergio "Tronco" Figliuolo al asumir como diputado nacional por La Libertad Avanza, la propiedad quedó concentrada en los otros tres cofundadores originales: Alejandro Fantino, Agustín Rodríguez y Leonardo Torres.' },
      { question: '¿A nombre de quién figura la frecuencia FM 89.7?', answer: 'En ENACOM (Res. 3897/2019) y en el Boletín Oficial, la licencia de la FM 89.7 MHz en CABA figura a nombre de 121 One To One de Publicidad S.A. (CUIT 30-71038337-1; presidente Alberto Martín Iribarne). El contrato comercial exacto entre esa firma y Neura no es público.' },
      { question: '¿Qué relación tuvo Pablo Toviggino con Neura?', answer: 'En el programa Cónclave (Carnaval), Alejandro Fantino reconoció amistad con el tesorero de la AFA, Pablo Toviggino, y declaró que lo "ayudó" a crear Neura. No consta en registros públicos ninguna tenencia accionaria formal de Toviggino en el canal.' },
      { question: '¿Neura recibe pauta pública estatal?', answer: 'En las búsquedas sobre boletines oficiales e informes de Chequeado no surgieron órdenes de publicidad directa a nombre de Neura Media. El canal sí opera en un contexto general de opacidad respecto de la pauta de empresas públicas como YPF y Banco Nación.' }
    ],
    content: {
      leadHtml: `<p><strong>Neura Media</strong> fue lanzado en <strong>agosto de 2022</strong> por cuatro socios fundadores en partes iguales (<strong>25% cada uno</strong>): <strong>Alejandro Fantino</strong>, <strong>Sergio «Tronco» Figliuolo</strong>, <strong>Agustín Rodríguez</strong> y <strong>Leonardo Torres</strong>. A fines de 2025, Figliuolo vendió su participación por incompatibilidad legal al asumir como diputado nacional, dejando el control en manos de los otros tres socios.</p>`,
      sections: [
        { id: 'ficha-societaria-neura', title: '1. Ficha Societaria, Razón Social y Licencia FM 89.7', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/neura.jpg', name: 'Neura (Neura Media)', entity: 'No se recuperó edicto "Neura Media S.A.". Licencia FM 89.7: 121 One To One de Publicidad S.A. (CUIT 30-71038337-1).', brand: 'Acta/expediente INPI no recuperado en registros públicos consultados.', launched: 'Agosto de 2022.', platforms: 'YouTube (@NeuraMedia), Twitch (neuramedia) y FM 89.7 (CABA).', owners: 'Alejandro Fantino, Agustín Rodríguez y Leonardo Torres (tras la venta del 25% de Figliuolo a fines de 2025).', status: 'Estado dic. 2026: Activo en digital (reporte de interrupción temporal de FM)' })}<p>En el Boletín Oficial y en la Resolución 3897/2019 del ENACOM, la frecuencia porteña <strong>89.7 MHz</strong> está registrada a nombre de <strong>121 One To One de Publicidad S.A.</strong> (presidida por Alberto Martín Iribarne, con Liliana Beatriz Drago como directora suplente). El acuerdo comercial o de arrendamiento exacto entre esa licenciataria y los socios de <em>Neura</em> no está publicado en fuentes abiertas.</p>` },
        { id: 'evidencia-tres-niveles-neura', title: '2. Capital, Vínculos y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Salida accionaria por banca legislativa:</strong> Sergio «Tronco» Figliuolo vendió su 25% a Fantino, Rodríguez y Torres al asumir como diputado nacional por La Libertad Avanza en diciembre de 2025 (<em>Clarín</em>, <em>Perfil</em>).</li><li><strong>Reconocimiento público de Fantino:</strong> En el ciclo <em>Cónclave</em> (<em>Carnaval</em>), Fantino afirmó ser amigo del tesorero de la AFA, <strong>Pablo Toviggino</strong>, y señaló que este lo «ayudó» a crear <em>Neura</em>. No figura tenencia accionaria formal de Toviggino en registros públicos.</li><li><strong>Contingencias operativas y salidas (2024–2026):</strong> Fantino expuso en 2024 una boleta de luz de $4 millones; en julio de 2025 un principio de incendio en Palermo trasladó temporalmente el aire a los estudios de <em>Carajo</em>; Nicolás Promanzio dejó <em>Letra Chica</em> en diciembre de 2025 para pasar brevemente por Defensa; y en <strong>junio de 2026</strong> Fantino se alejó de <em>Carnaval</em>.</li></ul>`, pressTitle: 'Versiones e investigaciones periodísticas', pressHtml: `<p class="text-sm text-ink-secondary">En <em>Clarín</em> (13/12/2025, 08/05/2026 y 09/06/2026), Alejandro Alfie vinculó la «ayuda» inicial reconocida por Fantino con un entramado de medios asociado a Pablo Toviggino (junto a <em>Carnaval</em>, <em>Doble Amarilla</em> y <em>Data Clave</em>), aclarando que no consta propiedad societaria formal de Toviggino en <em>Neura</em>. Versiones en redes sobre otros presuntos dueños ocultos (empresarios de TV o funcionarios) carecen de respaldo registral o periodístico verificado.</p>`, gapsHtml: `Razón social exacta y CUIT de la sociedad operadora de <em>Neura Media</em>, contrato con <em>121 One To One de Publicidad S.A.</em>, nueva distribución porcentual exacta entre Fantino, Rodríguez y Torres tras 2025, alcance preciso de la «ayuda» de Toviggino y registro marcario exacto en INPI.` }) },
        { id: 'monetizacion-y-pauta-neura', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p><em>Neura</em> se sostiene principalmente mediante <strong>publicidad comercial privada</strong>, sponsors orientados al sector empresario y financiero, monetización programática en YouTube y Twitch, y soporte radial. En los informes de <em>Chequeado</em> y boletines revisados <strong>no se hallaron órdenes de pauta oficial directa a nombre de Neura Media</strong>, aunque persiste la imposibilidad de auditar el reparto por canal de YPF y Banco Nación.</p>` },
        { id: 'perfil-editorial-neura', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>En 2026, la grilla de <em>Neura</em> (<em>Fantino a las 2</em>, <em>Multiverso Neura</em>, <em>Cuando Mis Hijos Tengan Mi Edad</em>, <em>El Inversor</em>, <em>Ideas en Acción</em>, <em>Economía Real</em>) combina debate político con fuerte foco en macroeconomía y finanzas pro-mercado, manteniendo cercanía con buena parte de la agenda oficialista junto a episodios de fricción puntual con distintos actores políticos.</p><p><strong>Aclaración metodológica:</strong> <em>Neura Media</em> <strong>no posee auditoría externa de Media Bias/Fact Check (MBFC) ni de AllSides</strong>. Contrastalo con <a href="/guias/quien-es-el-dueno-de-carnaval-stream" class="text-accent hover:underline font-medium">Carnaval Stream</a> o regresá al <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-gelatina',
    title: '¿Quién es el Dueño de Gelatina? Una Offshore S.A., Comunidad y Pauta Pública',
    subtitle: 'Composición accionaria de Pedro Rosemblat (90%) y Sergio Rosemblat (10%), peso real de los ~20.000 socios mensuales y verificación sobre las denuncias de pauta oficial.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Una Offshore S.A.',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Gelatina',
    logoUrl: '/images/streamings/gelatina.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Gelatina',
    excerpt: 'Quién es el dueño de Gelatina: Una Offshore S.A. (CUIT 30-71618087-1), el reparto 90/10 entre Pedro y Sergio Rosemblat, su modelo de socios y qué dicen los registros de pauta.',
    status: 'publicado',
    sources: [
      'Tienda oficial de Gelatina y Padrón ARCA vía Datok — CUIT 30-71618087-1 (Una Offshore S.A.)',
      'Boletín Oficial de la República Argentina (20/03/2024) — Transformación Una Offshore S.S. a S.A.',
      'Normas PBA — Anexo de resolución Expediente 2140-4708-2023 y MarcaVigia (SOMOS GELATINA)',
      'Convergencia (19/03/2026), Perfil (30/06/2024 y 16/03/2025) y La Voz (23/09/2026)',
      'iProfesional (10/03/2025), Nexofin (11/03/2025), La Nación (23/12/2026) y Chequeado (21/02/2026 y 09/12/2026)'
    ],
    sourceLinks: [
      { label: 'Datok / Padrón ARCA — Una Offshore S.A. (CUIT 30-71618087-1)', url: 'https://datok.com.ar/empresa/30716180871' },
      { label: 'Tienda oficial Gelatina — Datos legales y contacto', url: 'https://tienda.gelatina.com.ar/contacto/' },
      { label: 'Normas PBA — Anexo de resolución Expediente 2140-4708-2023', url: 'https://normas.gba.gob.ar/anexos/descargar/dV9KZYxO.pdf' },
      { label: 'MarcaVigia — Registro SOMOS GELATINA (clases 9 y 41)', url: 'https://marcavigia.com/marca/somos-gelatina' },
      { label: 'Convergencia — Cerca de la mitad de los ingresos proviene de socios (19/03/2026)', url: 'https://www.convergencia.com/a-diario-cobertura/cerca-de-la-mitad-de-los-ingresos-de-gelatina-proviene-de-aportes-de-su-comunidad-6077/' },
      { label: 'La Voz — Respuesta de Pedro Rosemblat sobre financiación (23/09/2026)', url: 'https://www.lavoz.com.ar/espectaculos/pedro-rosemblat-respondio-criticas-financiacion-gelatina-entra-cabeza_0_DwAcspX90Y.html' },
      { label: 'iProfesional — Denuncias de pauta oficial a Gelatina (10/03/2025)', url: 'https://www.iprofesional.com/politica/424059-denuncian-que-novio-lali-espoito-pedro-rosemblat-recibio-fortuna-pauta-oficial' },
      { label: 'La Nación — Entrevista de Pedro Rosemblat a Javier Milei (23/12/2026)', url: 'https://www.lanacion.com.ar/politica/la-entrevista-de-pedro-rosemblat-a-javier-milei-un-especialista-en-lenguaje-no-verbal-analizo-desde-nid23122026/' },
      { label: 'Boletín Oficial GCBA — Antecedente administrativo More Televisión S.A. (01/08/2017)', url: 'https://documentosboletinoficial.buenosaires.gob.ar/publico/20170801.pdf' },
      { label: 'Llamamiento — Pagos PBA históricos a More Televisión S.A. (marzo 2019)', url: 'https://llamamiento.net/2019/03/caso-dalessio-los-millonarios-pagos-de-vidal-a-la-productora-de-animales-sueltos/' },
      { label: 'Chequeado — Publicidad oficial PBA ene–sep 2026 (05/12/2026, act. 09/12/2026)', url: 'https://chequeado.com/investigaciones/la-publicidad-oficial-del-gobierno-de-kicillof-indalo-recibio-el-18-del-total-y-el-destape-duplico-su-participacion/' }
    ],
    metaTitle: '¿Quién es el Dueño de Gelatina? Una Offshore S.A. y Pedro Rosemblat',
    metaDescription: 'Gelatina opera en Argentina bajo Una Offshore S.A. (CUIT 30-71618087-1): Pedro Rosemblat (90%) y Sergio Rosemblat (10%). Suscripciones, eventos y registros de pauta pública.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-gelatina',
    targetSnippet: 'Gelatina opera en Argentina bajo Una Offshore S.A. (CUIT 30-71618087-1), transformada desde Una Offshore Sociedad Simple el 18 de marzo de 2024. Pedro Rosemblat Amado posee el 90% (presidente) y Sergio Adrián Rosemblat el 10%. Cerca de la mitad de sus ingresos proviene de unos 20.000 socios mensuales.',
    faq: [
      { question: '¿Quién es el dueño legal de Gelatina?', answer: 'La sociedad operadora es Una Offshore S.A. (CUIT 30-71618087-1), constituida en la Ciudad Autónoma de Buenos Aires. Pedro Rosemblat Amado es presidente con el 90% (144.000 acciones) y Sergio Adrián Rosemblat (su padre, según Diario de Cultura) posee el 10% restante (16.000 acciones).' },
      { question: '¿Gelatina es una empresa radicada en el exterior por llamarse "Una Offshore"?', answer: 'No. Pese a la ironía del nombre societario, se trata de una sociedad anónima inscripta en Argentina con domicilio fiscal en CABA. Operó inicialmente como Una Offshore Sociedad Simple y se transformó en S.A. mediante escritura del 18 de marzo de 2024 (Boletín Oficial del 20/03/2024).' },
      { question: '¿Gelatina recibe pauta oficial bonaerense?', answer: 'Consta la inclusión de Una Offshore Sociedad Simple en un anexo administrativo oficial de la Provincia de Buenos Aires (Exp. 2140-4708-2023, cuyo monto no es legible en la copia indexada) y portales como iProfesional y Nexofin replicaron reportes de El Disenso sobre pauta provincial y nacional previa. En los relevamientos de Chequeado de febrero y diciembre de 2026 no figura entre los principales beneficiarios destacados.' },
      { question: '¿Cómo se financia principalmente Gelatina?', answer: 'Según datos expuestos por su coordinación de programación en Convergencia (marzo de 2026), alrededor de 20.000 socios mensuales aportan cerca de la mitad de los ingresos totales, el área comercial privada aporta ~40% y se completa con venta de entradas a eventos en estadios y teatros.' }
    ],
    content: {
      leadHtml: `<p><strong>Gelatina</strong> (lanzado a fines de 2022) opera en Argentina bajo <strong>Una Offshore S.A.</strong> (CUIT <code>30-71618087-1</code>), una sociedad local constituida en CABA —pese a la denominación— cuyo control accionario corresponde en un <strong>90% a Pedro Rosemblat Amado</strong> y en un <strong>10% a Sergio Adrián Rosemblat</strong>. Combina una comunidad de aproximadamente <strong>20.000 socios mensuales</strong> con acuerdos comerciales privados y eventos masivos en vivo.</p>`,
      sections: [
        { id: 'ficha-societaria-gelatina', title: '1. Ficha Societaria, Razón Social y Marca', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/gelatina.jpg', name: 'Gelatina', entity: 'Una Offshore S.A. (CUIT 30-71618087-1; ex Una Offshore S.S., transformada el 18/03/2024).', brand: 'Marca "SOMOS GELATINA" (clases 9 y 41) asociada a OFFSHORE S.A. en MarcaVigia (acta INPI no desagregada).', launched: 'Finales de 2022.', platforms: 'YouTube, Twitch y Spotify (gelatina.com.ar).', owners: 'Pedro Rosemblat Amado (90%, presidente) y Sergio Adrián Rosemblat (10%, director). Programación: Emilio Lazlo.', status: 'Estado dic. 2026: Activo • Entrevista Milei–Rosemblat el 23/12/2026' })}<p>En la Segunda Sección del Boletín Oficial del <strong>20 de marzo de 2024</strong> consta la transformación de <em>Una Offshore Sociedad Simple</em> en Sociedad Anónima. Su CUIT figura públicamente en la tienda oficial del canal (<code>tienda.gelatina.com.ar/contacto/</code>).</p>` },
        { id: 'evidencia-tres-niveles-gelatina', title: '2. Capital, Vínculos y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Expediente provincial:</strong> <em>Una Offshore Sociedad Simple</em> figura en un anexo oficial del Gobierno bonaerense publicado en <code>normas.gba.gob.ar</code> (Expediente <code>2140-4708-2023</code>).</li><li><strong>Entrevistas políticas de alto impacto:</strong> El 30 de junio de 2024 Pedro Rosemblat entrevistó a <strong>Cristina Fernández de Kirchner</strong> (<em>Perfil</em>) y el <strong>23 de diciembre de 2026</strong> realizó un mano a mano de más de dos horas y media con el presidente <strong>Javier Milei</strong> en Casa Rosada (<em>La Nación</em>).</li><li><strong>Eventos presenciales propios:</strong> Llenó el Estadio Obras Sanitarias (2024) y realizó el Festival de Gelatina en el Estadio Diego Armando Maradona (19/12/2025).</li></ul>`, pressTitle: 'Versiones e investigaciones periodísticas (y réplicas)', pressHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Reportes sobre pauta oficial (marzo 2025):</strong> <em>iProfesional</em>, <em>Nexofin</em> y <em>Primera Edición</em> (citando a <em>El Disenso</em>) señalaron pauta y contratos de PBA, Banco Provincia, Provincia Seguros, Lotería PBA, la gestión nacional anterior (DDHH, YPF, Aerolíneas Argentinas), Ushuaia y menciones a La Rioja.</li><li><strong>Respuesta de Pedro Rosemblat:</strong> En septiembre de 2026 (<em>La Voz</em>), Rosemblat rechazó que el canal dependa de fondos estatales y defendió su sustentabilidad privada vía socios, marcas, vistas y entradas. En los rankings destacados de <em>Chequeado</em> (feb. y dic. 2026), <em>Una Offshore S.A.</em> no figura entre los principales receptores (lo que no descarta pauta menor o de entes descentralizados).</li></ul>`, gapsHtml: `Montos exactos y desglosados por organismo y año (incluido el importe dentro del PDF del Exp. <code>2140-4708-2023</code>), número de acta exacta del INPI y balances contables auditados.` }) },
        { id: 'monetizacion-y-pauta-gelatina', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p>Según Emilio Lazlo (en <em>Convergencia</em>, 19/03/2026), el esquema de ingresos de <em>Gelatina</em> se apoya en tres patas principales: <strong>~20.000 socios mensuales</strong> (aproximadamente <strong>50%</strong> de los ingresos; más de 40.000 aportantes históricos según <em>Perfil</em> 2025), <strong>área comercial/PNT privado</strong> (~<strong>40%</strong>) y <strong>venta de entradas</strong> a espectáculos propios. El peso porcentual actual de eventual pauta estatal sobre la facturación 2025–2026 no consta en fuentes auditadas.</p>` },
        { id: 'perfil-editorial-gelatina', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Con ciclos como <em>Industria Nacional</em> (Rosemblat, Marcos Aramburu, Lía Copello y Matías Mowszet), <em>Demasiada Presión</em> (Flor Halfon, Gabriela Vulcano y Diego Geddes), <em>El Puente</em> y <em>TUGO</em> (Nicolás Guthmann), <em>Gelatina</em> exhibe una afinidad editorial explícita con el campo <strong>peronista/kirchnerista</strong> y una mirada mayormente crítica del Gobierno libertario, aunque con hitos de entrevista transversal.</p><p><strong>Aclaración metodológica:</strong> <em>Gelatina</em> <strong>no posee auditoría externa de Media Bias/Fact Check (MBFC) ni de AllSides</strong>. Explorá más en el <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-carnaval-stream',
    title: '¿Quién es el Dueño de Carnaval Stream? Clase 79 S.R.L., Pauta PBA y Pausa 2026',
    subtitle: 'El traspaso de Buktus Sure S.R.L. a Clase 79 Producciones S.R.L. a 22 días del debut, los $60 millones en YouTube PBA, el escrutinio judicial y el fin de grilla en noviembre de 2026.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Clase 79 S.R.L.',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Carnaval Stream',
    logoUrl: '/images/streamings/carnaval.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Carnaval Stream',
    excerpt: 'Quién es el dueño de Carnaval Stream: de Buktus Sure S.R.L. a Clase 79 Producciones S.R.L. (Pablo Jiménez y Guido Valeri), pauta bonaerense verificada, desmentidas de Toviggino y pausa de noviembre de 2026.',
    status: 'publicado',
    sources: [
      'Padrón ARCA vía Datok — CUIT 30-71818974-4 (Clase 79 Producciones S.R.L.)',
      'Clarín (Alejandro Alfie, 18/06/2025, 20/12/2025, 09/06/2026 y 13/11/2026)',
      'Chequeado (21/02/2026 y 05/12/2026, act. 09/12/2026) — Pauta oficial PBA y ranking YouTube',
      'Ámbito Financiero (02/09/2025), La Voz, MDZ Online (28/10/2026) y Ciudad Magazine (20/11/2025)'
    ],
    sourceLinks: [
      { label: 'Datok / Padrón ARCA — Clase 79 Producciones S.R.L. (CUIT 30-71818974-4)', url: 'https://datok.com.ar/empresa/30718189744' },
      { label: 'Clarín — Inversión millonaria y debut de Carnaval Stream (18/06/2025)', url: 'https://www.clarin.com/politica/inversion-millonaria-famosos-nuevo-canal-streaming-sombra-tesorero-afa_0_jMmdzeSO8Y.html' },
      { label: 'Clarín — Buktus Sure S.R.L. y Clase 79 Producciones S.R.L. (20/12/2025)', url: 'https://www.clarin.com/politica/eslabon-perdido-canal-streaming-carnaval-tesorero-afa-pablo-toviggino_0_pMWmj52ebl.html' },
      { label: 'Clarín — Dudas sobre el futuro de Carnaval tras salida de Rial (13/11/2026)', url: 'https://www.clarin.com/politica/rial-carnaval-crecen-dudas-futuro-canal-streaming-atribuido-toviggino_0_eAh2Mua64e.html' },
      { label: 'Chequeado — Publicidad oficial PBA 2025 (21/02/2026)', url: 'https://chequeado.com/investigaciones/la-publicidad-oficial-del-gobierno-de-axel-kicillof-quienes-fueron-los-medios-mas-beneficiados/' },
      { label: 'Chequeado — Ranking YouTube PBA ene–sep 2026 (05/12/2026, act. 09/12/2026)', url: 'https://chequeado.com/investigaciones/la-publicidad-oficial-del-gobierno-de-kicillof-indalo-recibio-el-18-del-total-y-el-destape-duplico-su-participacion/' },
      { label: 'Ámbito Financiero — Causa judicial delegada al fiscal Stornelli (02/09/2025)', url: 'https://www.ambito.com/judiciales/denuncia-espionaje-karina-milei-el-juez-delego-la-causa-al-fiscal-carlos-stornelli-n6186003' },
      { label: 'MDZ Online — Jorge Rial anunció su salida de Carnaval Stream (28/10/2026)', url: 'https://www.mdzol.com/mdz-show/2026/10/28/jorge-rial-anuncio-su-salida-de-carnaval-stream-y-sorprendio-a-sus-seguidores-1991263.html' }
    ],
    metaTitle: '¿Quién es el Dueño de Carnaval Stream? Clase 79 S.R.L. y Pauta PBA',
    metaDescription: 'Investigación societaria sobre Carnaval Stream: el cambio de Buktus Sure S.R.L. a Clase 79 Producciones S.R.L., sus $60M en YouTube PBA, causas judiciales y pausa de grilla en 2026.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-carnaval-stream',
    targetSnippet: 'Carnaval Stream debutó el 2 de junio de 2025 bajo Buktus Sure S.R.L. y unos 22 días después cambió a Clase 79 Producciones S.R.L. (CUIT 30-71818974-4), vinculada a Pablo Jiménez y Guido Valeri. Fue el 3.° receptor de pauta bonaerense en YouTube en ene–sep 2026 ($60M) y pausó su grilla anual el 27 de noviembre de 2026.',
    faq: [
      { question: '¿Carnaval Stream cerró definitivamente?', answer: 'No consta un cierre legal definitivo ni cambio de nombre comercial. Sin embargo, tras las salidas de Marcelo Tinelli (pausa nov. 2025), Alejandro Fantino (jun. 2026) y Jorge Rial (oct. 2026), el canal cerró su grilla anual el 27 de noviembre de 2026 para entrar en pausa veraniega, evaluando un eventual regreso en 2027.' },
      { question: '¿Cuál es la razón social de Carnaval Stream?', answer: 'Al lanzarse el 2 de junio de 2025 operó bajo Buktus Sure S.R.L. (gerencia inicial de Héctor Federico Gauna). Aproximadamente 22 días después cambió a Clase 79 Producciones S.R.L. (CUIT 30-71818974-4), con Pablo Jiménez y Guido Valeri como titulares formales.' },
      { question: '¿Cuánta pauta oficial recibió Carnaval Stream de la Provincia de Buenos Aires?', answer: 'Según Chequeado, Clase 79 Producciones S.R.L. recibió $21,7 millones en 2025 y alcanzó el 3.° lugar en las órdenes bonaerenses de enero–septiembre de 2026 identificadas expresamente para YouTube, con $60 millones.' },
      { question: '¿Qué dijo Pablo Toviggino sobre su vínculo con Carnaval?', answer: 'Investigaciones de Clarín atribuyeron presuntos vínculos financieros con el tesorero de la AFA, Pablo Toviggino. Toviggino negó sistemáticamente ser dueño o financista del canal e impulsó cartas documento y mediaciones.' }
    ],
    content: {
      leadHtml: `<p><strong>Carnaval Stream</strong> debutó el <strong>2 de junio de 2025</strong> reuniendo a Jorge Rial, Viviana Canosa, Alejandro Fantino y Fabián Doman en <em>Cónclave</em>. Lanzado bajo <strong>Buktus Sure S.R.L.</strong>, a los ~22 días pasó a <strong>Clase 79 Producciones S.R.L.</strong> (CUIT <code>30-71818974-4</code>), con <strong>Pablo Jiménez</strong> y <strong>Guido Valeri</strong> al frente. Tras perder a varias figuras, pausó su grilla anual el <strong>27 de noviembre de 2026</strong>.</p>`,
      sections: [
        { id: 'ficha-societaria-carnaval', title: '1. Ficha Societaria, Cambio de Denominación y Salidas', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/carnaval.jpg', name: 'Carnaval Stream', entity: 'Clase 79 Producciones S.R.L. (CUIT 30-71818974-4; previamente Buktus Sure S.R.L. en junio de 2025).', brand: 'Sin registro marcario hallado en consultas abiertas del INPI / MarcaVigia.', launched: '2 de junio de 2025 (Temporada II en marzo de 2026).', platforms: 'YouTube (transmisiones en vivo y on demand).', owners: 'Titulares formales tras cesión: Pablo Jiménez (Doble Amarilla, Data Clave, DSports Radio) y Guido Valeri. Gerente inicial: Héctor Federico Gauna.', status: 'Estado dic. 2026: En pausa / fin de grilla anual (27/11/2026)' })}<p>Entre fines de 2025 y octubre de 2026 el canal perdió sus tres principales figuras de convocatoria masiva: <strong>Marcelo Tinelli</strong> (ciclo pausado en nov. 2025), <strong>Alejandro Fantino</strong> (dejó <em>Cónclave</em> en junio de 2026) y <strong>Jorge Rial</strong> (anunció su salida el 28 de octubre de 2026 para lanzar <em>Ensalada Rusa</em>).</p>` },
        { id: 'evidencia-tres-niveles-carnaval', title: '2. Capital, Causas Judiciales y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>CUIT y pauta PBA:</strong> <em>Clase 79 Producciones S.R.L.</em> (<code>30-71818974-4</code>) consta en padrones fiscales ARCA y en los informes de <em>Chequeado</em> sobre pauta bonaerense.</li><li><strong>Pedido de legajos a IGJ (sep. 2025):</strong> En la causa por presunta filtración de audios políticos (juez Julián Ercolini), el fiscal <strong>Carlos Stornelli</strong> solicitó legajos societarios a la IGJ de firmas vinculadas a <em>Carnaval</em> y <em>Data Clave</em> (<em>Ámbito</em>, 02/09/2025).</li><li><strong>Operativo en cocheras (fines de 2025):</strong> En una causa del juez Daniel Rafecas se allanaron cocheras vinculadas al edificio del canal con resultado negativo. Fuentes judiciales aclararon que el canal <strong>no fue allanado</strong>.</li></ul>`, pressTitle: 'Versiones e investigaciones periodísticas (y desmentidas)', pressHtml: `<p class="text-sm text-ink-secondary">En <em>Clarín</em> (18/06/2025 y 20/12/2025), Alejandro Alfie estimó un presupuesto inicial cercano a $40 millones/mes solo para <em>Cónclave</em> con escasa pauta comercial visible, vinculó la trayectoria posterior de Héctor Federico Gauna con <em>Real Central S.R.L.</em> y <em>Lindor S.A.</em>, y señaló presuntos nexos financieros con <strong>Pablo Toviggino</strong> (tesorero de la AFA). <em>Desmentidas oficiales:</em> Toviggino negó reiteradamente propiedad o financiamiento y envió cartas documento; conductores como Fabián Doman denunciaron presiones contra la libertad de expresión.</p>`, gapsHtml: `Acta de marca en INPI, identidad de la segunda socia inicial de <em>Buktus Sure S.R.L.</em>, porcentajes exactos entre Jiménez y Valeri, origen de la inversión inicial, balances privados y confirmación oficial sobre un eventual regreso en 2027.` }) },
        { id: 'monetizacion-y-pauta-carnaval', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p>A diferencia de otros streamings que priorizaron membresías masivas, <em>Carnaval Stream</em> debutó con poca pauta comercial visible. En el plano estatal, <strong>Chequeado</strong> verificó que <strong>Clase 79 Producciones S.R.L.</strong> recibió <strong>$21,7 millones en 2025</strong> y ocupó el <strong>3.° puesto en YouTube PBA (ene–sep 2026) con $60 millones</strong>. La ministra bonaerense Jesica Rey defendió las contrataciones directas invocando criterios de pluralidad e idoneidad. No constan pautas nacionales ni municipales en los documentos relevados.</p>` },
        { id: 'perfil-editorial-carnaval', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p><em>Carnaval Stream</em> trasladó figuras de la televisión abierta al vivo digital con un enfoque confrontativo, de primicias políticas y fuerte crítica al oficialismo nacional. <strong>Aclaración metodológica:</strong> <strong>no posee auditoría externa de Media Bias/Fact Check (MBFC) ni de AllSides</strong>. Consultá el panorama completo en el <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-blender',
    title: '¿Quién es el Dueño de Blender? Blender Media S.A., Cale Group y el Giro de 2026',
    subtitle: 'La compra de MediaHub por Augusto Marini, la orden de $108 millones de la Defensoría bonaerense, el conflicto laboral de junio de 2026 y la salida de Tomás Rebord.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Blender Media S.A.',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Blender',
    logoUrl: '/images/streamings/blender.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Blender',
    excerpt: 'Quién es el dueño de Blender: Blender Media S.A. (CUIT 30-71854737-3), el control de Augusto Marini (Cale Group), la pauta de la Defensoría PBA por $108M y el giro de su grilla en 2026.',
    status: 'publicado',
    sources: [
      'FM La Boca (2026) — Edictos de Blender Media S.A. (aumento y reducción de capital por pérdidas)',
      'Realpolitik (30/05/2025) — Orden de Publicidad N.° 71/2025 de Defensoría del Pueblo PBA ($108M)',
      'La Nación (19/06/2025 y 14/08/2026) y elDiarioAR (26/06/2026)',
      'Exitoína / Perfil (junio 2026), La Política Online (26/06/2026) y SATSAID (junio 2026)',
      'MNews / Capital24 (oct–nov 2026) y Minuto Neuquén (03/12/2026)'
    ],
    sourceLinks: [
      { label: 'Realpolitik — Orden N.° 71/2025 Defensoría del Pueblo PBA a Blender ($108M, 30/05/2025)', url: 'https://realpolitik.com.ar/nota/66690/el-dueno-de-blender-y-carajo-cerro-una-pauta-de-108-millones-con-la-defensoria-del-pueblo-de-kicillof/' },
      { label: 'FM La Boca — Edictos societarios de Blender Media S.A. (2026)', url: 'https://fmlaboca.com.ar/blender-startup-streaming-sociedad-reestructuracion-millonaria/' },
      { label: 'La Nación — Carajo y Blender: un mismo dueño (19/06/2025)', url: 'https://www.lanacion.com.ar/politica/carajo-y-blender-dos-streamings-opuestos-politicamente-pero-con-un-mismo-dueno-nid19062025/' },
      { label: 'La Nación — Concesión del Canal de la Ciudad a Cale Group (14/08/2026)', url: 'https://www.lanacion.com.ar/politica/uno-de-los-duenos-de-carajo-y-blender-se-quedo-con-la-concesion-del-canal-de-la-ciudad-nid14082026/' },
      { label: 'elDiarioAR — Conflicto en Blender y expansión de Augusto Marini (26/06/2026)', url: 'https://www.eldiarioar.com/politica/augusto-marini-conflicto-blender-carrera-construir-nuevo-imperio-medios-negocios_1_13337493.html' },
      { label: 'SATSAID — Repudio gremial por despidos en Blender (junio 2026)', url: 'https://satsaid.com.ar/noticias/satsaid-repudia-los-despidos-en-blender-y-reclama-la-urgente-regularizacion-de-la-empresa/' },
      { label: 'Exitoína / Perfil — Comunicado de la empresa y respuesta de trabajadores', url: 'https://exitoina.perfil.com/noticias/escandalo/blender-comunicado-tras-escandalo-despidos-trabajadores-respondieron.phtml' },
      { label: 'Minuto Neuquén — Programación de verano de Blender (03/12/2026)', url: 'https://www.minutoneuquen.com/entretenimiento/2026/12/3/blender-presento-su-programacion-de-verano-414870.html' }
    ],
    metaTitle: '¿Quién es el Dueño de Blender? Blender Media S.A. y Augusto Marini',
    metaDescription: 'Blender opera bajo Blender Media S.A. (CUIT 30-71854737-3), controlada por Augusto Marini (Cale Group). Conflicto laboral, salida de Rebord y pauta de la Defensoría PBA.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-blender',
    targetSnippet: 'Blender opera bajo Blender Media S.A. (CUIT 30-71854737-3). Fundado en mayo de 2023 con impulso de Iván Liska, Diego Abatecola y socios de MediaHub, en 2025 pasó al control mayoritario de Augusto Marini (Cale Group), quien también controla Carajo. En junio–julio de 2026 atravesó despidos y la salida de Tomás Rebord.',
    faq: [
      { question: '¿Quién es el dueño actual de Blender?', answer: 'La razón social es Blender Media S.A. (CUIT 30-71854737-3). En 2025 el empresario Augusto Marini (CEO de Cale Group) adquirió el paquete accionario de MediaHub (Diego Abatecola, Sebastián Tabakman, Sebastián Fernández Spedale y Patricio Lessa) y asumió el control mayoritario en simultáneo con Carajo.' },
      { question: '¿Qué pauta oficial documentada recibió Blender?', answer: 'Consta la Orden de Publicidad N.° 71/2025 (Exp. 3333-508/2025, del 31/03/2025) de la Defensoría del Pueblo de la Provincia de Buenos Aires a favor de Blender Media S.A. por $108.000.000 para zócalos rotativos entre abril y diciembre de 2025. No figura en el top 5 YouTube PBA de Chequeado (2026).' },
      { question: '¿Qué pasó en Blender con Tomás Rebord y los despidos de 2026?', answer: 'El 25 de junio de 2026 la empresa dispuso despidos tras un reclamo salarial colectivo y la conductora Fiorella Sargenti interrumpió en vivo Último Aviso. El 7 de julio de 2026 Tomás Rebord anunció su salida definitiva (luego estrenó Dominbord en América TV). Guille Aquino y Marcos Aramburu ya habían partido hacia Vorterix y Olga.' },
      { question: '¿Blender cerró o cambió de rumbo?', answer: 'No cerró ni cambió de nombre comercial. Hacia diciembre de 2026 sigue activo en YouTube (~721.000–727.000 suscriptores), pero reorientó su grilla desde la sátira política hacia entretenimiento, policiales y actualidad general (Mauro Szeta, José María Listorti, Mariana Contartessi, Pamela David y Marta Fort).' }
    ],
    content: {
      leadHtml: `<p><strong>Blender</strong> (<code>@estoesblender</code>, lanzado en mayo de 2023) opera bajo <strong>Blender Media S.A.</strong> (CUIT <code>30-71854737-3</code>; antecedente inicial <em>Multist S.A.</em>). En 2025, <strong>Augusto Marini</strong> (CEO de <strong>Cale Group</strong>) compró las participaciones de <em>MediaHub</em> y concentró el control de <em>Blender</em> junto con <em>Carajo</em>. En 2026 el canal atravesó una profunda reestructuración editorial y laboral.</p>`,
      sections: [
        { id: 'ficha-societaria-blender', title: '1. Ficha Societaria, Edictos y Control', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/blender.jpg', name: 'Blender', entity: 'Blender Media S.A. (CUIT 30-71854737-3; antecedente inicial Multist S.A.).', brand: 'Trámites marcarios en clases 38/41 reportados; actas exactas INPI no recuperadas.', launched: 'Mayo de 2023 en YouTube.', platforms: 'YouTube (~721k–727k suscriptores a dic. 2026) y redes.', owners: 'Control mayoritario (2025–2026): Augusto Marini / Cale Group. Fundadores iniciales: Iván Liska, Diego Abatecola y socios de MediaHub.', status: 'Estado dic. 2026: Activo • Giro de grilla hacia entretenimiento' })}<p>Según edictos del Boletín Oficial citados por <em>FM La Boca</em> (mayo de 2026, sobre una asamblea del 18 de junio de 2025), <strong>Blender Media S.A.</strong> aumentó su capital de $30 millones a <strong>$380 millones</strong> y aplicó en simultáneo una <strong>reducción por absorción de pérdidas hasta $33.205.507</strong>.</p>` },
        { id: 'evidencia-tres-niveles-blender', title: '2. Capital, Conflicto Laboral y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Control simultáneo con Carajo y Canal de la Ciudad:</strong> <em>Cale Group</em> de Marini controla ambas señales digitales y en 2026 fue preadjudicada/adjudicada para gerenciar el Canal de la Ciudad (GCBA).</li><li><strong>Orden de Publicidad N.° 71/2025 (Defensoría PBA):</strong> Emitida el 31/03/2025 (Exp. <code>3333-508/2025</code>) por <strong>$108.000.000</strong> a favor de <em>Blender Media S.A.</em> para zócalos mudos rotativos (abril–diciembre 2025).</li><li><strong>Crisis de junio–julio 2026:</strong> Despidos (10 a 20 empleados según reportes) el 25/06/2026, corte en vivo de <em>Último Aviso</em> (Fiorella Sargenti), comunicado de repudio del gremio <strong>SATSAID</strong> y salida definitiva de <strong>Tomás Rebord</strong> el 07/07/2026 (luego desembarcó en América TV con <em>Dominbord</em>). Previamente habían partido Guille Aquino (Vorterix) y Marcos Aramburu (Olga).</li></ul>`, pressHtml: `<p class="text-sm text-ink-secondary">Medios como <em>elDiarioAR</em> y <em>La Nación</em> describieron la coexistencia de <em>Blender</em> y <em>Carajo</em> bajo un mismo grupo como «el negocio de la grieta». <em>Descargo de la empresa:</em> Marini negó trato de privilegio del presidente Milei y sostuvo que delegó la editorial de <em>Carajo</em>. Ante el conflicto laboral de junio, la dirección de <em>Blender</em> afirmó cumplir sus obligaciones legales y atribuyó la crisis a «un grupo reducido» que utilizó la pantalla como presión (<em>Exitoína / Perfil</em>).</p>`, gapsHtml: `Porcentajes accionarios exactos actuales dentro de <em>Blender Media S.A.</em>, monto pagado a <em>MediaHub</em> en 2025, actas exactas INPI, balances auditados completos, resolución definitiva del conflicto laboral y pauta estatal adicional fuera de la Defensoría del Pueblo PBA.` }) },
        { id: 'monetizacion-y-pauta-blender', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p>El principal pilar comercial reportado son los <strong>auspiciantes privados (PNT)</strong> medidos por <em>Seenka</em>. Según estimaciones citadas por <em>FM La Boca</em>, YouTube aporta entre 15% y 20% del presupuesto. En pauta estatal, la única contratación verificada con expediente en esta investigación es la Orden N.° 71/2025 de la Defensoría del Pueblo PBA ($108 millones).</p>` },
        { id: 'perfil-editorial-blender', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Entre mayo de 2023 y mediados de 2026, <em>Blender</em> construyó una identidad asociada al progresismo/peronismo mediante humor político (<em>Hay Algo Ahí</em>, <em>Escucho Ofertas</em>, <em>Dinero y Amor</em>). A diciembre de 2026 la señal giró hacia entretenimiento, policiales y actualidad general. <strong>Aclaración metodológica:</strong> <strong>no posee auditoría externa de MBFC ni de AllSides</strong>. Comparalo con <a href="/guias/quien-es-el-dueno-de-carajo" class="text-accent hover:underline font-medium">Carajo</a> o en el <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-olga',
    title: '¿Quién es el Dueño de Olga? BSL S.A., Familias Cella-Guemdjian y Pauta Municipal',
    subtitle: 'Estructura societaria de BSL S.A., reparto reportado 40/40/20 con Migue Granados, reclamos de SATSAID, versiones de inversión en 2026 y contratos en Mar del Plata.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'BSL S.A.',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Olga',
    logoUrl: '/images/streamings/olga.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Olga',
    excerpt: 'Quién es el dueño de Olga en Vivo: BSL S.A. (CUIT 30-71800271-7), los hermanos Cella, Guemdjian y Migue Granados, valuación estimada en Forbes y pauta municipal en Mar del Plata.',
    status: 'publicado',
    sources: [
      'Clarín (Alejandro Alfie, 27/11/2026) — Interés exploratorio de Sebastián Ceria y respuesta de Olga',
      'Forbes Argentina (Agustín Jamele, 13/11/2025) — Modelo de negocios y valuación de Olga',
      'Tiempo de San Juan (30/11/2026) — Cambio de directorio publicado en BORA (17/09/2026)',
      'iProfesional (02/12/2026) — Reclamo gremial de SATSAID',
      'La Tecla Mar del Plata (05/05/2026), Noticias y Protagonistas, Perfil (Seenka) y Chequeado (05/12/2026)'
    ],
    sourceLinks: [
      { label: 'Clarín — Sebastián Ceria y la situación de Olga (27/11/2026)', url: 'https://www.clarin.com/politica/socio-canal-streaming-cenital-candidato-quedarse-olga_0_P42jR6wvql.html' },
      { label: 'Forbes Argentina — Bernarda Cella y valuación de Olga (13/11/2025)', url: 'https://www.forbesargentina.com/daily-cover/bernarda-cella-arquitecta-streaming-es-dificil-ponerle-precio-olga-n81583' },
      { label: 'Tiempo de San Juan — Cambio de directorio BORA 17/09/2026 (30/11/2026)', url: 'https://www.tiempodesanjuan.com/el-pais/se-vende-el-canal-de-streaming-olga-el-supuesto-interesado-hizo-fortuna-y-ya-compro-un-club-espanol_1796048924' },
      { label: 'iProfesional — Reclamo gremial de SATSAID en Olga (02/12/2026)', url: 'https://www.iprofesional.com/economia/470790-advierten-sobre-la-venta-del-streaming-olga-negocios-sin-reconocer-derechos-laborales' },
      { label: 'La Tecla Mar del Plata — Adjudicación EMTURyC $60M a Olga (05/05/2026)', url: 'https://www.lateclamardelplata.com.ar/63375-ajuste-para-algunos-pauta-para-olga-la-inaudita-apuesta-de-diego-juarez-en-plena-crisis-turistica' },
      { label: 'Noticias y Protagonistas — Cuestionamiento por $120M (Res. 822/2024 EMTURyC)', url: 'https://noticiasyprotagonistas.com/actualidad/diego-garcia-gastar-120-millones-de-pesos-en-el-programa-olga-nos-parece-innecesario/' },
      { label: 'Boletín Oficial GCBA — Antecedente administrativo More Televisión S.A. (01/08/2017)', url: 'https://documentosboletinoficial.buenosaires.gob.ar/publico/20170801.pdf' },
      { label: 'Llamamiento — Pagos PBA históricos a More Televisión S.A. (marzo 2019)', url: 'https://llamamiento.net/2019/03/caso-dalessio-los-millonarios-pagos-de-vidal-a-la-productora-de-animales-sueltos/' },
      { label: 'Chequeado — Publicidad oficial PBA ene–sep 2026 (05/12/2026, act. 09/12/2026)', url: 'https://chequeado.com/investigaciones/la-publicidad-oficial-del-gobierno-de-kicillof-indalo-recibio-el-18-del-total-y-el-destape-duplico-su-participacion/' }
    ],
    metaTitle: '¿Quién es el Dueño de Olga? BSL S.A., Cella, Guemdjian y Migue Granados',
    metaDescription: 'Olga en Vivo opera bajo BSL S.A. (CUIT 30-71800271-7). Reparto accionario reportado (40/40/20), reclamos de SATSAID y contratos de pauta municipal en Mar del Plata.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-olga',
    targetSnippet: 'Olga en Vivo es propiedad de BSL S.A. (CUIT 30-71800271-7, Humboldt 1509, CABA), titular de la marca en el INPI. Prensa nacional reporta el reparto accionario 40% hermanos Luis y Bernarda Cella, 40% hermanos Sebastián y Bruno Guemdjian y 20% Migue Granados.',
    faq: [
      { question: '¿Quiénes son los dueños de Olga en Vivo?', answer: 'La sociedad operadora es BSL S.A. (CUIT 30-71800271-7). Según coberturas concordantes de Clarín e iProfesional, el paquete accionario se distribuye en 40% para Luis y Bernarda Cella, 40% para Sebastián y Bruno Guemdjian y 20% para Migue Granados.' },
      { question: '¿Se vendió Olga al socio de Cenital, Sebastián Ceria?', answer: 'No. En noviembre de 2026 Clarín reportó que el empresario Sebastián Ceria solicitó información financiera para evaluar una eventual inversión, pero desde Olga negaron estar en venta y descartaron una operación inminente.' },
      { question: '¿Olga recibe pauta pública?', answer: 'No figura entre los cinco principales receptores de pauta bonaerense en YouTube (ene–sep 2026, Chequeado). Sí registra contrataciones directas municipales en General Pueyrredon / Mar del Plata (EMTURyC): $120 millones cuestionados en la Res. 822/2024 y $60 millones reportados en mayo de 2026.' },
      { question: '¿Olga es un canal de streaming político?', answer: 'Su grilla central es de entretenimiento masivo, humor y música sin alineamiento partidario explícito. Sin embargo, incide en la agenda pública a través de su franja informativa matutina (Paraíso fiscal) y de transmisiones especiales en elecciones.' }
    ],
    content: {
      leadHtml: `<p><strong>Olga</strong> (<em>Olga en Vivo</em>, lanzado el 12 de junio de 2023) opera bajo la razón social <strong>BSL S.A.</strong> (CUIT <code>30-71800271-7</code>, Humboldt 1509, CABA), titular de la marca ante el INPI. Según reportes concordantes de <em>Clarín</em> e <em>iProfesional</em>, el capital se reparte entre los <strong>hermanos Cella (40%)</strong>, los <strong>hermanos Guemdjian (40%)</strong> y <strong>Migue Granados (20%)</strong>.</p>`,
      sections: [
        { id: 'ficha-societaria-olga', title: '1. Ficha Societaria, Directorio BORA y Marca', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/olga.jpg', name: 'Olga (Olga en Vivo)', entity: 'BSL S.A. (CUIT 30-71800271-7; domicilio fiscal Humboldt 1509, CABA).', brand: 'Titular de "Olga en Vivo" en INPI (clases 38 y 41, citado en Res. 822/2024 EMTURyC).', launched: '12 de junio de 2023.', platforms: 'YouTube, Twitch, eventos masivos y tienda olga.store.', owners: 'BORA 17/09/2026: Bruno Guemdjian (pres., en lugar de Sebastián), Luis Cella (vice), Bernarda Cella y Migue Granados (dirs.). Reparto prensa: 40/40/20.', status: 'Estado dic. 2026: Activo • Valuación ref. US$ 20M (Forbes 2025)' })}<p>La publicación del Boletín Oficial del <strong>17 de septiembre de 2026</strong> (citada por <em>Tiempo de San Juan</em>) acreditó un cambio en la presidencia del directorio (renuncia de Sebastián Guemdjian y asunción de su hermano Bruno), sin informar una transferencia de acciones.</p>` },
        { id: 'evidencia-tres-niveles-olga', title: '2. Capital, Reclamos y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Pauta municipal en Mar del Plata (EMTURyC):</strong> La Resolución N.° 822/2024 adjudicó en forma directa publicidad oficial a <em>BSL S.A.</em> invocando exclusividad marcaria (gasto cuestionado de <strong>$120 millones</strong> por concejales opositores, <em>Noticias y Protagonistas</em>). En mayo de 2026 <em>La Tecla Mar del Plata</em> reportó otra adjudicación por <strong>$60 millones</strong>.</li><li><strong>Ecosistema de eventos y valuación:</strong> <em>Forbes Argentina</em> (13/11/2025) perfiló la expansión en estadios, teatros y especiales musicales (<em>Spinetta Day</em>, <em>Cris Morena Day</em>) consignando una referencia de valuación de <strong>US$ 20 millones</strong>.</li><li><strong>Reclamo gremial (dic. 2026):</strong> El sindicato <strong>SATSAID</strong> denunció públicamente la facturación bajo monotributo de personal técnico y de producción (<em>iProfesional</em>, 02/12/2026).</li></ul>`, pressTitle: 'Versiones e investigaciones periodísticas (y desmentidas)', pressHtml: `<p class="text-sm text-ink-secondary">En noviembre–diciembre de 2026 circularon versiones sobre una eventual venta y el interés de <strong>Sebastián Ceria</strong> (socio minoritario en <em>Cenital</em>). <em>Clarín</em> (27/11/2026) precisó que Ceria pidió información financiera junto a otros interesados, pero <em>Olga</em> negó estar en venta y descartó una operación inminente.</p>`, gapsHtml: `Libro de accionistas de <em>BSL S.A.</em>, balances auditados, facturación desagregada por anunciante privado, origen detallado del capital inicial de 2023 y eventual pauta de empresas públicas nacionales (YPF / Banco Nación).` }) },
        { id: 'monetizacion-y-pauta-olga', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p><em>Olga</em> encabeza junto con <em>Luzu TV</em> la concentración de marcas privadas en el streaming argentino según <em>Seenka</em> (31 salidas publicitarias diarias promedio en la medición inaugural, con predominio de PNT en vivo). Suma ingresos por shows en estadios, teatro y e-commerce (<code>olga.store</code>). No figura entre los cinco principales receptores de pauta bonaerense en YouTube (<em>Chequeado</em>, 05/12/2026), aunque sí registra contrataciones municipales en Mar del Plata.</p>` },
        { id: 'perfil-editorial-olga', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Su eje central es el entretenimiento, el humor y la música para audiencias masivas jóvenes, sin filiación partidaria explícita. Incorpora información de coyuntura en <em>Paraíso fiscal</em> y coberturas electorales especiales. <strong>Aclaración metodológica:</strong> <strong>no posee auditoría externa de MBFC ni de AllSides</strong>. Comparalo con <a href="/guias/quien-es-el-dueno-de-luzu-tv" class="text-accent hover:underline font-medium">Luzu TV</a> o en el <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-luzu-tv',
    title: '¿Quién es el Dueño de Luzu TV? Luzu TV S.A., Alianza con Telefe y Modelo Comercial',
    subtitle: 'Cómo pasó de incubarse en la agencia Fuega a estructurar cuatro unidades de negocio, el reparto 75/25 reportado en Forbes y la postura de la compañía sobre la pauta estatal.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Luzu TV S.A.',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Luzu TV',
    logoUrl: '/images/streamings/luzu-tv.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Luzu TV',
    excerpt: 'Quién es el dueño de Luzu TV: Luzu TV S.A. (CUIT 30-71750960-5), Nicolás Occhiato y Gabriela Rivero (75%), Moncayo y Rojas (25%), su acuerdo con Telefe y su situación ante la pauta.',
    status: 'publicado',
    sources: [
      'Forbes Argentina (Cecilia Valleboni, 17/11/2025) — Entrevista a la socia y CEO Gabriela Rivero',
      'Ámbito Financiero (06/05/2025), Tavi Latam (07/05/2025) e Infobae (10/10/2025) — Alianza Telefe / La Voz',
      'FM La Boca (19/06/2026 y 22/06/2026) — Datos societarios y anunciantes en pantalla',
      'Perfil (Seenka) y Chequeado (14/11/2026 y 05/12/2026)'
    ],
    sourceLinks: [
      { label: 'Forbes Argentina — Entrevista a Gabriela Rivero, socia y CEO de Luzu TV (17/11/2025)', url: 'https://www.forbesargentina.com/daily-cover/de-idea-loca-luzu-tv-gabriela-rivero-socia-nico-occhiato-cuenta-como-crearon-streaming-miran-5-millones-personas-mes-n81819' },
      { label: 'Ámbito Financiero — Alianza multiplataforma Telefe y Luzu TV (06/05/2025)', url: 'https://www.ambito.com/espectaculos/alianza-inedita-telefe-y-luzu-tv-se-unen-una-edicion-multiplataforma-la-voz-argentina-n6142173' },
      { label: 'Tavi Latam — Telefe se asocia con Luzu TV para La Voz Argentina (07/05/2025)', url: 'https://tavilatam.com/argentina-telefe-se-asocia-con-luzu-tv-para-potenciar-los-contenidos-de-streaming-del-reality-la-voz-argentina/' },
      { label: 'Infobae — Occhiato sobre La Voz y Telefe (10/10/2025)', url: 'https://www.infobae.com/teleshow/2025/10/10/nico-occhiato-hablo-de-su-experiencia-al-frente-de-la-voz-argentina-y-de-los-requisitos-para-seguir-en-telefe/' },
      { label: 'FM La Boca — Luzu TV: sociedad anónima y anunciantes (19/06/2026)', url: 'https://fmlaboca.com.ar/luzu-tv-sociedad-anonima-duenos-negocio-comunicacion-millonaria/' },
      { label: 'Chequeado — YPF gastó casi $121 mil millones en publicidad en 2026 (14/11/2026)', url: 'https://chequeado.com/investigaciones/ypf-gasto-casi-121-mil-millones-en-publicidad-en-2026-y-alcanzo-el-tercer-valor-real-mas-alto-desde-2012/' }
    ],
    metaTitle: '¿Quién es el Dueño de Luzu TV? Nicolás Occhiato, Gabriela Rivero y Telefe',
    metaDescription: 'Luzu TV opera bajo Luzu TV S.A. (CUIT 30-71750960-5): Occhiato y Rivero poseen el 75% conjunto. Alianza con Telefe 2025, unidades de negocio y pauta estatal.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-luzu-tv',
    targetSnippet: 'Luzu TV opera bajo Luzu TV S.A. (CUIT 30-71750960-5), constituida el 6 de diciembre de 2021. Según declaró su CEO Gabriela Rivero a Forbes Argentina, Nicolás Occhiato y ella concentran el 75% del capital y Santiago Moncayo y Martín Rojas poseen el 25% restante.',
    faq: [
      { question: '¿Quiénes son los dueños de Luzu TV?', answer: 'Según la CEO Gabriela Rivero en Forbes Argentina (noviembre de 2025), Luzu TV S.A. (CUIT 30-71750960-5) pertenece en un 75% conjunto a Nicolás Occhiato y Gabriela Rivero, y el 25% restante a Santiago Moncayo y Martín Rojas.' },
      { question: '¿Telefe compró Luzu TV?', answer: 'No. El acuerdo anunciado en mayo de 2025 entre Telefe (Paramount) y Luzu TV fue una alianza estratégica multiplataforma para los contenidos digitales y reacciones de La Voz Argentina, sin fusión ni compra accionaria.' },
      { question: '¿Luzu TV recibe pauta estatal?', answer: 'Consultada directamente por Forbes Argentina (noviembre de 2025), Gabriela Rivero afirmó: "No, no tenemos pauta estatal". Tampoco figura en el top 5 de YouTube PBA de Chequeado (dic. 2026). Como matiz, FM La Boca incluyó a YPF entre marcas vistas en pantalla (sin desglose público oficial de YPF).' },
      { question: '¿Tiene Luzu TV línea editorial política?', answer: 'No. Su identidad se enfoca en entretenimiento, vínculos, humor y cultura joven, evitando explícitamente el posicionamiento partidario y la polarización cotidiana.' }
    ],
    content: {
      leadHtml: `<p><strong>Luzu TV</strong> —pionero del formato streaming diario en Argentina desde noviembre de 2020— opera bajo <strong>Luzu TV S.A.</strong> (CUIT <code>30-71750960-5</code>, constituida el 6 de diciembre de 2021 tras incubarse en la agencia <strong>Fuega</strong>). Según informó su CEO a <em>Forbes Argentina</em>, <strong>Nicolás Occhiato y Gabriela Rivero</strong> detentan el <strong>75% conjunto</strong> y <strong>Santiago Moncayo y Martín Rojas</strong> el <strong>25% restante</strong>.</p>`,
      sections: [
        { id: 'ficha-societaria-luzu', title: '1. Ficha Societaria, Origen y Socios', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/luzu-tv.jpg', name: 'Luzu TV', entity: 'Luzu TV S.A. (CUIT 30-71750960-5; Av. Cabildo 1507, CABA).', brand: 'Registros y trámites en clases 38/41 (sin acta individual verificada en esta sesión).', launched: 'Noviembre de 2020 (Nadie dice nada) • S.A. constituida el 06/12/2021.', platforms: 'YouTube, app propia Luzu TV!, Resumido.info y luzutv.shop.', owners: 'Occhiato y Gabriela Rivero (75% conjunto); Santiago Moncayo y Martín Rojas (25% restante).', status: 'Estado dic. 2026: Activo • Independencia societaria (alianza puntual Telefe 2025)' })}` },
        { id: 'evidencia-tres-niveles-luzu', title: '2. Capital, Alianza con Telefe y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Cuatro unidades de negocio (Forbes, nov. 2025):</strong> <em>Media</em> (74%, incluye Luzu TV y Resumido.info), <em>Luzu Experience</em> (21%, más de 20 shows anuales), <em>Luzu Produce</em> y <em>E-commerce</em> (<code>luzutv.shop</code>), con alcance mensual declarado de 5 millones de personas.</li><li><strong>Alianza estratégica con Telefe (mayo 2025):</strong> Convenio multiplataforma para emitir contenidos digitales y reacciones oficiales de <em>La Voz Argentina</em> (conducida por Occhiato en TV abierta), sin fusión ni compra accionaria (<em>Ámbito</em>, <em>Tavi Latam</em>, <em>Infobae</em>).</li><li><strong>Negativa oficial sobre pauta estatal:</strong> La CEO Gabriela Rivero respondió a <em>Forbes</em> (17/11/2025): <em>«No, no tenemos pauta estatal»</em>.</li></ul>`, pressTitle: 'Reportes periodísticos y matices', pressHtml: `<p class="text-sm text-ink-secondary">En junio de 2026, <em>FM La Boca</em> describió la escala corporativa de <em>Luzu TV S.A.</em> (aclarando que la existencia de la S.A. no implica irregularidad) y enumeró grandes marcas anunciantes vistas en pantalla, entre ellas <strong>YPF</strong>. Dado que YPF no publica el detalle por canal (<em>Chequeado</em>, 14/11/2026), no es posible verificar monto ni vigencia de esa pauta comercial.</p>`, gapsHtml: `Desglose individual dentro del 75% (Occhiato/Rivero) y del 25% (Moncayo/Rojas), balances auditados, condiciones económicas exactas de la alianza con Telefe y detalle de eventual pauta de YPF.` }) },
        { id: 'monetizacion-y-pauta-luzu', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p>Con un equipo comercial interno dedicado a <strong>PNT e integraciones de marca</strong>, <em>Luzu TV</em> lidera junto a <em>Olga</em> la captura de anunciantes privados en el streaming argentino (<em>Seenka</em> / <em>Perfil</em>). No figura en el top 5 de pauta bonaerense en YouTube relevado por <em>Chequeado</em> (05/12/2026).</p>` },
        { id: 'perfil-editorial-luzu', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p><em>Luzu TV</em> (<em>Nadie dice nada</em>, <em>Antes que nadie</em>, <em>Patria y familia</em>) se enfoca en entretenimiento, humor y cultura joven, evitando deliberadamente el alineamiento político-partidario explícito. <strong>Aclaración metodológica:</strong> <strong>no posee auditoría externa de MBFC ni de AllSides</strong>. Contrastalo con <a href="/guias/quien-es-el-dueno-de-olga" class="text-accent hover:underline font-medium">Olga</a> o volvé al <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-el-destape',
    title: '¿Quién es el Dueño de El Destape? Talar Producciones, Familia Navarro y Pauta PBA',
    subtitle: 'Estructura societaria de Talar Producciones S.A. y Producciones La Ñata S.A., licencia AM 1070, comunidad de suscriptores y salto al 2.° lugar de la pauta bonaerense en 2026.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Talar Prod. S.A.',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'El Destape',
    logoUrl: '/images/streamings/el-destape.jpg',
    faqTitle: 'Preguntas Frecuentes sobre El Destape',
    excerpt: 'Quién es el dueño de El Destape (web, AM 1070 y streaming): Talar Producciones S.A., Roberto Navarro e hijos, licencia ENACOM y los $3.372 millones en pauta PBA ene–sep 2026.',
    status: 'publicado',
    sources: [
      'Boletín Oficial de la República Argentina — Constitución y autoridades de Talar Producciones S.A.',
      'Media Ownership Monitor Argentina (RSF / MOM-GMR) — Perfil de Roberto Navarro y El Destape',
      'Chequeado (05/12/2026, act. 09/12/2026) — Pauta PBA ene–sep 2026 ($3.372M para El Destape)',
      'La Nación (24/02/2022 y 22/11/2024), Noticias/Perfil (nov 2024) y Clarín (ajuste Comscore 2021)'
    ],
    sourceLinks: [
      { label: 'Chequeado — Publicidad oficial PBA ene–sep 2026: El Destape 2.° lugar (05/12/2026, act. 09/12/2026)', url: 'https://chequeado.com/investigaciones/la-publicidad-oficial-del-gobierno-de-kicillof-indalo-recibio-el-18-del-total-y-el-destape-duplico-su-participacion/' },
      { label: 'Boletín Oficial — Constitución de Talar Producciones S.A. (diciembre de 2012)', url: 'https://www.boletinoficial.gob.ar/pdf/linkQR/ek41ZXdBTzJlNTEreFpJZ1U0d1UwZz09' },
      { label: 'Boletín Oficial — Autoridades de Talar Producciones S.A.', url: 'https://www.boletinoficial.gob.ar/pdf/linkQR/Rld2N1hWYnFaV2wreFpJZ1U0d1UwZz09' },
      { label: 'Media Ownership Monitor Argentina (RSF) — Grupo El Destape', url: 'https://argentina.mom-gmr.org/es/propietarios/grupos-mediaticos/detail/company//el-destape-1/' },
      { label: 'Media Ownership Monitor Argentina (RSF) — Roberto Navarro', url: 'https://argentina.mom-gmr.org/es/propietarios/propietarios-individuales/detail/owner//roberto-navarro/' },
      { label: 'El Destape Web — Información institucional (sobre nosotros)', url: 'https://www.eldestapeweb.com/sobre-nosotros' },
      { label: 'La Nación — Enacom otorgó la frecuencia de Radio El Mundo (24/02/2022)', url: 'https://www.lanacion.com.ar/politica/el-enacom-le-otorgo-la-frecuencia-de-radio-el-mundo-al-conductor-roberto-navarro-nid24022022/' },
      { label: 'La Nación — Recortes y plan de reestructuración de El Destape (22/11/2024)', url: 'https://www.lanacion.com.ar/espectaculos/television/la-crisis-de-el-destape-recortes-en-la-programacion-y-el-plan-de-roberto-navarro-para-enfrentar-el-nid22112024/' }
    ],
    metaTitle: '¿Quién es el Dueño de El Destape? Roberto Navarro, Talar S.A. y Pauta PBA',
    metaDescription: 'El Destape opera bajo Talar Producciones S.A. (CUIT 33-71448833-9) y Producciones La Ñata S.A., propiedad de Roberto Navarro y sus hijos. Datos verificados de pauta PBA 2026.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-el-destape',
    targetSnippet: 'El Destape es propiedad de Roberto Daniel Navarro y sus hijos Nicolás Ariel y María Florencia Navarro a través de Talar Producciones S.A. (CUIT 33-71448833-9), Producciones La Ñata S.A. (CUIT 30-71490926-2) y El Destape Radio S.A. En ene–sep 2026 fue el 2.° receptor de pauta bonaerense ($3.372M, Chequeado).',
    faq: [
      { question: '¿Quién es el dueño de El Destape?', answer: 'Según el Boletín Oficial, sus propios avisos legales y el Media Ownership Monitor (RSF), las sociedades operadoras son Talar Producciones S.A. (CUIT 33-71448833-9) y Producciones La Ñata S.A. (CUIT 30-71490926-2), de propiedad familiar de Roberto Daniel Navarro y sus hijos Nicolás Ariel y María Florencia Navarro.' },
      { question: '¿Cuánta pauta oficial recibió El Destape de la Provincia de Buenos Aires en 2026?', answer: 'Según Chequeado (publicado el 5 y actualizado el 9 de diciembre de 2026), entre enero y septiembre de 2026 El Destape pasó del 5.° al 2.° lugar general con $3.372 millones (10,2% del total relevado): $1.916 millones para la web y $1.455 millones para la radio.' },
      { question: '¿Qué pasó con la programación de fin de semana a fines de 2024?', answer: 'El Destape levantó su programación de fines de semana en radio y TV. La dirección lo presentó como un giro estratégico hacia streaming y audiencias jóvenes; analistas y sectores afectados lo vincularon a la caída de pauta oficial nacional.' },
      { question: '¿Qué fue la auditoría de Comscore de 2021?', answer: 'En enero de 2021 Comscore corrigió el tráfico de escritorio de El Destape Web en −78% (de 1,7 M a 381.000 visitantes únicos). Roberto Navarro rechazó acusaciones de fraude y atribuyó el ajuste a presiones de ADEPA y competidores.' }
    ],
    content: {
      leadHtml: `<p><strong>El Destape</strong> —multimedio que integra portal web (2014), radio (2018; luego licencia <strong>AM 1070</strong>) y streaming 24/7 en YouTube (<em>El Destape Sin Fin</em> / <code>@eldestapetv</code>)— pertenece a la familia de <strong>Roberto Daniel Navarro</strong> junto a sus hijos <strong>Nicolás Ariel</strong> y <strong>María Florencia Navarro</strong> mediante <strong>Talar Producciones S.A.</strong> y <strong>Producciones La Ñata S.A.</strong></p>`,
      sections: [
        { id: 'ficha-societaria-el-destape', title: '1. Ficha Societaria, Razones Sociales y Licencias', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/el-destape.jpg', name: 'El Destape (Web / AM 1070 / Stream)', entity: 'Talar Producciones S.A. (33-71448833-9), Producciones La Ñata S.A. (30-71490926-2) y El Destape Radio S.A. (CUIT pendiente).', brand: 'Licencia AM 1070 adjudicada por ENACOM (2022). Acta INPI no recuperada.', launched: 'Portal: nov. 2014 • Radio: sep. 2018 • Sin Fin: oct. 2022.', platforms: 'Web, AM 1070, cable y YouTube (~887k suscriptores según VidIQ).', owners: 'Roberto Daniel Navarro, Nicolás Ariel Navarro y María Florencia Navarro (BORA + MOM/RSF).', status: 'Estado dic. 2026: Activo • 2.° receptor general PBA ene–sep 2026' })}` },
        { id: 'evidencia-tres-niveles-el-destape', title: '2. Capital, Pauta PBA y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Pauta PBA 2026 (Chequeado, 05/12/2026, act. 09/12/2026):</strong> Sobre $32.925 millones gastados entre enero y septiembre de 2026, <em>El Destape</em> pasó del 5.° al <strong>2.° lugar general</strong> (detrás del Grupo Indalo) con <strong>$3.372 millones (10,2%)</strong>: $1.916 millones web + $1.455 millones radio. (En 2025 había ocupado el 5.° puesto, ~4,9% sobre $58.300 millones).</li><li><strong>Licencia AM 1070 (2022):</strong> Adjudicada por ENACOM al grupo de Roberto Navarro (ex Radio El Mundo).</li><li><strong>Recortes fines de 2024:</strong> Levantamiento de la programación de fines de semana; la dirección lo atribuyó a un pivote hacia el streaming y sectores críticos a la pérdida de pauta nacional.</li><li><strong>Ajuste Comscore (enero 2021):</strong> Reducción del 78% en visitantes únicos <em>desktop</em> (1,7M → 381.000). <em>Descargo:</em> Navarro negó fraude y acusó presiones de ADEPA y competidores.</li></ul>`, pressTitle: 'Reportes históricos y MOM', pressHtml: `<p class="text-sm text-ink-secondary"><em>Media Ownership Monitor Argentina</em> (RSF) documenta su propiedad familiar, recepción de publicidad oficial y perfil opositor a gestiones conservadoras/liberales. Informes periodísticos sobre Jefatura de Gabinete (2020–2023) y registros de PBA 2024 también lo situaron entre los medios digitales/radiales medianos con mayor asignación estatal del período.</p>`, gapsHtml: `Pauta desglosada del Banco Provincia / Lotería PBA (excluida del informe central de <em>Chequeado</em>) y de municipios (2024–2026), CUIT de <em>El Destape Radio S.A.</em>, porcentajes exactos entre los integrantes de la familia Navarro, cantidad auditada de suscriptores pagos y balances consolidados.` }) },
        { id: 'monetizacion-y-pauta-el-destape', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p>Combina <strong>comunidad de suscriptores</strong> (facturada bajo <em>El Talar Producciones</em>, sin cifra pública auditada), publicidad privada y monetización en YouTube (<code>@eldestapetv</code>, ~887.000 suscriptores según VidIQ) y <strong>pauta oficial estatal</strong>, hoy concentrada de forma verificable en la Provincia de Buenos Aires ($3.372 millones entre enero y septiembre de 2026).</p>` },
        { id: 'perfil-editorial-el-destape', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Su línea editorial es explícitamente afín al <strong>peronismo/kirchnerismo</strong> y crítica de administraciones liberales o conservadoras. <strong>Aclaración metodológica:</strong> si bien posee ficha societaria en el <em>Media Ownership Monitor (RSF)</em>, <strong>no cuenta con calificación externa de MBFC ni de AllSides</strong>. Contrastalo en el <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-futurock',
    title: '¿Quién es el Dueño de Futurock? Futurock Producciones S.R.L., Comunidad y Pauta PBA',
    subtitle: 'Por qué Futurock es jurídicamente una S.R.L. y no una cooperativa, su condición de radio nativa digital (no FM 95.1) y los $87,1 millones verificados en YouTube PBA.',
    kicker: 'Investigación de Propiedad • Radio Visual',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Futurock S.R.L.',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Futurock',
    logoUrl: '/images/streamings/futurock.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Futurock',
    excerpt: 'Quién es el dueño de Futurock: Futurock Producciones S.R.L. (CUIT 30-71521370-9), Julia Mengolini, Federico Vázquez y Matías Messoulam, y los $87,1 millones en pauta PBA 2026.',
    status: 'publicado',
    sources: [
      'Boletín Oficial (2.ª Sección, 09/03/2016) — Constitución de Futurock Producciones S.R.L.',
      'Chequeado (05/12/2026, act. 09/12/2026) — 2.° receptor de pauta YouTube PBA ($87,1M)',
      'SIBOM PBA (Boletín 12013) y Municipio de Morón (Boletín Oficial N.° 4, feb. 2023)',
      'CONABIP (Ediciones Futurock), La Nación (21/04/2022) y Página/12'
    ],
    sourceLinks: [
      { label: 'Chequeado — Publicidad oficial PBA ene–sep 2026: Futurock 2.° en YouTube (05/12/2026, act. 09/12/2026)', url: 'https://chequeado.com/investigaciones/la-publicidad-oficial-del-gobierno-de-kicillof-indalo-recibio-el-18-del-total-y-el-destape-duplico-su-participacion/' },
      { label: 'Boletín Oficial (2.ª Sección, 09/03/2016) — Edicto Futurock Producciones S.R.L. (copia Scribd)', url: 'https://es.scribd.com/document/303898470/Boletin-Oficial-2016-03-09-2%C2%BA-Seccion' },
      { label: 'SIBOM PBA — Acto oficial Futurock Producciones S.R.L. (Boletín 12013)', url: 'https://sibom.slyt.gba.gob.ar/bulletins/12013/contents/2158366' },
      { label: 'Municipio de Morón — Boletín Oficial N.° 4 (febrero 2023)', url: 'https://www.moron.gob.ar/wp-content/uploads/Bolet-n-N-4-2-Quincena-Febrero-2023.pdf' },
      { label: 'CONABIP — Registro editorial Ediciones Futurock', url: 'https://editoriales.conabip.gob.ar/editoriales/ediciones-futurock-0' },
      { label: 'La Nación — Cruce entre Ángel de Brito y Julia Mengolini por pauta (21/04/2022)', url: 'https://www.lanacion.com.ar/espectaculos/el-picante-cruce-entre-angel-de-brito-y-julia-mengolini-por-la-pauta-de-futurock-a-vos-te-consta-nid21042022/' },
      { label: 'Página/12 — Origen de Futurock tras Nacional Rock', url: 'https://www.pagina12.com.ar/1520-nos-sentimos-parte-de-un-colectivo/' }
    ],
    metaTitle: '¿Quién es el Dueño de Futurock? Futurock Producciones S.R.L. y Pauta PBA',
    metaDescription: 'Futurock opera bajo Futurock Producciones S.R.L. (CUIT 30-71521370-9), no como cooperativa. Socios, Comunidad Futurock y los $87,1 millones de pauta YouTube PBA en 2026.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-futurock',
    targetSnippet: 'Futurock opera legalmente como Futurock Producciones S.R.L. (CUIT 30-71521370-9), constituida el 3 de marzo de 2016 —no como cooperativa—. Según Chequeado (diciembre de 2026), pertenece a Julia Mengolini, Federico Vázquez y Matías Messoulam, y fue el 2.° receptor de pauta bonaerense en YouTube ($87,1M ene–sep 2026).',
    faq: [
      { question: '¿Futurock es una cooperativa o una empresa privada?', answer: 'Pese a impulsar un modelo de membresías llamado Comunidad Futurock, jurídicamente es una Sociedad de Responsabilidad Limitada privada (Futurock Producciones S.R.L., CUIT 30-71521370-9), constituida el 3 de marzo de 2016, y no una cooperativa de trabajo inscripta en INAES.' },
      { question: '¿Quiénes son los dueños de Futurock?', answer: 'En el contrato constitutivo de marzo de 2016 figuraron Federico Gabriel Vázquez, Julia Mengolini, Matías Messoulam y Sebastián Vázquez. En el relevamiento de Chequeado de diciembre de 2026 se consigna como propiedad de Julia Mengolini, Federico Vázquez y Matías Messoulam.' },
      { question: '¿Futurock transmite en la FM 95.1?', answer: 'No. Futurock es una radio nativa digital nacida el 4 de julio de 2016 tras el cierre de la grilla de Nacional Rock; transmite por internet (futurock.fm / app) y YouTube (@futurock). La frecuencia 95.1 MHz en CABA corresponde históricamente a Metro 95.1.' },
      { question: '¿Cuánta pauta oficial recibió Futurock en 2026?', answer: 'Según Chequeado (publicado el 5 y actualizado el 9 de diciembre de 2026), Futurock Producciones S.R.L. fue el 2.° mayor receptor de publicidad oficial bonaerense expresamente etiquetada para YouTube entre enero y septiembre de 2026, con $87,1 millones.' }
    ],
    content: {
      leadHtml: `<p><strong>Futurock</strong> (lanzada el <strong>4 de julio de 2016</strong>) es una radio nativa digital y señal de streaming cuya razón social es <strong>Futurock Producciones S.R.L.</strong> (CUIT <code>30-71521370-9</code>). Aunque comunica un modelo de comunidad de oyentes, <strong>no es una cooperativa</strong>. Entre enero y septiembre de 2026 fue el <strong>2.° mayor receptor de pauta oficial bonaerense en YouTube ($87,1 millones)</strong>.</p>`,
      sections: [
        { id: 'ficha-societaria-futurock', title: '1. Ficha Societaria, Constitución y Plataforma Digital', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/futurock.jpg', name: 'Futurock', entity: 'Futurock Producciones S.R.L. (CUIT 30-71521370-9; constituida el 03/03/2016).', brand: 'Radio nativa digital (no transmite en FM 95.1). Sello Ediciones Futurock en CONABIP. Acta INPI no recuperada.', launched: '4 de julio de 2016 (post Nacional Rock).', platforms: 'futurock.fm, app oficial y YouTube (@futurock, ~363k–364k subs).', owners: 'Julia Mengolini, Federico Vázquez y Matías Messoulam (Chequeado, dic. 2026; Sebastián Vázquez figuró en el acta inicial de 2016).', status: 'Estado dic. 2026: Activo • 2.° puesto YouTube PBA ($87,1M)' })}` },
        { id: 'evidencia-tres-niveles-futurock', title: '2. Pauta Pública, Antecedentes y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Pauta YouTube PBA ene–sep 2026 (Chequeado):</strong> <strong>$87,1 millones</strong> en órdenes del Ministerio de Comunicación Pública bonaerense destinadas expresamente a YouTube (2.° puesto, solo detrás de <em>THX Medios S.A. / Infobae</em> con $103,5M).</li><li><strong>Proveedora municipal:</strong> Consta registro de <em>Futurock Producciones S.R.L.</em> en el Boletín Oficial N.° 4 de la Municipalidad de <strong>Morón</strong> (febrero de 2023) y en el SIBOM PBA (Boletín 12013).</li><li><strong>Sello editorial:</strong> <em>Ediciones Futurock</em> figura registrado en el catálogo oficial de la CONABIP.</li></ul>`, pressTitle: 'Versiones periodísticas y descargos públicos', pressHtml: `<p class="text-sm text-ink-secondary">Relevamientos periodísticos difundidos por <em>El Disenso</em> (2020–2026; sin URL directa verificada en esta sesión) y replicados por prensa local señalaron más de 200 órdenes provinciales, nacionales previas y municipales acumuladas. <em>Descargo público:</em> Ante cruces mediáticos por la pauta (como el intercambio con Ángel de Brito el 21/04/2022, cubierto por <em>La Nación</em>), <strong>Julia Mengolini negó recibir «sobres» o beneficios personales</strong> y defendió la legalidad de la publicidad institucional hacia un medio profesional con grilla diaria y editorial.</p>`, gapsHtml: `Porcentaje exacto de cuotas sociales entre socios, eventual edicto de cesión respecto de Sebastián Vázquez, cantidad auditada de aportantes de <em>Comunidad Futurock</em>, pauta desglosada de entes descentralizados (Banco Provincia / Lotería PBA), actas INPI y balances auditados.` }) },
        { id: 'monetizacion-y-pauta-futurock', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p>Combina tres fuentes: <strong>Comunidad Futurock</strong> (membresías mensuales en <code>futurock.fm/comunidad/</code>, sin conteo auditado), <strong>ingresos comerciales privados y extensiones culturales</strong> (PNT, YouTube, <em>Ediciones Futurock</em> y festivales) y <strong>pauta oficial pública</strong> ($87,1M en YouTube PBA ene–sep 2026 según <em>Chequeado</em>).</p>` },
        { id: 'perfil-editorial-futurock', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Con ciclos como <em>Total Normalidad</em>, <em>Segurola y Habana</em>, <em>Furia Bebé</em> y <em>Cheque en Blanco</em>, <em>Futurock</em> mantiene un perfil editorial progresista enfocado en política, derechos humanos, feminismo y cultura, habitualmente crítico de administraciones liberales o conservadoras. <strong>Aclaración metodológica:</strong> <strong>no posee auditoría externa de MBFC ni de AllSides</strong>. Volvé al <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-vorterix',
    title: '¿Quién es el Dueño de Vorterix? Vorterix S.A., Pergolini, Indalo y Concurso Preventivo',
    subtitle: 'Estructura accionaria entre Mario Pergolini (~85,15%) y South Media / Grupo Indalo (14,85%), la licencia FM 92.1 en manos de Zirma S.A. y la reestructuración fiscal con ARCA.',
    kicker: 'Investigación de Propiedad • Radio Visual',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Vorterix S.A. / Pergolini',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 9,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Vorterix',
    logoUrl: '/images/streamings/vorterix.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Vorterix',
    excerpt: 'Quién es el dueño de Vorterix: Vorterix S.A. (CUIT 30-71219108-9), Mario Pergolini (~85,15%), South Media Investment / Indalo (14,85%), licencia Zirma S.A. y su concurso preventivo 2024–2026.',
    status: 'publicado',
    sources: [
      'Boletín Oficial de la República Argentina — Aviso societario Vorterix S.A. (CUIT 30-71219108-9)',
      'Argentina.gob.ar (ENACOM, Norma 431227) y La Nación (licencia FM 92.1 de Zirma S.A.)',
      'El Cronista, El Economista y Ámbito — Concurso preventivo de Vorterix S.A.',
      'iProfesional y DeRadios (2026) — Plan de 8 años con ARCA ($704,5M) y reclamo laboral ($241M)',
      'MDZOL (10/02/2016), Perfil (Seenka), Clarín y Chisme.com.ar (dic. 2026)'
    ],
    sourceLinks: [
      { label: 'Boletín Oficial — Aviso societario de Vorterix S.A. (CUIT 30-71219108-9)', url: 'https://www.boletinoficial.gob.ar/pdf/linkQR/NmRXalE0Z25QMForeFpJZ1U0d1UwZz09' },
      { label: 'Argentina.gob.ar (ENACOM) — Norma 431227 (frecuencia 92.1 MHz)', url: 'https://www.argentina.gob.ar/normativa/nacional/norma-431227' },
      { label: 'El Cronista — Vorterix en concurso preventivo: deudas y socios', url: 'https://www.cronista.com/negocios/vorterix-la-empresa-de-mario-pergolini-en-concurso-preventivo-cuantos-millones-debe-y-a-quien/' },
      { label: 'El Economista — Pasivos de Vorterix y situación comercial', url: 'https://eleconomista.com.ar/negocios/vorterix-paso-quiebra-una-deuda-millonaria-n85138' },
      { label: 'iProfesional — Plan de 8 años con ARCA por $704,5M (2026)', url: 'https://www.iprofesional.com/legales/471888-vorterix-consiguio-8-anos-para-pagarle-a-arca-pero-acreedor-complica-todo' },
      { label: 'DeRadios — Reclamo laboral de $241M frena la homologación del concurso', url: 'https://deradios.com/radio/crisis-vorterix-logra-oxigeno-fiscal-a-8-anos-pero-un-reclamo-laboral-de-241-millones-frena-el-concurso/' },
      { label: 'MDZOL — Ingreso de Grupo Indalo en Vorterix (10/02/2016)', url: 'https://www.mdzol.com/economia/2016/2/10/cristobal-lopez-se-quedo-con-vorterix-cn23-1254567.html' },
      { label: 'Ámbito — Mario Pergolini sobre el concurso preventivo de Vorterix', url: 'https://www.ambito.com/espectaculos/mario-pergolini-hablo-la-situacion-vorterix-y-el-concurso-preventivo-una-deuda-millonaria-n6150657' },
      { label: 'Clarín — Carta de Mario Pergolini sobre la situación de Radio Vorterix', url: 'https://www.clarin.com/extra-show/fama/mario-pergolini-hablo-jorge-lanata-fuerte-carta-situacion-radio-vorterix_0_SkwH0O6-z.html' },
      { label: 'Chisme.com.ar — Despedida de Guille Aquino de Vorterix (diciembre 2026)', url: 'https://chisme.com.ar/noticia/guille-aquino-se-va-de-vorterix-el-anuncio-bomba-que-cambia-el-streaming/' }
    ],
    metaTitle: '¿Quién es el Dueño de Vorterix? Pergolini, Indalo y Concurso Preventivo',
    metaDescription: 'Vorterix opera bajo Vorterix S.A. (CUIT 30-71219108-9): Mario Pergolini (~85,15%) y South Media / Indalo (14,85%). Licencia FM 92.1 (Zirma S.A.) y acuerdo con ARCA 2026.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-vorterix',
    targetSnippet: 'Vorterix opera bajo Vorterix S.A. (CUIT 30-71219108-9), propiedad de Mario Pergolini (~85,15%) y South Media Investment / Grupo Indalo (14,85%). La licencia histórica de FM 92.1 MHz corresponde a Zirma S.A. (ENACOM). En 2026 acordó un plan de pago a 8 años con ARCA ($704,5M) dentro de su concurso preventivo.',
    faq: [
      { question: '¿Quiénes son los dueños de Vorterix?', answer: 'Vorterix S.A. (CUIT 30-71219108-9) pertenece mayoritariamente a Mario Daniel Pergolini (~85,15%), mientras que South Media Investment (vinculada al Grupo Indalo de Cristóbal López y Fabián De Sousa) retiene el ~14,85% tras el ingreso de 2016.' },
      { question: '¿Qué empresa tiene la licencia de la FM 92.1?', answer: 'Según registros de ENACOM y reportes de La Nación, la licencia de la frecuencia 92.1 MHz en CABA (ex FM Identidad) pertenece formalmente a Zirma S.A.' },
      { question: '¿En qué estado está el concurso preventivo de Vorterix en 2026?', answer: 'Tramita en el Juzgado Nacional en lo Comercial N.° 7. Hacia fines de 2026 Vorterix acordó un plan de pago con ARCA a 8 años por $704,5 millones, pero la homologación quedó frenada por litigios laborales pendientes, incluido un reclamo de $241 millones.' },
      { question: '¿El Grupo América o Mediahub tienen acciones en Vorterix?', answer: 'No surgieron registros públicos verificables en esta sesión que acrediten participación accionaria del Grupo América ni de Mediahub en Vorterix S.A.' }
    ],
    content: {
      leadHtml: `<p><strong>Vorterix</strong> —pionero del cruce entre radio y streaming de video en Argentina desde 2012— opera bajo <strong>Vorterix S.A.</strong> (CUIT <code>30-71219108-9</code>), con mayoría de <strong>Mario Pergolini (~85,15%)</strong> y participación minoritaria de <strong>South Media Investment / Grupo Indalo (14,85%)</strong>. Entre 2024 y 2026 atravesó un <strong>concurso preventivo</strong> para reestructurar pasivos fiscales y laborales.</p>`,
      sections: [
        { id: 'ficha-societaria-vorterix', title: '1. Ficha Societaria, Socios y Licencia FM 92.1', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/vorterix.jpg', name: 'Vorterix', entity: 'Vorterix S.A. (CUIT 30-71219108-9).', brand: 'Licencia FM 92.1 MHz: Zirma S.A. (ENACOM). Actas INPI no recuperadas.', launched: '2012 (radio, streaming de video y Teatro Vorterix).', platforms: 'vorterix.com, YouTube (@VorterixOficial ~1,03M subs; Paren la Mano ~296K) y dial AMBA.', owners: 'Mario Pergolini (~85,15%) y South Media Investment / Grupo Indalo (14,85%).', status: 'Estado dic. 2026: Activo • Concurso preventivo (Juzgado Comercial N.° 7)' })}` },
        { id: 'evidencia-tres-niveles-vorterix', title: '2. Concurso Preventivo, Socios y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Concurso preventivo y acuerdo con ARCA (2024–2026):</strong> Ante pérdidas acumuladas superiores a $2.500 millones y una deuda fiscal original mayor a $645 millones, tramitó su concurso en el Juzgado Nacional en lo Comercial N.° 7 (<em>El Cronista</em>, <em>El Economista</em>, <em>Ámbito</em>). Hacia fines de 2026 acordó un plan a <strong>8 años con ARCA por $704,5 millones</strong>, pero un reclamo laboral de <strong>$241 millones</strong> frenó la homologación (<em>iProfesional</em>, <em>DeRadios</em>).</li><li><strong>Interna societaria:</strong> El socio minoritario (<em>South Media Investment / Indalo</em>) cuestionó balances y votó en contra de la presentación a concurso.</li><li><strong>Cambio histórico de socios:</strong> Tras la etapa inicial con el <em>Grupo Veintitrés</em> (2012–2015), en febrero de 2016 ingresó el <em>Grupo Indalo</em> (<em>MDZOL</em>).</li><li><strong>Continuidad en el dial (abril 2024):</strong> Tras viralizarse un comentario al aire sobre «apagar» la radio por la tarifa eléctrica, Mario Pergolini aclaró que había sido una broma; la señal continuó operando entre 92.1 y 97.1 MHz y en streaming.</li></ul>`, pressTitle: 'Versiones periodísticas y postura pública', pressHtml: `<p class="text-sm text-ink-secondary">En la disolución del Grupo Veintitrés (2016), Matías Garfunkel difundió en redes documentos internos cuestionando cruces de pauta oficial en el conglomerado. En entrevistas con <em>Clarín</em> (respuesta pública a Jorge Lanata), Mario Pergolini sostuvo que los medios deben sostenerse con pauta privada y monetización digital. En marzo de 2026 se sumó <strong>Guille Aquino</strong> (ex <em>Blender</em>) con <em>¿Y qué?</em>; a fines de diciembre de 2026 se anunció la despedida del ciclo (<em>Chisme.com.ar</em>).</p>`, gapsHtml: `Montos auditados de eventual pauta oficial 2024–2026, facturación desagregada del Teatro Vorterix y de los PNT privados, y expedientes marcarios exactos ante el INPI.` }) },
        { id: 'monetizacion-y-pauta-vorterix', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p><em>Vorterix</em> se financia principalmente mediante <strong>PNT y auspicios privados</strong> (relevados por <em>Seenka</em>), monetización en YouTube y la explotación comercial del <strong>Teatro Vorterix</strong> (Colegiales). No figura en el top 5 de pauta bonaerense en YouTube de <em>Chequeado</em> (dic. 2026).</p>` },
        { id: 'perfil-editorial-vorterix', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Combina rock, cultura pop, humor ácido y entretenimiento generacional (<em>Maldición va a ser un día hermoso</em>, <em>Paren la Mano</em>) con opinión coyuntural irónica, sin filiación partidaria orgánica. <strong>Aclaración metodológica:</strong> <strong>no posee auditoría externa de MBFC ni de AllSides</strong>. Explorá el <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-bondi-live',
    title: '¿Quién es el Dueño de Bondi Live? De Mandarina al Grupo Octubre (2026)',
    subtitle: 'Estructura societaria de More Televisión S.A., la compra del 100% por parte del Grupo Octubre (Víctor Santa María) en octubre de 2026 y la salida de Ángel de Brito.',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Grupo Octubre (ex Mandarina)',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'Bondi Live',
    logoUrl: '/images/streamings/bondi-live.jpg',
    faqTitle: 'Preguntas Frecuentes sobre Bondi Live',
    excerpt: 'Quién es el dueño de Bondi Live: lanzado por Mandarina Contenidos (More Televisión S.A.) y comprado al 100% por el Grupo Octubre de Víctor Santa María en octubre de 2026.',
    status: 'publicado',
    sources: [
      'Infobae (28/04/2024 y 28/10/2026) — Debut de Bondi y compra del 100% por Grupo Octubre',
      'Boletín Oficial (More Televisión S.A.) y Padrón ARCA vía Datok (CUIT 30-71400757-9)',
      'El Economista, Tavi Latam y Exitoína / Perfil (octubre 2026)',
      'La Nación (23/12/2026) — Desvinculación de Ángel de Brito y Chequeado (05/12/2026)'
    ],
    sourceLinks: [
      { label: 'Infobae — Grupo Octubre compró Mandarina Contenidos y Bondi (28/10/2026)', url: 'https://www.infobae.com/economia/2026/10/28/grupo-octubre-compro-la-productora-mandarina-contenidos-y-el-canal-de-streaming-bondi/' },
      { label: 'El Economista — Grupo Octubre anunció la compra de Bondi y Mandarina', url: 'https://eleconomista.com.ar/negocios/grupo-octubre-va-streaming-anuncio-compra-canal-una-productora-clave-n99295' },
      { label: 'La Nación — Ángel de Brito anunció su salida de Bondi (23/12/2026)', url: 'https://www.lanacion.com.ar/espectaculos/personajes/angel-de-brito-anuncio-su-salida-de-bondi-no-hubo-acuerdo-nid23122026/' },
      { label: 'Boletín Oficial — Aviso societario de More Televisión S.A.', url: 'https://www.boletinoficial.gob.ar/pdf/linkQR/bHFGK0JnSDU0OXgreFpJZ1U0d1UwZz09' },
      { label: 'Datok / Padrón ARCA — More Televisión S.A. (CUIT 30-71400757-9)', url: 'https://datok.com.ar/empresa/30714007579' },
      { label: 'Infobae — Estreno y grilla inicial de Bondi (28/04/2024)', url: 'https://www.infobae.com/teleshow/2024/04/28/a-un-dia-del-estreno-de-bondi-el-nuevo-canal-de-streaming-que-combinara-humor-actualidad-e-innovacion/' },
      { label: 'Boletín Oficial GCBA — Antecedente administrativo More Televisión S.A. (01/08/2017)', url: 'https://documentosboletinoficial.buenosaires.gob.ar/publico/20170801.pdf' },
      { label: 'Llamamiento — Pagos PBA históricos a More Televisión S.A. (marzo 2019)', url: 'https://llamamiento.net/2019/03/caso-dalessio-los-millonarios-pagos-de-vidal-a-la-productora-de-animales-sueltos/' },
      { label: 'Chequeado — Publicidad oficial PBA ene–sep 2026 (05/12/2026, act. 09/12/2026)', url: 'https://chequeado.com/investigaciones/la-publicidad-oficial-del-gobierno-de-kicillof-indalo-recibio-el-18-del-total-y-el-destape-duplico-su-participacion/' }
    ],
    metaTitle: '¿Quién es el Dueño de Bondi Live? Grupo Octubre y Mandarina Contenidos',
    metaDescription: 'Bondi Live nació bajo Mandarina Contenidos (More Televisión S.A., CUIT 30-71400757-9) y en octubre de 2026 fue comprado al 100% por el Grupo Octubre de Víctor Santa María.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-bondi-live',
    targetSnippet: 'Bondi Live debutó el 29 de abril de 2024 bajo Mandarina Contenidos (More Televisión S.A., CUIT 30-71400757-9), fundada por Mariano Chihade. El 28 de octubre de 2026 el Grupo Octubre (Víctor Santa María) compró el 100% de la productora y del canal de streaming.',
    faq: [
      { question: '¿Quién es el dueño actual de Bondi Live?', answer: 'Desde el 28 de octubre de 2026 pertenece al 100% al Grupo Octubre (encabezado por Víctor Santa María), que compró la productora Mandarina Contenidos (More Televisión S.A., CUIT 30-71400757-9) y el canal Bondi Live. Mariano Chihade pasó a dirigir Canal 9.' },
      { question: '¿Qué pasó con Ángel de Brito en Bondi Live?', answer: 'El 23 de diciembre de 2026 Ángel de Brito anunció su desvinculación de Bondi (#ÁngelResponde) y de Mandarina Contenidos, y su salida en pausa de LAM, al no llegar a un acuerdo económico y contractual tras el cambio de propiedad.' },
      { question: '¿Bondi Live recibe pauta pública?', answer: 'No figura como beneficiario individual destacado en el ranking de YouTube PBA de Chequeado (dic. 2026). Existen antecedentes históricos (2017–2019) de pauta a More Televisión S.A. en TV abierta y, desde octubre de 2026, forma parte del Grupo Octubre (receptor habitual de pauta en sus otros medios).' },
      { question: '¿Qué tipo de contenido produce Bondi Live?', answer: 'Espectáculos, farándula, entretenimiento y actualidad televisiva (sin franja diaria de análisis político-partidario).' }
    ],
    content: {
      leadHtml: `<p><strong>Bondi Live</strong> (<code>@Bondi_liveok</code>, lanzado el <strong>29 de abril de 2024</strong>) nació bajo <strong>Mandarina Contenidos</strong> (<strong>More Televisión S.A.</strong>, CUIT <code>30-71400757-9</code>), fundada por <strong>Mariano Chihade</strong>. El <strong>28 de octubre de 2026</strong>, el <strong>Grupo Octubre</strong> (Víctor Santa María) adquirió el <strong>100% de la productora y del canal</strong>.</p>`,
      sections: [
        { id: 'ficha-societaria-bondi', title: '1. Ficha Societaria y Cambio de Control (Octubre 2026)', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/bondi-live.jpg', name: 'Bondi Live', entity: 'More Televisión S.A. (CUIT 30-71400757-9; Honduras 5767, CABA). Desde oct. 2026: Grupo Octubre.', brand: 'Acta/expediente INPI de Bondi / Bondi Live no recuperado.', launched: '29 de abril de 2024.', platforms: 'YouTube (@Bondi_liveok, >420k suscriptores) y redes.', owners: 'Comprador (100%, 28/10/2026): Grupo Octubre (Víctor Santa María). Fundador: Mariano Chihade (asumió dirección de Canal 9).', status: 'Estado dic. 2026: Activo • Reconfiguración de grilla 2027' })}` },
        { id: 'evidencia-tres-niveles-bondi', title: '2. Operación con Grupo Octubre y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Adquisición por Grupo Octubre (28/10/2026):</strong> El holding propietario de <em>Página/12</em>, <em>Canal 9</em>, <em>AM 750</em> e <em>IP Noticias</em> adquirió el 100% de Mandarina Contenidos y Bondi (<em>Infobae</em>, <em>El Economista</em>, <em>Tavi Latam</em>).</li><li><strong>Salida de Ángel de Brito (23/12/2026):</strong> Anunció su desvinculación de <em>Bondi</em> y <em>Mandarina</em> por falta de acuerdo contractual tras la venta (<em>La Nación</em>).</li></ul>`, pressTitle: 'Antecedentes históricos y contexto de industria', pressHtml: `<p class="text-sm text-ink-secondary">Registros del Boletín Oficial del GCBA (01/08/2017) y reportes de <em>Llamamiento</em> (marzo 2019) documentaron pauta estatal histórica hacia <em>More Televisión S.A.</em> vinculada a programas de TV abierta, no a <em>Bondi Live</em>. Hacia diciembre de 2026, <em>La Nación</em> (23/12/2026) y <em>Montevideo Portal / Pantallazo</em> reportaron el reacomodamiento de figuras y negociaciones abiertas para rearmar la grilla 2027 entre <em>América TV</em> y <em>El Nueve</em>.</p>`, gapsHtml: `Monto y condiciones exactas de la compra del Grupo Octubre, estructura societaria post-venta, balances propios de <em>Bondi Live</em> y expediente marcario en INPI.` }) },
        { id: 'monetizacion-y-pauta-bondi', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p>Combina <strong>PNT privado</strong>, monetización de YouTube y promoción cruzada con programas de TV abierta producidos por la firma (<em>LAM</em>, <em>DDM</em>). No figura como beneficiario individual en YouTube PBA (<em>Chequeado</em>, dic. 2026), aunque desde octubre de 2026 pertenece al <a href="/guias/quien-es-el-dueno-de-pagina-12" class="text-accent hover:underline font-medium">Grupo Octubre</a>.</p>` },
        { id: 'perfil-editorial-bondi', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Centrado en espectáculos, farándula y actualidad televisiva (<em>#ÁngelResponde</em>, <em>Onda Beto</em>, <em>El Ejército de la Mañana</em>), sin línea político-partidaria explícita en su etapa independiente (2024–oct. 2026). El traspaso al Grupo Octubre constituye un dato relevante de transparencia mediática hacia 2027. <strong>Aclaración metodológica:</strong> <strong>no posee auditoría externa de MBFC ni de AllSides</strong>. Volvé al <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  },

  {
    slug: 'quien-es-el-dueno-de-la-casa-streaming',
    title: '¿Quién es el Dueño de La Casa Streaming? Expansión S.A.S., Socios y Comunicado 2026',
    subtitle: 'Origen con Iván Sasovsky, Sebastián Mellino y Matías Novoa, el comunicado oficial sobre la familia Stoessel y su modelo de negocio musical en YouTube (~1,34M subs).',
    kicker: 'Investigación de Propiedad • Streamings',
    category: 'streamings',
    cluster: 'streamings',
    shortEntityLabel: 'Expansión S.A.S. / Sasovsky',
    categoryLabel: 'Propiedad en Streamings',
    publishedAt: '24 de Diciembre, 2026',
    updatedAt: '24 de Diciembre, 2026',
    isoPublishedAt: '2026-12-24T00:00:00Z',
    isoUpdatedAt: '2026-12-24T00:00:00Z',
    readTimeMinutes: 8,
    author: 'Equipo de Datos de Politicheck',
    outletName: 'La Casa Streaming',
    logoUrl: '/images/streamings/la-casa-streaming.jpg',
    faqTitle: 'Preguntas Frecuentes sobre La Casa Streaming',
    excerpt: 'Quién es el dueño de La Casa Streaming (@somoslacasa): Iván Sasovsky (Expansión S.A.S.), Sebastián Mellino y Matías Novoa, desmentida sobre los Stoessel y monetización privada.',
    status: 'publicado',
    sources: [
      'Noticias Argentinas (abril 2025) y El Cronista — Socios fundadores y recitales en vivo',
      'Clarín y Exitoína / Perfil (agosto 2026) — Comunicado oficial de propiedad',
      'Bardeo News (agosto 2026) y Realpolitik (2026) — Registro Expansión S.A.S. (CUIT 30-71583702-8)',
      'Television.com.ar (grilla 2026) y Chequeado (05/12/2026)'
    ],
    sourceLinks: [
      { label: 'Clarín — Comunicado oficial de La Casa Streaming sobre su propiedad (agosto 2026)', url: 'https://www.clarin.com/fama/casa-streaming-desmintio-hermano-tini-stoessel-dueno-canal-dice-comunicado_0_wPciIUJ67n.html' },
      { label: 'Noticias Argentinas — Dueños detrás de La Casa Streaming (abril 2025)', url: 'https://noticiasargentinas.com/espectaculos/quienes-son-los-duenos-del-streaming-detras-del-caotico-recital-de-tini-stoessel-en-palermo_a67f2722943e2e0094e5a351c' },
      { label: 'El Cronista — Streaming y recitales multitudinarios en vivo', url: 'https://www.cronista.com/negocios/surgio-como-un-timido-streaming-y-ahora-transmite-recitales-multitudinarios-en-vivo/' },
      { label: 'Bardeo News — Vínculo societario previo en Expansión S.A.S. (agosto 2026)', url: 'https://bardeo.news/sociedad/que-une-a-los-stoessel-con-sasovsky--el-dueno-de-la-casa-streaming_a6a916e26e1ff8063c9b41440' },
      { label: 'Realpolitik — Expansión S.A.S. (CUIT 30-71583702-8)', url: 'https://realpolitik.com.ar/nota/74224/francisco-stoessel-expansion-y-banana-madrid-la-pista-espanola-del-caso-tini/' },
      { label: 'Television.com.ar — Programación diaria de La Casa Streaming (2026)', url: 'https://television.com.ar/noticias/streaming/la-casa-streaming-presenta-su-programacion-diaria/' }
    ],
    metaTitle: '¿Quién es el Dueño de La Casa Streaming? Iván Sasovsky y Expansión S.A.S.',
    metaDescription: 'La Casa Streaming (@somoslacasa) fue fundado por Iván Sasovsky, Sebastián Mellino y Matías Novoa. Comunicado de agosto 2026, vínculo con Expansión S.A.S. y modelo de negocio.',
    canonicalUrl: 'https://www.politicheck.com.ar/guias/quien-es-el-dueno-de-la-casa-streaming',
    targetSnippet: 'La Casa Streaming (@somoslacasa) nació en enero de 2024 impulsado por Iván Sasovsky (Expansion Holding / Expansión S.A.S., CUIT 30-71583702-8), Sebastián Mellino (Once Loops) y Matías Novoa (Twenty Seven). En agosto de 2026 el canal ratificó mediante comunicado oficial que Sasovsky y su familia son los propietarios.',
    faq: [
      { question: '¿Quién es el dueño de La Casa Streaming?', answer: 'Fue fundado en enero de 2024 por Iván Sasovsky (Expansion Holding / Expansión S.A.S.), Sebastián Mellino (Once Loops) y Matías Novoa (Twenty Seven). En agosto de 2026 el canal emitió un comunicado oficial ratificando que Iván Sasovsky y su familia son sus propietarios.' },
      { question: '¿La familia Stoessel es dueña de La Casa Streaming?', answer: 'No según el comunicado oficial del canal (agosto de 2026), que desmintió la propiedad de la familia Stoessel. En paralelo, prensa documentó que Francisco Stoessel e Iván Sasovsky figuraron como administradores suplentes en Expansión S.A.S. en una resolución societaria previa (2023).' },
      { question: '¿La Casa Streaming recibe pauta pública?', answer: 'No figura en los relevamientos de Chequeado sobre pauta oficial bonaerense (2025–2026) ni constan órdenes directas de pauta estatal verificadas en las fuentes consultadas.' },
      { question: '¿Es un canal de streaming político?', answer: 'No. Se dedica al entretenimiento juvenil, moda, cultura pop, cocina y transmisiones de recitales masivos (como Rumis y Al horno con Maru).' }
    ],
    content: {
      leadHtml: `<p><strong>La Casa Streaming</strong> (<code>@somoslacasa</code>, lanzado en <strong>enero de 2024</strong> desde Punta del Este) es uno de los canales de entretenimiento y música con mayor audiencia de YouTube en Argentina (<strong>~1,34 millones de suscriptores</strong>). Fue impulsado por <strong>Iván Sasovsky</strong>, <strong>Sebastián Mellino</strong> y <strong>Matías Novoa</strong>.</p>`,
      sections: [
        { id: 'ficha-societaria-lacasa', title: '1. Ficha Societaria y Socios Fundadores', bodyHtml: `${streamingIdentityCard({ logoUrl: '/images/streamings/la-casa-streaming.jpg', name: 'La Casa Streaming', entity: 'Sin CUIT exclusivo hallado. Sociedad de referencia del holding: Expansión S.A.S. (CUIT 30-71583702-8).', brand: 'Actas/expedientes INPI no recuperados en consultas públicas.', launched: 'Enero de 2024 (Punta del Este, Rumis).', platforms: 'YouTube (@somoslacasa, ~1,34M subs) y redes.', owners: 'Impulsores: Iván Sasovsky (Expansion Holding), Sebastián Mellino (Once Loops) y Matías Novoa (Twenty Seven). Propiedad declarada (ago. 2026): Sasovsky y su familia.', status: 'Estado dic. 2026: Activo • Foco en música y recitales' })}` },
        { id: 'evidencia-tres-niveles-lacasa', title: '2. Comunicado 2026, Registros y Estándar Probatorio (3 Niveles)', bodyHtml: evidenceThreeTiersHtml({ documentedHtml: `<ul class="list-disc pl-5 space-y-1.5 text-sm text-ink-secondary"><li><strong>Comunicado oficial (agosto 2026):</strong> El canal ratificó que <strong>Iván Sasovsky y su familia</strong> son los propietarios, desmintiendo que terceros controlen el medio (<em>Clarín</em>, <em>Exitoína / Perfil</em>).</li><li><strong>Antecedente en Boletín Oficial (citado por prensa):</strong> Según reportaron <em>Bardeo News</em> (agosto 2026) y <em>Realpolitik</em> (2026), en registros de <em>Expansión S.A.S.</em> (ex <em>Sasovsky &amp; Asociados S.A.S.</em>, CUIT <code>30-71583702-8</code>) <strong>Francisco Stoessel</strong> e <strong>Iván Sasovsky</strong> compartieron designaciones como administradores suplentes en una resolución de principios de 2023 (sin PDF directo del BO recuperado en esta sesión).</li></ul>`, pressTitle: 'Contexto reportado por prensa', pressHtml: `<p class="text-sm text-ink-secondary">Notas de agosto de 2026 en <em>Clarín</em>, <em>Exitoína / Perfil</em>, <em>Bardeo News</em> y <em>Realpolitik</em> abordaron la cercanía comercial y societaria entre el entorno de la familia Stoessel y Sasovsky en medio de auditorías mediáticas privadas. No se documentaron nexos partidarios formales ni financiamiento estatal directo detrás del canal.</p>`, gapsHtml: `Porcentajes accionarios vigentes entre Sasovsky, Mellino y Novoa; existencia eventual de un CUIT separado de <em>Expansión S.A.S.</em>; balances contables; términos contractuales de transmisión de recitales y expedientes INPI.` }) },
        { id: 'monetizacion-y-pauta-lacasa', title: '3. Modelo de Monetización y Pauta Pública', bodyHtml: `<p>Monetización estrictamente comercial: <strong>YouTube</strong> (~1,34M suscriptores), <strong>PNT privado</strong>, activaciones de verano y <strong>transmisiones especiales de eventos musicales masivos</strong>. No figura en los relevamientos de pauta estatal de <em>Chequeado</em> (2025–2026).</p>` },
        { id: 'perfil-editorial-lacasa', title: '4. Perfil Editorial y Nota Metodológica', bodyHtml: `<p>Canal nativo de perfil juvenil, pop y de entretenimiento (<em>Rumis</em>, <em>Despierta la Casa</em>, <em>El Pelado de la Casa</em>, <em>Al horno con Maru</em>), sin agenda político-electoral sistemática. <strong>Aclaración metodológica:</strong> <strong>no posee auditoría externa de MBFC ni de AllSides</strong>. Volvé al <a href="/guias/mapa-de-streamings-politicos-argentina" class="text-accent hover:underline font-medium">Mapa de Streamings Políticos</a>.</p>` }
      ]
    }
  }
];
