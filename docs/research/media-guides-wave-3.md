# Dossier de Investigación Primaria — Guías de Medios (Ola 3)

> **Proyecto:** Politicheck (Argentina)  
> **Fecha de verificación:** Diciembre de 2026  
> **Alcance:** Investigación documental de fuentes primarias y de alta confianza para las 2 guías finales de `/guias` (`src/data/guias.ts`), completando el **100% de cobertura sobre las 15 redacciones nacionales** monitoreadas en `src/utils/outlets.ts`.  
> **Tono y vocabulario de dominio:** Neutral, cívico, no partidario y basado en evidencia verificable, conforme a [CONTEXT.md](../../CONTEXT.md), [ADR-0008](../adr/0008-editorial-neutrality.md) y [src/utils/outlets.ts](../../src/utils/outlets.ts).

---

## Índice de Guías (Ola 3)

1. **La Izquierda Diario** — Slug: `quien-es-el-dueno-de-la-izquierda-diario`
2. **El Economista** — Slug: `quien-es-el-dueno-de-el-economista`
3. **Recomendaciones de actualización para `src/utils/outlets.ts`**

---

## 1. La Izquierda Diario

- **Slug propuesto:** `quien-es-el-dueno-de-la-izquierda-diario`
- **Categoría (`GuiaCategory`):** `propiedad` (`Estructura de Propiedad`)
- **Medio monitoreado en Politicheck:** `izquierdadiario` (La Izquierda Diario)

### 1.1 Estructura legal, conducción y pertenencia política (verificado a dic. 2026)
- **Titular legal / Razón social:** En su pie de página institucional y términos legales, *La Izquierda Diario* identifica como entidad propietaria y editora en Argentina a **Nuevas Noticias Cooperativa de Trabajo Limitada** (*Nuevas Noticias Coop. de Trab. Ltda.*):
  - **CUIT:** `30-71465477-9`
  - **Matrícula INAES:** `53822`
  - **Domicilio legal declarado:** Coronel Martín Thompson 507, Ciudad Autónoma de Buenos Aires (CABA).
- **Impulso partidario e internacional:** A diferencia de los medios comerciales o de las cooperativas independientes sin afiliación partidaria, *La Izquierda Diario* declara explícitamente su pertenencia política:
  - En **Argentina**, es una iniciativa impulsada por el **Partido de los Trabajadores Socialistas (PTS)**, fuerza integrante del *Frente de Izquierda y de Trabajadores - Unidad (FIT-U)* (con referentes parlamentarios nacionales como Myriam Bregman y Nicolás del Caño).
  - A escala global, forma parte de la **Red Internacional de Diarios**, impulsada por las organizaciones agrupadas en la **Corriente Revolución Permanente - Cuarta Internacional (CRP-CI)** (denominada anteriormente *Fracción Trotskista - Cuarta Internacional*, FT-CI).
- **Dirección y equipo editorial:** La dirección de la edición argentina está a cargo del periodista y escritor **Fernando Rosso** (quien además conduce el ciclo radial *El Círculo Rojo*). La redacción se estructura en secciones temáticas (política, economía, mundo obrero, internacional, géneros y sexualidades, juventud y ediciones provinciales) integradas por periodistas, docentes, investigadores, fotógrafos militantes (*Enfoque Rojo*) y corresponsales sindicales y estudiantiles.

### 1.2 Historia, hitos y red internacional (2014–2026)

| Año / Período | Hito institucional y editorial |
| --- | --- |
| **16 de sept. de 2014** | Publicación de la **primera edición digital** de *La Izquierda Diario* en Argentina, impulsada por el PTS con el objetivo de construir un portal diario nativo digital con agenda propia frente a los medios masivos. |
| **2015–2020** | **Expansión de la Red Internacional de Diarios:** Replicación del formato en más de una decena de países y **7 idiomas** (español, inglés, portugués, francés, alemán, italiano y catalán), incluyendo *Esquerda Diário* (Brasil, MRT), *Left Voice* (Estados Unidos), *Révolution Permanente* (Francia), *Klasse Gegen Klasse* (Alemania), *La Voce delle Lotte* (Italia), además de ediciones en Chile (PTR), México (MTS), Estado Español (CRT), Uruguay, Bolivia, Venezuela, Perú y Costa Rica. |
| **2020–2023** | Consolidación del ecosistema multimedia y teórico en articulación con la revista **Ideas de Izquierda**, la editorial **Ediciones IPS** (*Instituto del Pensamiento Socialista*), radio (*El Círculo Rojo*) y campus virtual. |
| **Septiembre de 2024** | **10.° aniversario** del portal en Argentina y consolidación de su plataforma de streaming y YouTube (**La Izquierda Diario+ / LID+**), con programación propia (*Contrapunto Editorial*, *Al Hueso*, *Adoctrinadxs*) y transmisiones en vivo de conflictos laborales y debates parlamentarios. |
| **2025–2026** | Continuidad operativa bajo **Nuevas Noticias Coop. de Trab. Ltda.** y la dirección de Fernando Rosso, superando los 12 años de publicación ininterrumpida en septiembre de 2026 dentro de la red internacional CRP-CI. |

### 1.3 Modelo de negocio, financiamiento y pauta oficial
- **Principio de independencia respecto del Estado y corporaciones:** *La Izquierda Diario* sostiene como política editorial explícita **no recibir pauta oficial estatal ni financiamiento de grandes grupos empresarios o patronales**. Todo el contenido del portal permanece de **acceso abierto y sin muro de pago (paywall)**.
- **Fuentes de sostenimiento declaradas:**
  1. **Aportes militantes y partidarios:** Sostenimiento directo por parte de militantes y simpatizantes del PTS, incluyendo la contribución de parte de las dietas de diputados y legisladores del espacio (en línea con la política partidaria del PTS de equiparar sus ingresos personales al salario docente/trabajador y destinar el excedente a campañas, fondos de lucha y prensa partidaria).
  2. **Comunidad La Izquierda Diario:** Esquema de aportes voluntarios mensuales o contribuciones únicas de lectores y suscriptores para sostener la infraestructura técnica y audiovisual.
  3. **Campañas financieras periódicas:** Colectas públicas nacionales e internacionales lanzadas ante coberturas especiales o inversiones de infraestructura digital/streaming.
  4. **Ecosistema editorial asociado:** Venta de libros y publicaciones teóricas vinculadas a *Ediciones IPS* e *Ideas de Izquierda*.
- **Pauta oficial (verificación 2024–2026):** En consonancia con su declaración institucional, *Nuevas Noticias Coop. de Trab. Ltda.* / *La Izquierda Diario* no figura en los relevamientos públicos de pauta oficial nacional ni en el ranking de beneficiarios de la pauta bonaerense de 2025 publicado por *Chequeado* en febrero de 2026.

### 1.4 Perfil editorial, ideología y auditorías externas
Según el registro vigente en Politicheck (`src/utils/outlets.ts`):
- **Sesgo Editorial de Base:** `oposicion` | **Ideología:** `izquierda` | **Calidad Factual:** `alta` | **Financiamiento:** `sindical_partidario`.
- **Encuadre habitual:** Periodismo abiertamente militante de orientación socialista, marxista-trotskista, feminista e internacionalista. Prioriza la cobertura de conflictos sindicales, despidos, paritarias, derechos humanos, movimiento estudiantil y crítica estructural al capitalismo, al FMI y tanto a gobiernos de derecha como al peronismo.
- **Auditorías externas (MOM, MBFC, FOPEA, Chequeado):**
  - **Media Ownership Monitor (MOM / RSF):** No integra la muestra principal de grandes conglomerados comerciales analizados por MOM Argentina, debido a su naturaleza de medio partidario/cooperativo de nicho político y no de grupo económico diversificado.
  - **Media Bias/Fact Check (MBFC):** *La Izquierda Diario* (Argentina) **no cuenta con ficha propia** en MBFC. Sin embargo, su publicación hermana en inglés en Estados Unidos (**Left Voice**, parte de la misma red CRP-CI) sí posee evaluación en MBFC: **Bias: Left** y **Factual Reporting: Mixed** (atribuida por MBFC a su fuerte encuadre ideológico, selección editorial militante y menor transparencia societaria en el sitio estadounidense). Por rigor metodológico, Politicheck distingue ambas ediciones y no traslada automáticamente la calificación de *Left Voice* al portal argentino, donde la pertenencia partidaria y cooperativa está declarada públicamente.
  - **Chequeado / FOPEA:** No registra informes de campañas sistemáticas de desinformación en *Chequeado*, aunque su condición de órgano de prensa políticamente alineado implica una selección agenda-setting explícitamente orientada a la perspectiva del PTS/FIT-U.

### 1.5 Blueprint editorial y SEO (`GuiaArticle`)
- **Meta Title sugerido:** `Quién es el dueño de La Izquierda Diario: PTS, cooperativa editora y financiamiento`
- **Target Snippet:** `La Izquierda Diario es editado legalmente en Argentina por Nuevas Noticias Coop. de Trab. Ltda. (CUIT 30-71465477-9) y es impulsado políticamente por el Partido de los Trabajadores Socialistas (PTS), dentro de la Red Internacional de Diarios de la CRP-CI. Dirigido por Fernando Rosso, se financia con aportes militantes y de lectores, sin pauta oficial.`
- **Preguntas frecuentes sugeridas (FAQ):**
  1. *¿Quién es el dueño legal y político de La Izquierda Diario?*
  2. *¿Qué relación tiene La Izquierda Diario con el PTS y el Frente de Izquierda?*
  3. *¿Cómo se financia La Izquierda Diario y recibe pauta oficial?*
  4. *¿Qué es la Red Internacional de Diarios y en cuántos idiomas publica?*
  5. *¿Tiene La Izquierda Diario evaluación en Media Bias/Fact Check o MOM Argentina?*

### 1.6 Fuentes primarias y de alta confianza (Guía 1)
1. **La Izquierda Diario — Quiénes somos, Red Internacional, Comunidad y Términos y Condiciones (`Nuevas Noticias Coop. de Trab. Ltda.`):** https://www.laizquierdadiario.com/ y https://www.laizquierdadiario.com/Red-Internacional
2. **Registro de entidades de la economía social / padrón INAES (`Nuevas Noticias Coop. de Trab. Ltda.`, Matrícula 53822, CUIT 30-71465477-9):** https://essapp.coop/
3. **La Izquierda Diario — Cobertura del 10.° aniversario (septiembre de 2024) y programación audiovisual LID+ / Ediciones IPS:** https://www.laizquierdadiario.com/ y https://www.youtube.com/@LaIzquierdaDiario
4. **Media Bias/Fact Check (MBFC)** — ficha de la edición hermana estadounidense *Left Voice* (referencia comparada de red internacional): https://mediabiasfactcheck.com/left-voice/
5. **Revista Anfibia / Diario Publicable**, crónicas y perfiles periodísticos sobre la redacción de *La Izquierda Diario*, la dirección de Fernando Rosso y el esquema de aportes del PTS: https://www.revistaanfibia.com/ y https://www.diariopublicable.com/

---

## 2. El Economista

- **Slug propuesto:** `quien-es-el-dueno-de-el-economista`
- **Categoría (`GuiaCategory`):** `propiedad` (`Estructura de Propiedad`)
- **Medio monitoreado en Politicheck:** `eleconomista` (El Economista)

### 2.1 Estructura societaria, propiedad familiar y dirección actual (verificado a dic. 2026)
- **Razón social y datos registrales:** *El Economista* es editado y propiedad de **Esecom S.A.**:
  - **CUIT:** `30-70774909-8` (verificado en registros del Boletín Oficial de la República Argentina).
  - **Domicilio legal / redacción:** Paraguay 776, Ciudad Autónoma de Buenos Aires (CABA).
  - **Registro Nacional de la Propiedad Intelectual (RNPI):** Nº `66640933`.
- **Propiedad 100% familiar e independiente:** El **100% del paquete accionario de Esecom S.A.** pertenece históricamente a integrantes de la **familia Radonjic**. A diferencia de competidores económicos locales integrados a grandes conglomerados extraperiodísticos (como *Ámbito Financiero* en el Grupo Indalo, *El Cronista* en el Grupo América o *BAE Negocios* en el Grupo Olmos), *El Economista* se mantiene como una **empresa periodística familiar independiente**, sin participación en negocios de obra pública, telecomunicaciones o finanzas.
- **Sucesión directiva y transición en 2026:**
  - El **12 de febrero de 2026** falleció a los 71 años **Juan "Boni" Radonjic**, histórico director y editor del diario desde 1987/2001 (y exdiputado nacional de la UCR en 1983–1985 y exsecretario de Información Pública y del Interior durante el gobierno de Raúl Alfonsín).
  - La conducción periodística y legal está actualmente a cargo de su hijo, **Alejandro Radonjic**, quien se desempeña como **Director Periodístico y Director Responsable**, representando la tercera generación de la familia Radonjic (y cuarta contando al fundador Milan Stojadinović) al frente de la publicación.

### 2.2 Historia y cronología de hitos (1951–2026 — 75 años)

| Año / Fecha | Hito histórico e institucional |
| --- | --- |
| **30 de junio de 1951** | **Fundación en Buenos Aires** por **Milan Stojadinović**, economista e inmigrante yugoslavo que había ejercido como Ministro de Finanzas, Canciller y Primer Ministro del Reino de Yugoslavia. Nace como semanario especializado en economía y finanzas. |
| **1961** | Tras el fallecimiento de Stojadinović, asume la dirección su yerno, **Dusan Radonjic**, consolidando el perfil técnico del semanario durante las décadas siguientes. |
| **1987 / 2001** | **Juan "Boni" Radonjic** asume como director periodístico (1987) y luego como editor y director general (2001), fortaleciendo la agenda política, macroeconómica y federal del medio. |
| **Marzo de 2016** | **Salto a edición diaria:** Tras 65 años como semanario, *El Economista* pasa a publicarse de **lunes a viernes**, en paralelo con la aceleración de su transformación digital (`eleconomista.com.ar`). |
| **2020–2025** | Reconversión hacia modelo multiplataforma: lanzamiento de **El Economista Digital** (suscripciones con acceso a archivo histórico), newsletters temáticos, contenidos audiovisuales e integración a **Google News Showcase**. |
| **12 de febrero de 2026** | **Fallecimiento de Juan "Boni" Radonjic** a los 71 años; ADEPA y referentes del arco político y periodístico destacan su trayectoria. Continúa al frente **Alejandro Radonjic** como Director Periodístico y Responsable. |
| **30 de junio de 2026** | **75.° aniversario** de publicación ininterrumpida en la Argentina. |

### 2.3 Modelo de negocio, financiamiento y pauta oficial
- **Esquema multiplataforma B2B y de suscripciones:**
  1. **Suscripciones digitales (*El Economista Digital*):** Planes mensuales y anuales que otorgan acceso a la edición diaria en formato digital y a la colección histórica del periódico, orientados a ejecutivos, economistas, PyMEs, inversores y decisores públicos.
  2. **Publicidad comercial y marketing de contenidos (B2B):** Comercialización de formatos digitales de alto impacto (*billboards*, *interstitials*, *home events*, videos), suplementos sectoriales y artículos promocionados (*branded content*) enfocados en banca, mercados, agroindustria, energía y tecnología.
  3. **Acuerdos de distribución digital:** Participación en **Google News Showcase** y fidelización de audiencia profesional mediante newsletters especializados.
  4. **Edición impresa y presencia audiovisual:** Mantiene su impronta de diario económico de lunes a viernes y formatos de difusión audiovisual/redes.
- **Pauta oficial (contexto 2024–2026):** Como ocurre con la prensa gráfica y digital económica argentina, el sector atravesó la suspensión de la pauta del Estado Nacional desde 2024. *Esecom S.A.* no figura entre los grandes conglomerados receptores en el informe de *Chequeado* (febrero de 2026) sobre los principales beneficiarios de la pauta de la Provincia de Buenos Aires en 2025; su sustentabilidad descansa principalmente en su escala acotada de estructura, pauta privada B2B, acuerdos digitales y suscripciones.

### 2.4 Perfil editorial, ideología y auditorías externas
Según el registro vigente en Politicheck (`src/utils/outlets.ts`):
- **Sesgo Editorial de Base:** `centro_datos` | **Ideología:** `centro` | **Calidad Factual:** `muy_alta` | **Financiamiento:** `privado_corporativo`.
- **Encuadre habitual:** Periodismo económico y político de tono técnico, sobrio y analítico. Publica con regularidad columnas de economistas, consultores privados, analistas políticos y académicos de distintas escuelas (desde ortodoxia fiscal hasta enfoques desarrollistas o institucionalistas), con seguimiento detallado de indicadores del INDEC, BCRA, comercio exterior, mercados financieros y metas con organismos internacionales.
- **Auditorías externas e inserción institucional:**
  - **ADEPA:** *El Economista* es medio socio de la **Asociación de Entidades Periodísticas Argentinas (ADEPA)**, entidad que destacó institucionalmente la trayectoria de la publicación y de Juan Radonjic en febrero de 2026.
  - **Media Ownership Monitor (MOM / RSF):** No figura entre los grupos de alta concentración mediática auditados en el mapa principal de MOM Argentina, dado que *Esecom S.A.* es una empresa familiar monotemática sin cruces accionarios en otros sectores de la economía.
  - **Media Bias/Fact Check (MBFC):** *El Economista* de Argentina (`eleconomista.com.ar`) **no cuenta con ficha dedicada** en MBFC. *(Nota de desambiguación: las referencias internacionales a "El Economista" en algunos directorios suelen corresponder a los diarios homónimos de España —`eleconomista.es`— o México —`eleconomista.com.mx`—, que son empresas completamente independientes y sin vínculo societario con Esecom S.A.).*

### 2.5 Blueprint editorial y SEO (`GuiaArticle`)
- **Meta Title sugerido:** `Quién es el dueño de El Economista: Esecom S.A., familia Radonjic y 75 años de historia`
- **Target Snippet:** `El Economista (eleconomista.com.ar) es propiedad de Esecom S.A. (CUIT 30-70774909-8), una empresa periodística familiar independiente controlada al 100% por la familia Radonjic. Fundado en 1951 por Milan Stojadinović y dirigido actualmente por Alejandro Radonjic tras el fallecimiento de Juan "Boni" Radonjic en febrero de 2026, combina suscripciones digitales y publicidad B2B.`
- **Preguntas frecuentes sugeridas (FAQ):**
  1. *¿Quién es el dueño actual del diario El Economista de Argentina?*
  2. *¿Qué empresa edita El Economista y tiene relación con El Economista de España o México?* (Respuesta: No; `eleconomista.com.ar` pertenece a Esecom S.A. en Argentina y es totalmente independiente de sus homónimos español y mexicano).
  3. *¿Quién fundó El Economista en 1951 y cómo fue la sucesión de la familia Radonjic?*
  4. *¿Cómo se financia El Economista frente a los grandes conglomerados económicos?*
  5. *¿Cuál es la línea editorial y la calidad factual de El Economista?*

### 2.6 Fuentes primarias y de alta confianza (Guía 2)
1. **El Economista — Institucional, Quiénes somos, Datos legales (`Esecom S.A.`, Paraguay 776, RNPI 66640933) y El Economista Digital:** https://eleconomista.com.ar/ y https://eleconomista.com.ar/quienes-somos
2. **Boletín Oficial de la República Argentina** — registros societarios de **Esecom S.A.** (CUIT `30-70774909-8`): https://www.boletinoficial.gob.ar/
3. **Clarín, La Nación, El Economista y Parlamentario (12 de febrero de 2026)** — cobertura sobre el fallecimiento de Juan "Boni" Radonjic, su trayectoria política y periodística, y el comunicado institucional de **ADEPA** (confirmando la condición de medio socio): https://www.clarin.com/, https://www.lanacion.com.ar/, https://eleconomista.com.ar/ y https://www.parlamentario.com/
4. **Media Ownership Monitor (MOM) Argentina — RSF** (contexto de concentración del mercado de medios frente a firmas familiares independientes): https://argentina.mom-gmr.org/
5. **Chequeado (febrero de 2026)** — relevamiento de pauta oficial bonaerense 2025 y contexto nacional de publicidad oficial: https://chequeado.com/

---

## 3. Recomendaciones de actualización para `src/utils/outlets.ts`

Durante la verificación documental a diciembre de 2026 se identificaron oportunidades de mayor precisión registral en las dos fichas correspondientes en `src/utils/outlets.ts`:

1. **`izquierdadiario` (La Izquierda Diario):**
   - *Actual:*
     - `ownership.group: 'Partido de los Trabajadores Socialistas (PTS)'`
     - `fundingType: 'sindical_partidario'`
     - `sourceAuditRef: 'Registro Editorial Público'`
   - *Sugerido:*
     - `ownership.group: 'PTS / Nuevas Noticias Coop. de Trab. Ltda.'` (incorpora la razón social cooperativa verificada ante INAES Matrícula `53822` / CUIT `30-71465477-9` junto con el impulso político declarado del PTS).
     - Mantener `fundingType: 'sindical_partidario'`, `baselineLeaning: 'oposicion'`, `ideology: 'izquierda'` y `factuality: 'alta'`.
     - Actualizar `sourceAuditRef: 'Registro INAES / Red Internacional CRP-CI'` (o `'Registro Editorial Público / INAES'`).
     - *Opcional (`editorialProfile`):* Conservar el enfoque neutral actual, con posibilidad de mencionar su pertenencia a la Red Internacional de Diarios y su esquema de aportes militantes y de lectores sin pauta oficial.

2. **`eleconomista` (El Economista):**
   - *Actual:*
     - `ownership.group: 'Editorial El Economista'`
     - `fundingType: 'privado_corporativo'`
     - `sourceAuditRef: 'Registro Editorial Especializado'`
   - *Sugerido:*
     - `ownership.group: 'Esecom S.A. (Familia Radonjic)'` (reemplaza la etiqueta genérica por la razón social real verificada en Boletín Oficial, CUIT `30-70774909-8`, y su control 100% familiar).
     - Mantener `fundingType: 'privado_corporativo'`, `baselineLeaning: 'centro_datos'`, `ideology: 'centro'` y `factuality: 'muy_alta'`.
     - Actualizar `sourceAuditRef: 'ADEPA / Registro Editorial Especializado'`.
     - *Opcional (`editorialProfile`):* Refinar brevemente mencionando que es un diario económico familiar independiente fundado en 1951 con foco en coyuntura macroeconómica, mercados y comercio exterior.

---

## 4. Brechas abiertas y notas de verificación

- **Pauta oficial subnacional detallada de `Esecom S.A.`:** Aunque *Esecom S.A.* no figura entre los principales conglomerados beneficiarios del informe de *Chequeado* sobre pauta bonaerense 2025 (feb. 2026), los registros completos de contrataciones menores en CABA o empresas públicas descentralizadas (YPF / Banco Nación) no tienen desglose público consolidado para 2025–2026; por ello el dossier evita afirmar "cero pauta histórica" y describe el modelo con rigor verificable.
- **Composición exacta del directorio de `Esecom S.A.` tras febrero de 2026:** Si bien está verificado que el 100% accionario permanece en la familia Radonjic y que **Alejandro Radonjic** ejerce como Director Periodístico y Director Responsable, la eventual actualización formal de cargos societarios del directorio en el Boletín Oficial posterior al fallecimiento de Juan "Boni" Radonjic (12 de febrero de 2026) no arrojó un edicto público indexado específico; se consigna con precisión lo verificado.
- **MBFC y cobertura comparada:** Ninguno de los dos medios argentinos posee ficha directa en *Media Bias/Fact Check*; se documentó explícitamente tanto la existencia de ficha en MBFC para *Left Voice* (edición hermana estadounidense de *La Izquierda Diario*) como la necesidad de no confundir `eleconomista.com.ar` con los homónimos de España y México.
