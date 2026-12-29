const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  iexcl: '¡',
  iquest: '¿',
  laquo: '«',
  raquo: '»',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  copy: '©',
  reg: '®',
  deg: '°',
  ordm: 'º',
  ordf: 'ª',
  euro: '€',
  middot: '·',
  bull: '•',
  times: '×',
  plusmn: '±',
  // Spanish / Portuguese / French / international Latin-1 accents
  aacute: 'á',
  agrave: 'à',
  acirc: 'â',
  atilde: 'ã',
  eacute: 'é',
  egrave: 'è',
  ecirc: 'ê',
  iacute: 'í',
  igrave: 'ì',
  icirc: 'î',
  oacute: 'ó',
  ograve: 'ò',
  ocirc: 'ô',
  otilde: 'õ',
  uacute: 'ú',
  ugrave: 'ù',
  ucirc: 'û',
  uuml: 'ü',
  ntilde: 'ñ',
  ccedil: 'ç',
  Aacute: 'Á',
  Agrave: 'À',
  Acirc: 'Â',
  Atilde: 'Ã',
  Eacute: 'É',
  Egrave: 'È',
  Ecirc: 'Ê',
  Iacute: 'Í',
  Oacute: 'Ó',
  Ocirc: 'Ô',
  Otilde: 'Õ',
  Uacute: 'Ú',
  Uuml: 'Ü',
  Ntilde: 'Ñ',
  Ccedil: 'Ç',
};

// Windows-1252 C1 range (0x80..0x9F) emitted by legacy Spanish RSS feeds
const WIN1252_C1: Record<number, string> = {
  0x80: '€',
  0x82: '‚',
  0x84: '„',
  0x85: '…',
  0x91: '‘',
  0x92: '’',
  0x93: '“',
  0x94: '”',
  0x95: '•',
  0x96: '–',
  0x97: '—',
  0x99: '™',
  0x9b: '›',
};

function decodeNumericCodePoint(code: number, match: string): string {
  if (!Number.isFinite(code) || code < 0 || code > 0x10ffff) return match;
  // Map Windows-1252 smart punctuation in C1 control range
  if (code in WIN1252_C1) return WIN1252_C1[code];
  // Drop invalid surrogates and ASCII/C1 control characters (keep tab/newline/CR)
  if (code >= 0xd800 && code <= 0xdfff) return '';
  if ((code <= 0x08 || code === 0x0b || code === 0x0c || (code >= 0x0e && code <= 0x1f) || (code >= 0x7f && code <= 0x9f))) {
    return '';
  }
  return String.fromCodePoint(code);
}

function decodeOnce(input: string): string {
  return input
    // Hex numeric entities: &#x201c;
    .replace(/&#x([0-9a-fA-F]+);/g, (match, hex) =>
      decodeNumericCodePoint(Number.parseInt(hex, 16), match)
    )
    // Decimal numeric entities: &#8220; &#243; &#034;
    .replace(/&#(\d+);/g, (match, dec) =>
      decodeNumericCodePoint(Number.parseInt(dec, 10), match)
    )
    // Named entities: &quot; &aacute; &nbsp; &ldquo; ...
    .replace(/&([a-zA-Z]+);/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, name) ? NAMED_ENTITIES[name] : match
    );
}

/**
 * Decodes HTML numeric (decimal/hex) and common named entities (up to 3 passes
 * to catch double/triple-encoded RSS fields like `&amp;#243;`).
 */
export function decodeHtmlEntities(input: string | null | undefined): string {
  if (!input) return '';
  let current = input;
  for (let i = 0; i < 3 && current.includes('&'); i++) {
    const next = decodeOnce(current);
    if (next === current) break;
    current = next;
  }
  return current;
}

/**
 * Cleans RSS/scraped text: strips CDATA wrappers, decodes HTML entities,
 * strips HTML tags (only real tag shapes `<a...>` / `</p>`, preserving literal
 * comparisons like `< 2%`), and normalizes whitespace.
 */
export function cleanHtmlText(input: string | null | undefined): string {
  if (!input) return '';
  const withoutCdata = input.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, '$1');
  let cleaned = decodeHtmlEntities(withoutCdata);
  // Strip real HTML tags iteratively (replace with '' so nested `<<script>script>` collapses & strips cleanly)
  for (let i = 0; i < 3; i++) {
    const next = cleaned.replace(/<\/?[a-zA-Z][a-zA-Z0-9:-]*(?:\s[^<>]*)?\/?>/g, '');
    if (next === cleaned) break;
    cleaned = next;
  }
  return cleaned.replace(/\s+/g, ' ').trim();
}

export function sanitizeArticle<T extends { title?: string; snippet?: string }>(article: T): T {
  if (!article) return article;
  return {
    ...article,
    ...(typeof article.title === 'string' ? { title: cleanHtmlText(article.title) } : {}),
    ...(typeof article.snippet === 'string' ? { snippet: cleanHtmlText(article.snippet) } : {}),
  };
}

export function sanitizeStoryCluster<
  T extends { neutralHeadline?: string; summary?: string; articles?: any[] }
>(cluster: T): T {
  if (!cluster) return cluster;
  return {
    ...cluster,
    ...(typeof cluster.neutralHeadline === 'string'
      ? { neutralHeadline: cleanHtmlText(cluster.neutralHeadline) }
      : {}),
    ...(typeof cluster.summary === 'string' ? { summary: cleanHtmlText(cluster.summary) } : {}),
    ...(Array.isArray(cluster.articles)
      ? { articles: cluster.articles.map((a) => sanitizeArticle(a)) }
      : {}),
  };
}
