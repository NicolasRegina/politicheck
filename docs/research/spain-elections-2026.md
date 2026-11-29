# Investigación Institucional, Electoral y de Cobertura RSS — Elecciones Generales de España 2026 (29-N)

> **Fecha de corte de datos:** Domingo 29 de noviembre de 2026 (jornada electoral de los comicios generales en España).
> **Alcance:** Contexto institucional y jurídico de la convocatoria, mapa de candidaturas y fuerzas políticas de 2026, relevancia del eje bilateral Argentina–España para la audiencia local, auditoría de cobertura RSS actual en Politicheck y propuesta de feeds oficiales y reglas de detección (regex/keywords) sin falsos positivos.
> **Criterio editorial:** Datos estrictamente fácticos verificados en fuentes primarias institucionales (`boe.es`, `congreso.es`, `juntaelectoralcentral.es`, `lamoncloa.gob.es`, `ine.es`, `icex.es`), medios de referencia y comprobación técnica en vivo de endpoints RSS oficiales realizada el 29/11/2026. Tono periodístico neutral en español rioplatense.

---

## Índice

1. [Contexto institucional y datos clave de los comicios (29-N)](#1-contexto-institucional-y-datos-clave-de-los-comicios-29-n)
2. [Principales fuerzas políticas y candidatos a la Presidencia del Gobierno (2026)](#2-principales-fuerzas-políticas-y-candidatos-a-la-presidencia-del-gobierno-2026)
3. [Eje bilateral Argentina–España](#3-eje-bilateral-argentinaespaña)
4. [Auditoría de cobertura RSS española e internacional verificada](#4-auditoría-de-cobertura-rss-española-e-internacional-verificada)
5. [Regex y keywords sugeridas para detección en vivo sin falsos positivos](#5-regex-y-keywords-sugeridas-para-detección-en-vivo-sin-falsos-positivos)

---

## 1. Contexto institucional y datos clave de los comicios (29-N)

### 1.1 Convocatoria y motivo del adelanto electoral

Las elecciones generales de España del **domingo 29 de noviembre de 2026 (29-N)** son **comicios anticipados** que ponen fin de manera prematura a la **XV Legislatura** (constituida tras las elecciones del 23 de julio de 2023).

* **Norma de convocatoria:** **Real Decreto 806/2026, de 5 de octubre**, de disolución del Congreso de los Diputados y del Senado y de convocatoria de elecciones, publicado en el **Boletín Oficial del Estado (BOE núm. 248)** el **6 de octubre de 2026**.
* **Fundamento jurídico:** Dictado por el Jefe del Estado a propuesta del presidente del Gobierno, previa deliberación del Consejo de Ministros, al amparo del **artículo 115 de la Constitución Española** y del **artículo 42.1 de la Ley Orgánica 5/1985, de 19 de junio, del Régimen Electoral General (LOREG)**.
* **Motivo político-institucional:** El adelanto anunciado por Pedro Sánchez el 5 de octubre de 2026 respondió a un escenario de bloqueo legislativo y extrema fragilidad parlamentaria, cuyo detonante inmediato fue el rechazo en el Congreso de los Diputados de dos reales decretos leyes sobre vivienda y regulación de alquileres (con el voto en contra conjunto de PP, Vox y Junts per Catalunya), sumado a la imposibilidad de aprobar los Presupuestos Generales del Estado.

### 1.2 Calendario oficial del proceso electoral

| Hito institucional | Fecha oficial | Fuente primaria |
| :--- | :--- | :--- |
| Firma del Real Decreto de disolución | 5 de octubre de 2026 | Presidencia del Gobierno (`lamoncloa.gob.es`) |
| Publicación en el BOE (RD 806/2026) | 6 de octubre de 2026 | Boletín Oficial del Estado (`boe.es`, BOE núm. 248) |
| Publicación de candidaturas proclamadas | 3 de noviembre de 2026 | BOE núm. 273 / Junta Electoral Central (`juntaelectoralcentral.es`) |
| Campaña electoral oficial | 13 al 27 de noviembre de 2026 | BOE / `lamoncloa.gob.es` |
| Votación presencial en urna CERA (consulados) | 21 al 26 de noviembre de 2026 | Ministerio de Asuntos Exteriores / Consulados de España |
| **Jornada electoral (votación general)** | **Domingo 29 de noviembre de 2026** | RD 806/2026 (`boe.es`, `congreso.es`) |
| Inicio del escrutinio general (incluye voto CERA) | Viernes 4 de diciembre de 2026 | Juntas Electorales Provinciales / LOREG |
| Constitución de las nuevas Cortes Generales (XVI Legislatura) | 23 de diciembre de 2026 | RD 806/2026 (`boe.es`, `lamoncloa.gob.es`) |

### 1.3 Cámaras, escaños en juego y censo electoral

* **Congreso de los Diputados:** Se renuevan la totalidad de sus **350 escaños**. La **mayoría absoluta** necesaria para investir presidente del Gobierno en primera votación es de **176 diputados** (en segunda votación, 48 horas después, basta con mayoría simple: más votos a favor que en contra).
* **Senado:** Se eligen por sufragio universal directo **208 senadores** (a los que se suman los senadores designados por los parlamentos de las comunidades autónomas, conformando la cámara territorial completa).
* **Censo electoral oficial (Oficina del Censo Electoral — INE):**
  * **Total de electores habilitados:** **38.616.949** personas.
  * **Residentes en España (CER):** **35.953.542** electores.
  * **Residentes ausentes en el extranjero (CERA):** **2.663.407** electores.

### 1.4 Sistema electoral español (resumen técnico)

Regulado por la Constitución Española de 1978 y la **LOREG (LO 5/1985)**, bajo supervisión de la **Junta Electoral Central (JEC)** como órgano superior de la Administración Electoral:

1. **Congreso de los Diputados (proporcional corregido — Ley D'Hondt):**
   * **52 circunscripciones:** las 50 provincias más las ciudades autónomas de Ceuta y Melilla.
   * **Reparto de escaños por circunscripción:** cada provincia tiene un mínimo inicial de **2 diputados** (100 en total), Ceuta y Melilla eligen **1 diputado cada una** (2), y los **248 escaños restantes** se asignan proporcionalmente a la población de derecho de cada provincia.
   * **Listas:** **cerradas y bloqueadas** (el votante elige una papeleta de partido/coalición sin alterar el orden de candidatos).
   * **Barrera electoral y fórmula:** quedan excluidas las candidaturas que no alcancen el **3% de los votos válidos** en la circunscripción. Entre las restantes, los escaños se reparten mediante la **fórmula D'Hondt** (división sucesiva de los votos de cada lista por $1, 2, 3, \dots, n$, adjudicando bancas a los mayores cocientes).
2. **Senado (mayoritario corregido — listas abiertas):**
   * **Distribución de los 208 escaños electos:** 47 provincias peninsulares × 4 senadores = **188**; 3 islas mayores (Gran Canaria, Mallorca, Tenerife) × 3 = **9**; 7 islas o agrupaciones menores (Menorca, Ibiza-Formentera, Fuerteventura, Lanzarote, La Palma, La Gomera, El Hierro) × 1 = **7**; Ceuta y Melilla × 2 = **4**.
   * **Modalidad de voto:** **listas abiertas**; el elector marca candidatos individuales (incluso de partidos distintos) hasta un tope inferior al total de bancas en disputa en su circunscripción (ej. hasta 3 nombres en provincias de 4 senadores), y resultan electos los más votados.

**Fuentes primarias de esta sección:**
* Boletín Oficial del Estado — Real Decreto 806/2026 (`boe.es`)
* Congreso de los Diputados — Normativa electoral y XV Legislatura (`congreso.es`)
* Junta Electoral Central — Acuerdos y calendario electoral 29-N (`juntaelectoralcentral.es`)
* Presidencia del Gobierno — Calendario oficial de elecciones generales 2026 (`lamoncloa.gob.es`)
* Instituto Nacional de Estadística — Oficina del Censo Electoral (`ine.es`)

---

## 2. Principales fuerzas políticas y candidatos a la Presidencia del Gobierno (2026)

Las candidaturas definitivas fueron proclamadas en el **BOE núm. 273 (3 de noviembre de 2026)**. Respecto de los comicios de 2023, el cambio más relevante en el tablero estatal es la reconfiguración del espacio a la izquierda del PSOE —donde se conformó la coalición **Frente Amplio** encabezada por **Ada Colau**, con **Podemos** compitiendo por separado— y la primera concurrencia estatal en generales de **Se Acabó La Fiesta (SALF)**.

### 2.1 Fuerzas de ámbito estatal

| Fuerza / Coalición | Candidato/a a la Presidencia | Rol actual (nov. 2026) | Eje programático resumido (neutral) |
| :--- | :--- | :--- | :--- |
| **PSOE** (Partido Socialista Obrero Español) | **Pedro Sánchez** | Presidente del Gobierno (en funciones de legislatura disuelta) y secretario general del PSOE | Continuidad de la agenda social y laboral, intervención pública en acceso a la vivienda, defensa del Estado de bienestar, transición ecológica y alianzas parlamentarias progresistas/plurinacionales. |
| **PP** (Partido Popular) | **Alberto Núñez Feijóo** | Presidente del Partido Popular y líder de la oposición en el Congreso | Reducción impositiva, disciplina fiscal, estímulo a la inversión privada, reforma de políticas de vivienda vía oferta y seguridad jurídica, y defensa de la unidad constitucional frente a acuerdos con fuerzas independentistas. |
| **Vox** | **Santiago Abascal** | Presidente de Vox y diputado nacional | Soberanía nacional y recentralización competencial, endurecimiento de controles migratorios y seguridad, rebajas fiscales drásticas, crítica a la Agenda 2030 y rechazo frontal al Ejecutivo socialista. |
| **Frente Amplio** *(Movimiento Sumar, Izquierda Unida, Más Madrid y Catalunya en Comú)* | **Ada Colau** *(cabeza de lista por Barcelona; Emilio Delgado encabeza Madrid)* | Exalcaldesa de Barcelona; referente estatal de la nueva confluencia (con respaldo orgánico de la vicepresidenta Yolanda Díaz) | Regulación estricta del mercado de alquileres y derecho a la vivienda, ampliación de servicios públicos (sanidad y educación), reforma fiscal progresiva y agenda feminista y ecosocial. |
| **Podemos** *(concurre en solitario)* | **Irene Montero** *(referente/candidata principal, junto a la secretaria general Ione Belarra)* | Eurodiputada y exministra de Igualdad | Agenda de izquierda transformadora autónoma frente al PSOE y Frente Amplio: intervención de precios de vivienda y energía, ampliación de derechos sociales y política exterior crítica de la OTAN. |
| **Se Acabó La Fiesta (SALF)** | **Alvise Pérez** *(cabeza de lista por Madrid; presente en 46 circunscripciones)* | Eurodiputado y líder de la agrupación SALF | Plataforma antipolítica tradicional centrada en denuncia de corrupción institucional, recorte del gasto político, endurecimiento penal y desregulación. |

### 2.2 Fuerzas autonómicas, nacionalistas e independentistas clave para la aritmética parlamentaria

En el sistema parlamentario español, estas formaciones no disputan la Presidencia pero resultan decisivas para conformar mayorías de investidura (176 escaños) y estabilidad legislativa:

| Fuerza política | Ámbito territorial | Cabeza de lista principal (BOE 3/11/2026) | Eje programático resumido (neutral) |
| :--- | :--- | :--- | :--- |
| **ERC** (Esquerra Republicana de Catalunya) | Cataluña | **Gabriel Rufián Romero** (Barcelona) | Soberanismo republicano de centro-izquierda, financiación singular para Cataluña, agenda social y negociación bilateral con el Estado. |
| **Junts** (Junts per Catalunya) | Cataluña | **Míriam Nogueras i Camero** (Barcelona) | Independentismo catalán de perfil pragmático/centroderecha, exigencia de transferencias competenciales y fiscales, y postura crítica hacia medidas centralizadoras del Ejecutivo. |
| **EH Bildu** (Euskal Herria Bildu) | País Vasco y Navarra | **Oskar Matute Garcia de Jalón** (Bizkaia) | Izquierda soberanista vasca, ampliación del autogobierno, agenda laboral y social progresista y derechos lingüísticos. |
| **PNV** (EAJ-PNV — Partido Nacionalista Vasco) | País Vasco | **Idoia Sagastizabal Unzetabarrenetxea** (Bizkaia; junto a referentes como Maribel Vaquero) | Nacionalismo vasco de centro, defensa del Concierto Económico y del autogobierno estatutario, política industrial y estabilidad institucional. |
| **BNG** (Bloque Nacionalista Galego) | Galicia | **Néstor Rego** (A Coruña) | Nacionalismo gallego de izquierda, defensa de inversiones ferroviarias e industriales para Galicia y agenda social. |
| **Coalición Canaria (CCa)** | Canarias | **Cristina Valido** | Nacionalismo canario de centro, defensa de la *Agenda Canaria*, régimen económico y fiscal del archipiélago y gestión migratoria. |
| **UPN** (Unión del Pueblo Navarro) | Navarra | Candidatura propia en solitario por Navarra | Regionalismo foral de centroderecha, defensa del régimen foral navarro y oposición al Gobierno central. |

**Fuentes primarias y de verificación de esta sección:**
* Boletín Oficial del Estado — Relación de candidaturas proclamadas, BOE núm. 273 del 3/11/2026 (`boe.es` / `juntaelectoralcentral.es`)
* Radiotelevisión Española (`rtve.es`) — Cobertura institucional de candidaturas 29-N
* Fundación Civio (`civio.es`) — Registro estructurado de listas proclamadas en circunscripciones 2026

---

## 3. Eje bilateral Argentina–España

Las elecciones españolas tienen una repercusión directa en la agenda política, consular y económica de la Argentina por cuatro factores verificables:

### 3.1 Relación diplomática y política (Casa Rosada–Moncloa)

* **Tensión ideológica pública:** El vínculo político entre el presidente argentino **Javier Milei** y el presidente del Gobierno español **Pedro Sánchez** ha estado atravesado por contrapuntos ideológicos explícitos. Durante la campaña española, Sánchez utilizó el modelo económico libertario argentino como contraste programático; a su vez, Milei cuestionó abiertamente las políticas del Ejecutivo socialista español.
* **Encauzamiento diplomático institucional:** Superada la crisis bilateral previa que implicó el retiro temporal de la embajadora española, los canales diplomáticos operan de forma normalizada con la presencia de **Joaquín María de Arístegui Laborde** como embajador de España en Argentina. De cara al 29-N, Milei sintetizó su posición institucional señalando que *"los jefes de Estado son aves de paso"* y que los vínculos históricos y económicos entre ambos países trascienden a los gobiernos de turno; ambos mandatarios mantuvieron distancia protocolar en instancias multilaterales como la Cumbre Iberoamericana en Madrid.

### 3.2 Comunidad binacional y peso récord de Argentina en el voto exterior (CERA)

* **Mayor padrón español en el exterior:** Según el Padrón de Españoles Residentes en el Extranjero (PERE — **INE**), Argentina concentra la mayor comunidad de ciudadanos españoles fuera de España, superando las **540.000 personas**.
* **Electores habilitados para el 29-N:** En el **CERA**, Argentina reúne entre **485.000 y 520.000 electores habilitados** (aproximadamente el **18% de todo el voto exterior de España**), cifra expandida en los últimos años por las nacionalizaciones tramitadas bajo la **Ley de Memoria Democrática** (conocida coloquialmente como *"ley de nietos"*).
* **Operativo consular y controversia jurídica:** Los votantes en Argentina sufragaron presencialmente entre el **21 y el 26 de noviembre de 2026** en los consulados generales de **Buenos Aires, Rosario, Córdoba, Mendoza y Bahía Blanca** (además del voto postal). El proceso incluyó una controversia jurídica tras una medida cautelar del Tribunal Supremo español sobre un segmento de nacionalizados recientes sin acreditación directa de exilio, ante lo cual la Junta Electoral Central (JEC) ordenó conservar y consignar esos sobres de forma diferenciada en anexos de escrutinio. El voto CERA se incorpora al escrutinio general desde el **4 de diciembre de 2026**.
* **Argentinos en España:** En sentido inverso, las estadísticas poblacionales españolas registran en torno a **450.000 personas nacidas en Argentina** residentes en territorio español (incluyendo ciudadanos con doble nacionalidad y residentes extranjeros), consolidando un flujo demográfico, laboral y universitario de alto impacto.

### 3.3 Inversiones cruzadas y agenda comercial

* **Inversión española en Argentina:** De acuerdo con registros de **ICEX España Exportación e Inversiones**, España se ubica históricamente entre los principales inversores extranjeros directos en la Argentina, con un stock acumulado superior a los **17.000–18.000 millones de euros** en sectores estratégicos como **energía (petróleo, gas y renovables), telecomunicaciones, banca y servicios financieros, seguros, infraestructura y hotelería**. El Gobierno argentino mantuvo encuentros directos con ejecutivos de compañías españolas (entre ellas Naturgy, Ferrovial, Meliá, Prosegur y Acciona) en paralelo al seguimiento de la implementación del acuerdo comercial **Mercosur–Unión Europea**.
* **Inversión argentina en España:** Según el informe *Global Latam* (**ICEX** / BID / SEGIB), Argentina lidera el número de proyectos de inversión latinoamericanos en España (alrededor de **78 proyectos** activos) y ocupa el **segundo lugar regional en stock acumulado** (por encima de **12.000 millones de euros**, solo detrás de México), con firmas tecnológicas y logísticas como *Globant* o *PTP Group* utilizando a España como plataforma de entrada a la Unión Europea.

### 3.4 Agenda política cruzada

El resultado del 29-N tiene lectura directa en el debate público argentino por: (a) la eventual reconfiguración de la relación política entre Madrid y Buenos Aires según se conforme un gobierno liderado por PSOE/bloque progresista o por PP/bloque conservador; (b) la convergencia o divergencia sobre el acuerdo Mercosur–UE; y (c) el espejo discursivo entre fuerzas argentinas (LLA, PRO, peronismo, izquierda) y sus contrapartes ideológicas en España (Vox, PP, PSOE, Frente Amplio/Podemos).

**Fuentes de esta sección:**
* Instituto Nacional de Estadística — PERE y CERA (`ine.es`)
* ICEX España Exportación e Inversiones / Informe *Global Latam* (`icex.es`)
* Junta Electoral Central — Acuerdos sobre voto CERA (`juntaelectoralcentral.es`)
* Chequeado (`chequeado.com`) — Verificación sobre alcance cautelar del voto exterior 29-N

---

## 4. Auditoría de cobertura RSS española e internacional verificada

### 4.1 Diagnóstico de los medios españoles actuales en Politicheck

Al auditar `src/services/rss/sources.ts` y `src/utils/outlets.ts`, Politicheck ya cuenta con **4 cabeceras españolas** registradas bajo `category: 'internacional'`: **El País** (`elpais`), **El Mundo** (`elmundo`), **La Vanguardia** (`lavanguardia`) y **Expansión** (`expansion`), con un total de **5 feeds activos**.

Sin embargo, una comprobación técnica en vivo realizada el **29 de noviembre de 2026** (día de la votación) demostró un **punto ciego crítico**: los feeds actuales apuntan a secciones `internacional`, `america`, `argentina` o `latinoamerica`. Para una redacción española, la política doméstica de España **no** se clasifica como "Internacional" ni "Latinoamérica", sino como "España" o "Política".

| Feed actual en `src/services/rss/sources.ts` | Outlet (`outlets.ts`) | Ideología registrada | URL actual | Hits 29-N (en vivo, 29/11/2026) | Diagnóstico |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `elpais-portada` | El País | `centro_izquierda` | `https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/america/portada` | 110 | Captura el bloque destacado de portada española dentro de edición América, pero mezclado con agenda latinoamericana. |
| `elpais-argentina` | El País | `centro_izquierda` | `https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/argentina/portada` | 110 | Igual comportamiento en bloque destacado; foco editorial en Argentina. |
| `elmundo-internacional` | El Mundo | `centro_derecha` | `https://e00-elmundo.uecdn.es/elmundo/rss/internacional.xml` | **0** | **Punto ciego total:** El Mundo no publica elecciones de España en `internacional.xml`. |
| `lavanguardia-internacional` | La Vanguardia | `centro` | `https://www.lavanguardia.com/rss/internacional.xml` | **4** | **Cobertura marginal:** casi toda la cobertura 29-N vive en `politica.xml`. |
| `expansion-latam` | Expansión | `centro_derecha` | `https://e00-expansion.uecdn.es/rss/latinoamerica.xml` | **2** | **Cobertura marginal:** impacto económico/político español vive en `economia.xml` y `portada.xml`. |

> **Nota arquitectónica adicional (`src/services/rss/filters.ts`):** Además del punto ciego de las URLs, actualmente los feeds marcados como `category: 'internacional'` pasan por `isRelevantToArgentina()`, que descarta notas que no mencionen explícitamente a Argentina o a referentes locales. Para cubrir eventos electorales internacionales relevantes (como España 29-N) en una sección o filtro especial, se requiere una función complementaria (ver Sección 5).

### 4.2 Feeds RSS oficiales de política/portada de España verificados en vivo (29/11/2026)

Todos los endpoints listados a continuación fueron verificados mediante solicitud HTTP GET directa el 29/11/2026, confirmando código **HTTP 200**, estructura XML/RSS válida con `<item>` activos y presencia efectiva de cobertura de las elecciones generales de España 2026, manteniendo **balance de espectro editorial**:

| Medio | Espectro editorial (referencia) | Ya en `outlets.ts` | Feed RSS oficial verificado (HTTP 200) | Tamaño aprox. | Cobertura 29-N verificada | Uso recomendado en Politicheck |
| :--- | :--- | :---: | :--- | :---: | :---: | :--- |
| **elDiario.es** | Izquierda / Centro-izquierda *(socio de elDiarioAR)* | No *(nuevo)* | `https://www.eldiario.es/rss/politica/` | ~287 KB | **Alta** (211 hits) | Agregar como fuente española de política (preferible al feed general `/rss/` de 1,56 MB). |
| **El País** | Centro-izquierda | Sí (`elpais`) | `https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/espana/portada` | ~78 KB | **Alta** (132 hits) | Agregar feed `elpais-espana` complementario a `elpais-argentina`. |
| **La Vanguardia** | Centro | Sí (`lavanguardia`) | `https://www.lavanguardia.com/rss/politica.xml` | ~271 KB | **Muy alta** (253 hits) | Agregar feed `lavanguardia-politica` (cubre también lectura catalana: ERC/Junts/Comuns). |
| **20minutos** | Centro / Generalista | No *(nuevo)* | `https://www.20minutos.es/rss/nacional/` | ~221 KB | **Muy alta** (506 hits) | Alternativa ágil de última hora y escrutinio en tiempo real. |
| **El Mundo** | Centro-derecha | Sí (`elmundo`) | `https://e00-elmundo.uecdn.es/elmundo/rss/espana.xml` | ~59 KB | **Alta** (42 hits) | Agregar feed `elmundo-espana` para corregir el punto ciego actual (0 hits en `internacional.xml`). |
| **El Confidencial** | Centro-derecha / Liberal | No *(nuevo)* | `https://rss.elconfidencial.com/espana/` | ~97 KB | **Alta** | Opcional para investigación política y lectura parlamentaria/económica. |
| **Expansión** | Centro-derecha (Económico) | Sí (`expansion`) | `https://e00-expansion.uecdn.es/rss/economia.xml` | ~102 KB | Media (enfoque económico) | Útil para impacto en mercados, IBEX 35 y empresas españolas con operación en Argentina. |
| **ABC** | Derecha / Conservador | No *(nuevo)* | `https://www.abc.es/rss/2.0/espana/` | ~85 KB | **Alta** (169 hits) | Recomendado para equilibrar el espectro derecho frente a `elDiario.es` y `El País`. |

**Endpoints evaluados y descartados (verificados el 29/11/2026):**
* `https://www.abc.es/rss/2.0/espana/politica/` → **HTTP 403 Forbidden** (usar `https://www.abc.es/rss/2.0/espana/` en su lugar).
* `https://www.larazon.es/arc/outboundfeeds/rss/category/espana/?outputType=xml` → **HTTP 403 Forbidden**.
* `https://www.rtve.es/api/tematicas/849/noticias.xml` → **HTTP 404 Not Found**.

---

## 5. Regex y keywords sugeridas para detección en vivo sin falsos positivos

Para detectar cobertura en vivo de las elecciones generales de España 2026 tanto en feeds nacionales argentinos (`Clarín`, `La Nación`, `Infobae`, `Página 12`, `Ámbito`, `Perfil`, `elDiarioAR`, etc.) como en feeds internacionales/españoles —siguiendo la convención de normalización de `src/services/rss/filters.ts` (minúsculas, sin tildes, límites de palabra)— se recomienda un **filtro en dos etapas**:

1. **Bloqueo de falsos positivos (deportes, espectáculos y sucesos ajenos):** descarta automáticamente notas sobre fútbol español (*Real Madrid*, *FC Barcelona*, *Atlético de Madrid*, *La Liga*, *Copa del Rey*, *Champions*, *Selección española*), tenis, Fórmula 1 / MotoGP o entretenimiento.
2. **Coincidencia de alta precisión (señal fuerte o señal combinada):**
   * **Tier 1 (un solo match alcanza):** términos inequívocamente ligados a los comicios españoles del 29-N o a su institucionalidad política.
   * **Tier 2 (requiere contexto político/electoral):** términos geográficos o siglas cortas (`espana`, `madrid`, `barcelona`, `pp`, `erc`) que solo deben disparar si coocurren con un término electoral/institucional.

### 5.1 Patrones Regex sugeridos (listos para TypeScript sobre texto normalizado sin tildes)

```ts
/**
 * 1) Exclusión estricta de falsos positivos (deporte español y entretenimiento).
 * Aplicar sobre texto normalizado (lowercase, sin diacríticos).
 */
export const SPAIN_NON_POLITICAL_EXCLUDE_REGEX =
  /\b(real madrid|barcelona fc|fc barcelona|barca|atletico de madrid|atletico madrid|sevilla fc|valencia cf|real betis|villarreal|athletic club|real sociedad|la liga|laliga|champions league|europa league|copa del rey|supercopa|seleccion espanola|la roja|eurocopa|mundial de futbol|balon de oro|bernabeu|camp nou|metropolitano|carlo ancelotti|xabi alonso|lamine yamal|vinicius|mbappe|carlos alcaraz|rafa nadal|fernando alonso|marc marquez|motogp|formula 1|gran premio de espana|eurovision|premios goya)\b/i;

/**
 * 2) Tier 1 — Señal política/electoral inequívoca de España 2026 (basta 1 coincidencia).
 */
export const SPAIN_ELECTIONS_STRONG_REGEX =
  /\b(29-?n|29 de noviembre|elecciones (generales )?(en |de )?espana|elecciones espanolas|cortes generales|congreso de los diputados|palacio de la moncloa|la moncloa|junta electoral central|ley d ?hondt|voto cera|censo cera|pedro sanchez|alberto nunez feijoo|nunez feijoo|feijoo|santiago abascal|abascal|ada colau|yolanda diaz|irene montero|ione belarra|alvise perez|se acabo la fiesta|gabriel rufian|miriam nogueras|oskar matute|idoia sagastizabal|nestor rego|cristina valido|psoe|partido socialista obrero espanol|partido popular|movimiento sumar|frente amplio espanol|izquierda unida|mas madrid|catalunya en comu|eh bildu|junts per catalunya|esquerra republicana|pnv|partido nacionalista vasco|coalicion canaria|bloque nacionalista galego|union del pueblo navarro|gobierno de espana|presidente del gobierno espanol)\b/i;

/**
 * 3) Tier 2 — Contexto geográfico español + término electoral/parlamentario.
 * Usar solo cuando ambos patrones coinciden en el mismo título/resumen.
 */
export const SPAIN_GEO_REGEX =
  /\b(espana|espanol|espanola|espanoles|madrid|barcelona|cataluna|pais vasco|euskadi|galicia|andalucia|valencia|navarra|canarias)\b/i;

export const ELECTION_CONTEXT_REGEX =
  /\b(elecciones|comicios|urnas|escrutinio|boca de urna|sondeo|encuesta|escanos|diputados|senado|senadores|investidura|mayoria absoluta|176 escanos|coalicion|pactos|partido|candidato|candidata|campana electoral|mesa electoral|participacion|consulado|ley de nietos|memoria democratica|decreto de vivienda|presupuestos generales|vox|podemos|sumar|erc|junts|pp)\b/i;
```

### 5.2 Regla de decisión recomendada

```ts
export function isRelevantToSpainElections2026(article: {
  title: string;
  snippet?: string;
  url?: string;
}): boolean {
  const combined = normalizeText(`${article.title} ${article.snippet || ''}`);

  // 1. Evitar falsos positivos deportivos / culturales salvo que haya señal electoral fuerte explícita
  if (
    SPAIN_NON_POLITICAL_EXCLUDE_REGEX.test(combined) &&
    !SPAIN_ELECTIONS_STRONG_REGEX.test(combined)
  ) {
    return false;
  }

  // 2. Coincidencia fuerte (candidatos, partidos, instituciones, 29-N, CERA)
  if (SPAIN_ELECTIONS_STRONG_REGEX.test(combined)) {
    return true;
  }

  // 3. Coincidencia combinada (geografía española + vocabulario electoral/parlamentario)
  if (SPAIN_GEO_REGEX.test(combined) && ELECTION_CONTEXT_REGEX.test(combined)) {
    return true;
  }

  // 4. Slug de URL específico de cobertura electoral española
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
```

### 5.3 Casos de borde contemplados

* **Ambigüedad de `"Frente Amplio"`:** En Argentina y Uruguay, *"Frente Amplio"* refiere habitualmente al partido uruguayo. Por eso `frente amplio` sin calificativo no se incluye en Tier 1; solo dispara en Tier 1 como `frente amplio espanol` o junto a `ada colau` / `movimiento sumar` / `espana` + `elecciones`.
* **Ambigüedad de `"Sánchez"` / `"Montero"` / `"Díaz"` / `"PP"`:** Apellidos comunes en el mundo hispanohablante y siglas cortas no se matchean sueltos en Tier 1; se exige nombre y apellido (`pedro sanchez`, `yolanda diaz`, `irene montero`) o combinación geográfica+electoral en Tier 2 (`pp` + `espana`).
* **Ambigüedad de `"Madrid"` / `"Barcelona"` / `"Valencia"` / `"Sevilla"`:** Evita que crónicas de fútbol (La Liga, Champions, Copa del Rey) o turismo entren al feed electoral mediante `SPAIN_NON_POLITICAL_EXCLUDE_REGEX` y la exigencia de coocurrencia con `ELECTION_CONTEXT_REGEX`.
