import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cleanHtmlText,
  decodeHtmlEntities,
  sanitizeArticle,
  sanitizeStoryCluster,
} from '../src/utils/htmlEntities';

test('decodeHtmlEntities decodifica entidades numéricas decimales reportadas en portada (La Izquierda Diario)', () => {
  const raw = 'Bregman: &#8220;No alcanza con la solidaridad, Cuba necesita petr&#243;leo y ayuda concreta&#8221;';
  assert.equal(
    decodeHtmlEntities(raw),
    'Bregman: “No alcanza con la solidaridad, Cuba necesita petróleo y ayuda concreta”'
  );
});

test('decodeHtmlEntities soporta hex, nombradas en español/francés/portugués, C1 Win-1252 y triple codificación', () => {
  assert.equal(decodeHtmlEntities('&#xA1;Hola&#x21; &#x201C;test&#x201D;'), '¡Hola! “test”');
  assert.equal(decodeHtmlEntities('&amp;amp;#243; &amp;quot;cita&amp;quot;'), 'ó "cita"');
  assert.equal(decodeHtmlEntities('A&nbsp;B &mdash; &laquo;C&raquo; &iexcl;Ya!'), 'A B — «C» ¡Ya!');
  assert.equal(decodeHtmlEntities('&#147;Comillas&#148; &#150; &#151;'), '“Comillas” – —');
  assert.equal(decodeHtmlEntities('S&atilde;o Paulo &agrave; Paris &euro;5'), 'São Paulo à Paris €5');
  assert.equal(decodeHtmlEntities('&#034;responsabilidad fiscal&#034;'), '"responsabilidad fiscal"');
  assert.equal(decodeHtmlEntities('desconocida &noexiste; intacta'), 'desconocida &noexiste; intacta');
});

test('decodeHtmlEntities descarta surrogates aislados y caracteres de control inválidos', () => {
  assert.equal(decodeHtmlEntities('a&#xD800;b&#0;c'), 'abc');
  assert.equal(decodeHtmlEntities(null), '');
  assert.equal(decodeHtmlEntities(undefined), '');
});

test('cleanHtmlText elimina etiquetas HTML (incluso escapadas/anidadas) pero preserva comparaciones < y >', () => {
  const raw = '&lt;p&gt;El reci&#233;n elegido gobierno anunci&#243; &nbsp; medidas.&lt;/p&gt;';
  assert.equal(cleanHtmlText(raw), 'El recién elegido gobierno anunció medidas.');
  assert.equal(cleanHtmlText('<![CDATA[<p>T&#237;tulo</p>]]>'), 'Título');
  assert.equal(cleanHtmlText('Inflación &lt; 2% y tasa &gt; 4%'), 'Inflación < 2% y tasa > 4%');
  assert.equal(cleanHtmlText('<<script>script>alert(1)<</script>/script>'), 'alert(1)');
  assert.equal(cleanHtmlText(''), '');
});

test('sanitizeArticle y sanitizeStoryCluster limpian campos anidados', () => {
  const cleaned = sanitizeArticle({
    title: 'Petroleo &#243; &amp;#237;',
    snippet: '&lt;p&gt;Nota&#160;breve&lt;/p&gt;',
  });
  assert.equal(cleaned.title, 'Petroleo ó í');
  assert.equal(cleaned.snippet, 'Nota breve');

  const cluster = sanitizeStoryCluster({
    neutralHeadline: 'T&#237;tulo &#8220;limpio&#8221;',
    summary: '&lt;p&gt;Resumen&lt;/p&gt;',
    articles: [{ title: 'A &#243; B', snippet: 'C&nbsp;D' }],
  });
  assert.equal(cluster.neutralHeadline, 'Título “limpio”');
  assert.equal(cluster.summary, 'Resumen');
  assert.equal(cluster.articles?.[0].title, 'A ó B');
  assert.equal(cluster.articles?.[0].snippet, 'C D');
});
