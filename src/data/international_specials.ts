import type { Article, StoryCluster } from '../types';
import {
  brazilElectionClusters,
  brazilElectionDispatches,
  brazilElectionMetadata,
} from './brasil_election';

export type InternationalSpecialSlug = 'elecciones-espana-2026' | 'elecciones-brasil-2026';

export interface SpecialQuickFact {
  label: string;
  value: string;
  detail?: string;
}

export interface SpecialPoliticalForce {
  name: string;
  candidate: string;
  role: string;
  axisSummary: string;
  scope: 'national' | 'regional';
  territory?: string;
}

export interface SpecialBilateralHighlight {
  label: string;
  metric: string;
  detail: string;
}

export interface ParliamentPartyResult {
  id: string;
  name: string;
  shortName: string;
  seats: number;
  votePct?: number;
  deltaSeats?: number;
  color: string;
  spectrumOrder: number;
  leader?: string;
}

export interface ParliamentResultsData {
  chamberName: string;
  totalSeats: number;
  majoritySeats: number;
  statusLabel: string;
  comparisonLabel?: string;
  tableCaption?: string;
  turnoutPct?: number;
  sourceLabel: string;
  sourceUrl: string;
  headlineSummary: string;
  footnote?: string;
  parties: ParliamentPartyResult[];
  presets?: { label: string; partyIds: string[] }[];
}

export interface InternationalSpecial {
  slug: InternationalSpecialSlug;
  country: string;
  countryCode: string;
  flagSvg: string;
  /** Three thin horizontal stripe colors for micro-ribbon accent */
  ribbonColors: [string, string, string];
  shortLabel: string;
  electionDate: string;
  defaultStatus: 'active' | 'archived';
  bannerKicker: string;
  bannerHeadline: string;
  bannerSummary: string;
  bannerCta: string;
  pageTitle: string;
  pageDescription: string;
  heroKicker: string;
  heroTitle: string;
  heroLead: string;
  institutionalNote: string;
  quickFacts: SpecialQuickFact[];
  parliamentResults?: ParliamentResultsData;
  bilateralAxis?: {
    title: string;
    intro: string;
    highlights: SpecialBilateralHighlight[];
  };
  forcesSourceLabel?: string;
  keyForces?: SpecialPoliticalForce[];
  archivedClusters?: StoryCluster[];
  archivedDispatches?: Article[];
  isRelevantArticle: (article: Pick<Article, 'title' | 'snippet' | 'url'>) => boolean;
}

function normalizeText(value: string): string {
  return (value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * 1) Strict exclusion of Spanish sports/entertainment false positives.
 */
export const SPAIN_NON_POLITICAL_EXCLUDE_REGEX =
  /\b(real madrid|barcelona fc|fc barcelona|barca|atletico de madrid|atletico madrid|sevilla fc|valencia cf|real betis|villarreal|athletic club|real sociedad|la liga|laliga|champions league|europa league|copa del rey|supercopa|seleccion espanola|la roja|eurocopa|mundial de futbol|balon de oro|bernabeu|camp nou|metropolitano|carlo ancelotti|xabi alonso|lamine yamal|vinicius|mbappe|carlos alcaraz|rafa nadal|fernando alonso|marc marquez|motogp|formula 1|gran premio de espana|eurovision|premios goya)\b/i;

/**
 * 2) Tier 1 — Unambiguous Spain 2026 election/institutional signal.
 */
export const SPAIN_ELECTIONS_STRONG_REGEX =
  /\b(29-?n|29 de noviembre|elecciones (generales )?(en |de )?espana|elecciones espanolas|cortes generales|congreso de los diputados|palacio de la moncloa|la moncloa|junta electoral central|ley d ?hondt|voto cera|censo cera|pedro sanchez|alberto nunez feijoo|nunez feijoo|feijoo|santiago abascal|abascal|ada colau|yolanda diaz|irene montero|ione belarra|alvise perez|se acabo la fiesta|gabriel rufian|miriam nogueras|oskar matute|idoia sagastizabal|nestor rego|cristina valido|psoe|partido socialista obrero espanol|partido popular|movimiento sumar|frente amplio espanol|izquierda unida|mas madrid|catalunya en comu|eh bildu|junts per catalunya|esquerra republicana|pnv|partido nacionalista vasco|coalicion canaria|bloque nacionalista galego|union del pueblo navarro|gobierno de espana|presidente del gobierno espanol)\b/i;

/**
 * 3) Tier 2 — Spanish geographic signal paired with election/parliamentary vocabulary.
 */
export const SPAIN_GEO_REGEX =
  /\b(espana|espanol|espanola|espanoles|madrid|barcelona|cataluna|pais vasco|euskadi|galicia|andalucia|valencia|navarra|canarias)\b/i;

export const SPAIN_ELECTION_CONTEXT_REGEX =
  /\b(elecciones|comicios|urnas|escrutinio|boca de urna|sondeo|encuesta|escanos|diputados|senado|senadores|investidura|mayoria absoluta|176 escanos|coalicion|pactos|partidos? politic[oa]s?|candidato|candidata|campana electoral|mesa electoral|participacion electoral|consulado|ley de nietos|memoria democratica|decreto de vivienda|presupuestos generales|vox|podemos|erc|junts|pp)\b/i;

export function isRelevantToSpainElections2026(article: {
  title: string;
  snippet?: string;
  url?: string;
}): boolean {
  const combined = normalizeText(`${article.title || ''} ${article.snippet || ''}`);

  if (
    SPAIN_NON_POLITICAL_EXCLUDE_REGEX.test(combined) &&
    !SPAIN_ELECTIONS_STRONG_REGEX.test(combined)
  ) {
    return false;
  }

  if (SPAIN_ELECTIONS_STRONG_REGEX.test(combined)) {
    return true;
  }

  if (SPAIN_GEO_REGEX.test(combined) && SPAIN_ELECTION_CONTEXT_REGEX.test(combined)) {
    return true;
  }

  if (article.url) {
    const lowerUrl = article.url.toLowerCase();
    if (
      lowerUrl.includes('elecciones-generales') ||
      lowerUrl.includes('elecciones-espana') ||
      lowerUrl.includes('/29-n') ||
      lowerUrl.includes('-29n-')
    ) {
      return true;
    }
  }

  return false;
}

const BRAZIL_INCLUDE_REGEX = /\b(brasil|brasilen[oa]s?|lula|bolsonaro|balotaje|itamaraty|planalto)\b/i;
const BRAZIL_EXCLUDE_REGEX =
  /futbol|vasco|boca|copa|libertadores|caribe|samba|netflix|pavos|granja|rosatti|cadillac|dani-alves|botellas/i;

export function isRelevantToBrazilElections2026(article: {
  title: string;
  snippet?: string;
  url?: string;
}): boolean {
  const combined = normalizeText(`${article.title || ''} ${article.snippet || ''} ${article.url || ''}`);
  return BRAZIL_INCLUDE_REGEX.test(combined) && !BRAZIL_EXCLUDE_REGEX.test(combined);
}

export const INTERNATIONAL_SPECIALS: InternationalSpecial[] = [
  {
    slug: 'elecciones-espana-2026',
    country: 'España',
    countryCode: 'ES',
    flagSvg: '/images/flags/espana.svg',
    ribbonColors: ['#AA151B', '#F1BF00', '#AA151B'],
    shortLabel: 'España 29-N',
    electionDate: '29 de Noviembre 2026',
    defaultStatus: 'archived',
    bannerKicker: 'Especial internacional · Archivo editorial 29-N',
    bannerHeadline: 'Elecciones en España 2026: resultados definitivos post-CERA y constitución de las Cortes',
    bannerSummary:
      'Hemiciclo definitivo de 350 escaños tras el voto exterior CERA (participación 79,52%), pactómetro interactivo y constitución de la XVI Legislatura (23/12/2026).',
    bannerCta: 'Consultar archivo España 29-N',
    pageTitle: 'Archivo Especial Elecciones España 2026 (29-N) • Resultados Definitivos | Politicheck',
    pageDescription:
      'Resultados definitivos post-CERA de las Elecciones Generales de España del 29 de noviembre de 2026: hemiciclo de 350 escaños (PP 132, PSOE 117, Vox 52), constitución de las Cortes (23/12/2026) y eje bilateral con Argentina.',
    heroKicker: 'Archivo Especial Internacional · Resultados Definitivos 29-N',
    heroTitle: 'Elecciones Generales de España 2026: Resultados Definitivos Post-CERA',
    heroLead:
      'Con el escrutinio general y el voto exterior CERA cerrados (participación definitiva del 79,52%), el Partido Popular (132 escaños, 32,53%) ganó los comicios por delante del PSOE (117, 28,87%) y Vox (52, 16,10%). El bloque PP + Vox + UPN alcanzó 186 escaños y constituyó la Mesa del Congreso el 23 de diciembre de 2026.',
    institutionalNote:
      'Archivo histórico verificado con datos definitivos post-CERA. Fuentes institucionales: Ministerio del Interior, Boletín Oficial del Estado (RD 806/2026), Junta Electoral Central (JEC) y sesión constitutiva de las Cortes Generales (23/12/2026).',
    quickFacts: [
      {
        label: 'Congreso (mayoría)',
        value: '350 escaños',
        detail: '176 para mayoría absoluta',
      },
      {
        label: 'Participación definitiva',
        value: '79,52%',
        detail: 'Más de +12 pts vs. 2023',
      },
      {
        label: 'Cambio por voto CERA',
        value: 'A Coruña: PSOE +1',
        detail: 'PSOE 117 · BNG 2',
      },
      {
        label: 'Cortes constituidas',
        value: '23 de diciembre',
        detail: 'C. Álvarez de Toledo: 186 votos',
      },
    ],
    parliamentResults: {
      chamberName: 'Congreso de los Diputados (XVI Legislatura)',
      totalSeats: 350,
      majoritySeats: 176,
      statusLabel: 'Resultados definitivos · Voto CERA y Cortes constituidas (23/12/2026)',
      comparisonLabel: 'vs. 2023',
      tableCaption: 'Reparto definitivo de 350 escaños tras escrutinio general y voto CERA',
      turnoutPct: 79.52,
      sourceLabel: 'Ministerio del Interior / RTVE / Cortes Generales',
      sourceUrl: 'https://resultados.29neleccionesgenerales.es',
      headlineSummary:
        'Tras el recuento CERA, el PP (132) gana por delante del PSOE (117) y Vox (52). El bloque PP + Vox + UPN reúne 186 escaños —diez por encima de la mayoría absoluta (176)— y eligió a Cayetana Álvarez de Toledo (PP) como presidenta del Congreso el 23 de diciembre de 2026.',
      footnote:
        'Resultados definitivos del 29-N tras el escrutinio general y el voto exterior CERA (en A Coruña, el PSOE sumó 1 escaño en detrimento del BNG). Suma exacta: 350 escaños. Podemos y SALF quedaron sin representación parlamentaria. Los deltas (+/-) comparan con 2023 en siglas equivalentes.',
      parties: [
        {
          id: 'eh-bildu',
          name: 'EH Bildu',
          shortName: 'Bildu',
          seats: 7,
          votePct: 1.81,
          deltaSeats: 1,
          color: '#4C8B4B',
          spectrumOrder: 1,
          leader: 'Oskar Matute',
        },
        {
          id: 'erc',
          name: 'Esquerra Republicana (ERC)',
          shortName: 'ERC',
          seats: 11,
          votePct: 3.0,
          deltaSeats: 4,
          color: '#D99B26',
          spectrumOrder: 2,
          leader: 'Gabriel Rufián',
        },
        {
          id: 'frente-amplio',
          name: 'Frente Amplio',
          shortName: 'F. Amplio',
          seats: 10,
          votePct: 5.07,
          color: '#C23B6B',
          spectrumOrder: 3,
          leader: 'Ada Colau',
        },
        {
          id: 'adelante-andalucia',
          name: 'Adelante Andalucía',
          shortName: 'Adelante',
          seats: 4,
          votePct: 1.7,
          color: '#2F855A',
          spectrumOrder: 4,
        },
        {
          id: 'compromis',
          name: 'Compromís-FV',
          shortName: 'Compromís',
          seats: 3,
          votePct: 1.5,
          color: '#D97736',
          spectrumOrder: 5,
        },
        {
          id: 'bng',
          name: 'Bloque Nacionalista Galego',
          shortName: 'BNG',
          seats: 2,
          votePct: 1.01,
          deltaSeats: 1,
          color: '#4B9CD3',
          spectrumOrder: 6,
          leader: 'Néstor Rego',
        },
        {
          id: 'psoe',
          name: 'Partido Socialista (PSOE)',
          shortName: 'PSOE',
          seats: 117,
          votePct: 28.87,
          deltaSeats: -4,
          color: '#C82829',
          spectrumOrder: 7,
          leader: 'Pedro Sánchez',
        },
        {
          id: 'pnv',
          name: 'Partido Nacionalista Vasco',
          shortName: 'PNV',
          seats: 3,
          votePct: 0.9,
          deltaSeats: -2,
          color: '#2B7A4B',
          spectrumOrder: 8,
          leader: 'Idoia Sagastizabal',
        },
        {
          id: 'cca',
          name: 'Coalición Canaria',
          shortName: 'CCa',
          seats: 2,
          votePct: 0.45,
          deltaSeats: 1,
          color: '#C9A227',
          spectrumOrder: 9,
          leader: 'Cristina Valido',
        },
        {
          id: 'junts',
          name: 'Junts per Catalunya',
          shortName: 'Junts',
          seats: 5,
          votePct: 1.51,
          deltaSeats: -2,
          color: '#008B8B',
          spectrumOrder: 10,
          leader: 'Míriam Nogueras',
        },
        {
          id: 'upn',
          name: 'Unión del Pueblo Navarro',
          shortName: 'UPN',
          seats: 2,
          votePct: 0.41,
          deltaSeats: 1,
          color: '#2C5282',
          spectrumOrder: 11,
        },
        {
          id: 'pp',
          name: 'Partido Popular (PP)',
          shortName: 'PP',
          seats: 132,
          votePct: 32.53,
          deltaSeats: -5,
          color: '#1D63B8',
          spectrumOrder: 12,
          leader: 'Alberto Núñez Feijóo',
        },
        {
          id: 'vox',
          name: 'Vox',
          shortName: 'Vox',
          seats: 52,
          votePct: 16.1,
          deltaSeats: 19,
          color: '#5B8A3C',
          spectrumOrder: 13,
          leader: 'Santiago Abascal',
        },
      ],
      presets: [
        { label: 'PP + Vox', partyIds: ['pp', 'vox'] },
        { label: 'PP + Vox + UPN', partyIds: ['pp', 'vox', 'upn'] },
        {
          label: 'Bloque progresista + aliados',
          partyIds: ['psoe', 'frente-amplio', 'erc', 'eh-bildu', 'adelante-andalucia', 'compromis', 'bng'],
        },
      ],
    },
    bilateralAxis: {
      title: 'Por qué importa en Argentina: Eje bilateral Casa Rosada–Moncloa',
      intro:
        'Más allá del contrapunto ideológico entre los gobiernos de Buenos Aires y Madrid, el resultado del 29-N incide en la comunidad binacional más numerosa del mundo hispanohablante, la agenda Mercosur–UE y el flujo de inversiones cruzadas.',
      highlights: [
        {
          label: 'Padrón CERA en Argentina',
          metric: '~485.000–520.000',
          detail: 'Mayor padrón exterior de España (~18% del voto CERA total), ampliado por la Ley de Memoria Democrática y escrutado a comienzos de diciembre.',
        },
        {
          label: 'Comunidad binacional',
          metric: '~450.000 argentinos',
          detail: 'Nacidos en Argentina residentes en España y más de 540.000 españoles inscriptos en el padrón consular en Argentina (PERE / INE).',
        },
        {
          label: 'Inversiones cruzadas',
          metric: '> €17.000 M / €12.000 M',
          detail: 'Stock histórico español en Argentina (energía, banca, telecomunicaciones) y ~78 proyectos argentinos activos en España (ICEX).',
        },
      ],
    },
    forcesSourceLabel: 'BOE · JEC',
    keyForces: [
      {
        name: 'PSOE',
        candidate: 'Pedro Sánchez',
        role: 'Presidente del Gobierno (legislatura disuelta)',
        axisSummary: 'Continuidad de agenda social y laboral, intervención pública en vivienda, transición ecológica y alianzas parlamentarias progresistas.',
        scope: 'national',
      },
      {
        name: 'Partido Popular (PP)',
        candidate: 'Alberto Núñez Feijóo',
        role: 'Presidente del PP y líder de la oposición',
        axisSummary: 'Rebaja impositiva, disciplina fiscal, estímulo a la oferta de vivienda y defensa de la unidad constitucional sin pactos independentistas.',
        scope: 'national',
      },
      {
        name: 'Vox',
        candidate: 'Santiago Abascal',
        role: 'Presidente de Vox y diputado nacional',
        axisSummary: 'Soberanía nacional, recentralización competencial, endurecimiento migratorio, recortes fiscales y oposición frontal al Ejecutivo.',
        scope: 'national',
      },
      {
        name: 'Frente Amplio (Sumar · IU · Más Madrid · Comuns)',
        candidate: 'Ada Colau',
        role: 'Cabeza de lista por Barcelona (respaldo de Yolanda Díaz)',
        axisSummary: 'Regulación estricta de alquileres, ampliación de sanidad y educación pública, reforma fiscal progresiva y agenda ecosocial.',
        scope: 'national',
      },
      {
        name: 'Podemos',
        candidate: 'Irene Montero',
        role: 'Eurodiputada y exministra (con Ione Belarra)',
        axisSummary: 'Izquierda transformadora autónoma: intervención de precios en vivienda y energía, ampliación de derechos sociales y perfil crítico ante la OTAN.',
        scope: 'national',
      },
      {
        name: 'Se Acabó La Fiesta (SALF)',
        candidate: 'Alvise Pérez',
        role: 'Eurodiputado (cabeza de lista por Madrid)',
        axisSummary: 'Plataforma antipolítica tradicional centrada en denuncia de corrupción institucional, recorte del gasto político y desregulación.',
        scope: 'national',
      },
      {
        name: 'ERC · Junts · EH Bildu · PNV · BNG · CCa · UPN',
        candidate: 'Rufián, Nogueras, Matute, Sagastizabal, Rego, Valido',
        role: 'Fuerzas autonómicas y nacionalistas',
        axisSummary: 'Bloques territoriales decisivos para alcanzar los 176 escaños de investidura y la estabilidad parlamentaria de la XVI Legislatura.',
        scope: 'regional',
        territory: 'Cataluña, País Vasco, Galicia, Canarias y Navarra',
      },
    ],
    isRelevantArticle: isRelevantToSpainElections2026,
  },
  {
    slug: 'elecciones-brasil-2026',
    country: 'Brasil',
    countryCode: 'BR',
    flagSvg: '/images/flags/brasil.svg',
    ribbonColors: ['#009C3B', '#FFDF00', '#002776'],
    shortLabel: 'Brasil 2026',
    electionDate: brazilElectionMetadata.date,
    defaultStatus: 'archived',
    bannerKicker: 'Especial regional · Archivo editorial',
    bannerHeadline: 'Elecciones Brasil 2026: Balotaje, tensión bilateral e impacto en el Mercosur',
    bannerSummary: brazilElectionMetadata.description,
    bannerCta: 'Consultar archivo Brasil 2026',
    pageTitle: 'Archivo Especial Elecciones Brasil 2026 • Impacto en Argentina y Mercosur | Politicheck',
    pageDescription:
      'Archivo editorial sobre las Elecciones Presidenciales de Brasil 2026 en Politicheck. Análisis de encuadre mediático sobre el balotaje, la relación bilateral con Argentina y el Mercosur.',
    heroKicker: 'Archivo Especial Regional · Octubre 2026',
    heroTitle: 'Elecciones en Brasil 2026: Cobertura Cruzada y Encuadres Bilaterales',
    heroLead: brazilElectionMetadata.description,
    institutionalNote:
      'Archivo histórico de cobertura del balotaje presidencial celebrado el 25 de octubre de 2026 bajo auditoría del Tribunal Superior Electoral (TSE).',
    quickFacts: [
      {
        label: 'Padrón electoral',
        value: '+156 millones',
        detail: 'Ciudadanos habilitados',
      },
      {
        label: 'Sistema electoral',
        value: 'Urna biométrica',
        detail: 'Auditada por el TSE',
      },
      {
        label: 'Instancia',
        value: 'Balotaje final',
        detail: '25 de octubre de 2026',
      },
      {
        label: 'Impacto clave',
        value: 'Mercosur y comercio',
        detail: 'Principal socio comercial',
      },
    ],
    archivedClusters: brazilElectionClusters,
    archivedDispatches: brazilElectionDispatches,
    isRelevantArticle: isRelevantToBrazilElections2026,
  },
];

export function getInternationalSpecialBySlug(slug: string | null | undefined): InternationalSpecial | undefined {
  if (!slug) return undefined;
  return INTERNATIONAL_SPECIALS.find((s) => s.slug === slug);
}

export function getDefaultInternationalSpecialConfig(): {
  activeSlug: InternationalSpecialSlug | null;
  featuredInHeader: boolean;
} {
  const defaultActive = INTERNATIONAL_SPECIALS.find((s) => s.defaultStatus === 'active');
  return {
    activeSlug: defaultActive ? defaultActive.slug : null,
    featuredInHeader: Boolean(defaultActive),
  };
}
