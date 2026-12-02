# Dossier de Investigación Primaria — Guías de Medios (Ola 2)

> **Proyecto:** Politicheck (Argentina)  
> **Fecha de verificación:** Diciembre de 2026  
> **Alcance:** Investigación documental de fuentes primarias y de alta confianza para 3 nuevas guías SEO de `/guias` (`src/data/guias.ts`).  
> **Tono y vocabulario de dominio:** Neutral, cívico, no partidario y basado en evidencia verificable, conforme a [CONTEXT.md](../../CONTEXT.md) y [src/utils/outlets.ts](../../src/utils/outlets.ts).

---

## Índice de Guías (Ola 2)

1. **Grupo Olmos (Crónica + BAE Negocios)** — Slug: `quien-es-el-dueno-de-cronica-grupo-olmos`
2. **La Derecha Diario** — Slug: `quien-es-el-dueno-de-la-derecha-diario`
3. **Medios Independientes por Suscripción: elDiarioAR y Cenital** — Slug: `quien-financia-eldiarioar-y-cenital`
4. **Recomendaciones de actualización para `src/utils/outlets.ts`**

---

## 1. Grupo Olmos (Crónica + BAE Negocios)

- **Slug propuesto:** `quien-es-el-dueno-de-cronica-grupo-olmos`
- **Categoría (`GuiaCategory`):** `propiedad` (`Estructura de Propiedad`)
- **Medios monitoreados en Politicheck:** `cronica` (Crónica) y `baenegocios` (BAE Negocios)

### 1.1 Propietarios y orígenes empresariales
- **Controlantes:** El **Grupo Olmos** es un conglomerado empresarial argentino fundado y conducido por los hermanos **Raúl Darío Olmos** (presidente y CEO) y **Alejandro Olmos** (vicepresidente y referente de la gestión operativa de medios), oriundos de Godoy Cruz, Mendoza.
  - *Nota documental:* La base de datos del *Media Ownership Monitor (MOM)* de Reporteros Sin Fronteras suele referirse a los propietarios como "Raúl y Darío Olmos" (correspondiendo Darío al segundo nombre de Raúl Darío Olmos), mientras que los registros societarios y periodísticos locales destacan el rol ejecutivo conjunto de Raúl y Alejandro Olmos.
- **Origen en el sector salud y vínculo con la UOM:** Raúl Olmos, contador público egresado de la Universidad Nacional de Cuyo, inició su trayectoria prestando servicios contables y financieros vinculados al ámbito sindical. A fines de la década de 1990 y principios de los 2000 consolidó una alianza estratégica con la **Unión Obrera Metalúrgica (UOM)** —inicialmente bajo Lorenzo Miguel y luego con Antonio Caló—, convirtiéndose en un administrador clave de sus fideicomisos y obras sociales.
- **Gerenciadoras y red prestacional:** A través de gerenciadoras como **Forjar Salud** y posteriormente su división **Grupo Basa / Red Basa**, el holding construyó una extensa red de salud (sanatorios, clínicas —entre ellas el Centro Gallego de Buenos Aires y el Sanatorio San José—, centros de diagnóstico, farmacias y emergencias) que presta servicios a cientos de miles de afiliados sindicales (especialmente de la UOM) y beneficiarios de PAMI.

### 1.2 Estructura corporativa y cronología mediática
El Grupo Olmos opera sobre dos verticales principales: **Grupo Basa** (salud, complementado con seguros y tecnología) y **Grupo Crónica** (medios de comunicación).

| Año | Hito corporativo en medios |
| --- | --- |
| **2005** | Adquisición del diario **Crónica** y de **Editorial Sarmiento S.A.** a su fundador, Héctor Ricardo García. |
| **2010** | Compra del diario económico **BAE Negocios** (*Buenos Aires Económico*) en noviembre de 2010. |
| **2016** | Adquisición del **100% de Crónica TV** (*Crónica HD*) tras un acuerdo judicial con Héctor Ricardo García, consolidando el control total de la señal de las "placas rojas". |
| **2016–2023** | Expansión en medios gráficos, digitales y audiovisuales regionales (incluyendo *Canal 10 de Mar del Plata*, participación en *Bravo TV* junto a Editorial Perfil, y participaciones históricas en la revista *Veintitrés* y la productora *Underground*). |
| **Dic. 2024** | **Desvinculación de Bravo TV:** Grupo Olmos vendió a **Editorial Perfil** el 50% accionario que poseía en la señal de televisión abierta *Bravo TV* (Canal 27.1), dejando a Perfil con el 100% de la licencia de cara a 2025–2026. |

### 1.3 Modelo de negocio y pauta oficial (2024–2026)
- **Esquema de ingresos:** Combina publicidad comercial (televisión por cable/HD, gráfica y digital), abonos de distribución de cable para *Crónica HD*, pauta oficial subnacional y el respaldo financiero de las verticales extrapublicitarias del holding (salud y seguros).
- **Impacto del recorte de pauta nacional (2024–2026):** Ante la eliminación de la pauta publicitaria del Estado Nacional dispuesta por el gobierno de Javier Milei (manteniéndose presupuestos comerciales en empresas con participación estatal como YPF con menor desglose por grupo), el holding compensó sus ingresos mediante su negocio de salud y la pauta provincial.
- **Pauta oficial bonaerense (dato verificado 2025–2026):** Según un relevamiento publicado por **Chequeado** en febrero de 2026 sobre la publicidad oficial del gobierno de la Provincia de Buenos Aires (gestión Axel Kicillof) correspondiente a 2025 (gasto total de ~$58.300 millones), el **Grupo Olmos** fue el **2° conglomerado más beneficiado**, detrás del Grupo Indalo:
  - **Participación total:** **6,2%** de la pauta bonaerense (~**$3.617 millones**).
  - **Desglose:** Más de **$3.000 millones** destinados a *Crónica TV*, el diario *Crónica* y su portal web; **$309 millones** a *BAE Negocios*; y **$215 millones** a *Canal 10 de Mar del Plata*.
  - Chequeado remarcó que estas asignaciones se realizaron mediante contrataciones directas sin una ley provincial que fije criterios objetivos de reparto.

### 1.4 Perfil editorial, ideología y calidad factual
Según la **Auditoría Tripartita** registrada en Politicheck (`src/utils/outlets.ts`):
- **Crónica (`cronica`):**
  - **Sesgo Editorial de Base:** `centro_datos` | **Ideología:** `centro` | **Calidad Factual:** `alta` | **Financiamiento:** `privado_corporativo`.
  - **Encuadre habitual:** Voz histórica de alcance popular. Lenguaje directo, títulos de alto impacto ("placas rojas") y agenda centrada en el costo de vida en la calle, transporte público, jubilaciones, inseguridad y reclamos vecinales.
- **BAE Negocios (`baenegocios`):**
  - **Sesgo Editorial de Base:** `oposicion` | **Ideología:** `centro_izquierda` | **Calidad Factual:** `alta` | **Financiamiento:** `privado_corporativo`.
  - **Encuadre habitual:** Periodismo económico orientado a la industria nacional, PyMEs, consumo interno, paritarias y el movimiento obrero organizado.
- **Auditoría externa y antecedentes de rigor:** A diciembre de 2026, ni *Crónica* ni *BAE Negocios* cuentan con fichas dedicadas en *Media Bias/Fact Check (MBFC)*. El **Media Ownership Monitor (MOM / RSF)** señala como principal riesgo estructural no la desinformación sistemática, sino la **concentración intersectorial**: la coexistencia entre la propiedad de medios masivos y negocios fuertemente vinculados a contratos sindicales/estatales en salud y pauta pública.

### 1.5 Blueprint editorial y SEO (`GuiaArticle`)
- **Meta Title sugerido:** `Quién es el dueño de Crónica y BAE Negocios: Grupo Olmos y su estructura`
- **Target Snippet:** `Crónica, Crónica TV y BAE Negocios pertenecen al Grupo Olmos, un holding fundado por los hermanos mendocinos Raúl Darío y Alejandro Olmos. El grupo combina medios de comunicación (Grupo Crónica) con una extensa red de salud privada y sindical (Grupo Basa), originada en su vínculo con la UOM.`
- **Preguntas frecuentes sugeridas (FAQ):**
  1. *¿Quiénes son los dueños actuales de Crónica TV y el diario Crónica?*
  2. *¿Qué relación tiene el Grupo Olmos con la UOM y el sector salud?*
  3. *¿Sigue perteneciendo Bravo TV al Grupo Olmos?* (Respuesta: No, vendió su 50% a Editorial Perfil en diciembre de 2024).
  4. *¿Cómo se financian los medios del Grupo Olmos tras el recorte de pauta nacional?*

### 1.6 Fuentes primarias y de alta confianza (Guía 1)
1. **Media Ownership Monitor (MOM) Argentina — Reporteros Sin Fronteras / Global Media Registry**, ficha institucional de *Grupo Olmos* y *Grupo Crónica*: https://argentina.mom-gmr.org/
2. **Chequeado (febrero de 2026)**, investigación sobre la distribución de la pauta oficial de la Provincia de Buenos Aires en 2025 (ranking de conglomerados y desglose por medio): https://chequeado.com/
3. **Editorial Perfil / TAVI Latam (diciembre de 2024)**, cobertura sobre la compra del 50% de Bravo TV al Grupo Olmos por parte de Editorial Perfil: https://www.perfil.com/ y https://tavilatam.com/
4. **Sitios institucionales del conglomerado:** Diario Crónica (https://www.cronica.com.ar), BAE Negocios (https://www.baenegocios.com) y Portal de Proveedores de Grupo Basa (http://proveedores.grupobasa.com.ar).
5. **Diario Clarín / Letra P**, perfiles empresariales sobre el origen mendocino de los hermanos Olmos, *Forjar Salud* y su relación histórica con la UOM: https://www.clarin.com/ y https://www.letrap.com.ar/

---

## 2. La Derecha Diario

- **Slug propuesto:** `quien-es-el-dueno-de-la-derecha-diario`
- **Categoría (`GuiaCategory`):** `propiedad` (`Estructura de Propiedad`)
- **Medio monitoreado en Politicheck:** `derechadiario` (La Derecha Diario)

### 2.1 Fundadores, historia societaria y propiedad actual (verificado a dic. 2026)
La estructura de propiedad de **La Derecha Diario** atravesó tres etapas bien definidas entre 2020 y 2026:

1. **Etapa fundacional (2020–2023):**
   - Creado alrededor de **2020** como portal digital libertario por **Juan Pablo Carreira** (conocido en redes como *"Juan Doe"*), **Fernando Cerimedo** (consultor de marketing político que trabajó en campañas de Javier Milei y Jair Bolsonaro) y **Ezequiel Acuña**, bajo la razón social **Madero Media Group SRL**.
2. **Vínculo con el Gobierno Nacional e ingreso de Javier Negre (2024):**
   - Tras la llegada de **La Libertad Avanza** al Poder Ejecutivo, **Juan Pablo Carreira** fue designado **Director Nacional de Comunicación Digital** de la Presidencia (bajo la órbita de la Secretaría General), apartándose formalmente de la gestión diaria del portal.
   - En **agosto de 2024**, el periodista y empresario español **Javier Negre** (fundador de *EDA TV* y *Right News Media*) adquirió el **50% de las acciones** de *Madero Media Group* / *La Derecha Diario* a Cerimedo. A partir de esa sociedad, la marca se expandió hacia una red internacional con presencia en 11 países de América Latina, España y Estados Unidos.
3. **Salida de Fernando Cerimedo y control total de Javier Negre (agosto de 2026):**
   - En **agosto de 2026**, tras la detención de Fernando Cerimedo en Bolivia (en el marco de una causa judicial vinculada a su expareja Nadia Beller), **Javier Negre adquirió el 50% restante** de *Madero Media Group*, convirtiéndose en **propietario único (100%)** de *La Derecha Diario*.
   - Negre afirmó que la desvinculación se negociaba desde inicios de 2026 (aunque la firma se formalizó a fines de agosto, con Cerimedo ya detenido) y avanzó en alianzas comerciales con otros inversores (como Daniel Manzano) para sostener la expansión regional de su grupo de medios. En septiembre de 2026 trascendieron audios en la causa judicial que reflejaron disputas patrimoniales y políticas entre ambos exsocios.

### 2.2 Modelo de negocio y controversia por pauta oficial
- **Distribución y monetización:** Opera como medio nativo digital de alto volumen y rápida viralización en redes sociales (X, YouTube, Instagram), combinando publicidad programática, suscripciones/donaciones voluntarias de lectores y contenidos audiovisuales (como *The Right News Show*).
- **Pauta oficial subnacional (verificado por Chequeado):** Pese a que sus referentes y propietarios sostuvieron públicamente que el portal no recibía publicidad estatal y criticaron a otros medios por percibirla, investigaciones de **Chequeado** (en colaboración con *Factchequeado* y *La Silla Vacía*) basadas en pedidos de acceso a la información pública documentaron que **Madero Media Group SRL** percibió al menos **$32 millones en pauta oficial** de administraciones subnacionales de distinto signo político:
  - Provincia de **Córdoba** (gestión Martín Llaryora).
  - Provincia de **Tucumán** (gestión Osvaldo Jaldo).
  - **Ciudad Autónoma de Buenos Aires (CABA)**.
  - Municipio de **Rosario**.
- Asimismo, se registró la inscripción de la firma como proveedora en otras jurisdicciones (Entre Ríos y Santa Fe) y la exhibición de banners comerciales de empresas públicas nacionales como **YPF** y el **Banco Nación**.

### 2.3 Línea editorial, ideología y relación con el oficialismo
- **Clasificación en Politicheck (`src/utils/outlets.ts`):** `baselineLeaning: 'oficialismo'`, `ideology: 'derecha'`, `factuality: 'mixta'`.
- **Encuadre:** Portal de alineamiento explícito con el ideario libertario-conservador y el gobierno de Javier Milei. Promueve la desregulación económica, el achicamiento del Estado y la llamada "batalla cultural" (enfoque anti-izquierda y crítica sistemática a dirigentes opositores, sindicatos y prensa tradicional).

### 2.4 Auditorías de calidad factual y antecedentes de desinformación
- **Media Bias/Fact Check (MBFC):** Es el único de los cinco medios analizados en esta ola que cuenta con perfil dedicado en MBFC, donde recibe las siguientes calificaciones:
  - **Sesgo político (Bias Rating):** **Far-Right Biased** (extrema derecha).
  - **Precisión factual (Factual Reporting):** **Mixed** (mixta).
  - **Credibilidad:** **Medium Credibility**.
  - **Fundamentos citados por MBFC:** Uso habitual de lenguaje inflamatorio o emocionalmente cargado, mezcla recurrente de opinión con información noticiosa, baja transparencia sobre fuentes y estructura propietaria, y publicación de afirmaciones engañosas o sin verificación suficiente.
- **Chequeado y redes regionales de fact-checking:** Informes especiales de *Chequeado* y *Factchequeado* (2024–2026) documentaron en forma reiterada la difusión de contenidos falsos, videos recortados/editados fuera de contexto, campañas negativas y amplificación de afirmaciones no verificadas en períodos electorales.

### 2.5 Blueprint editorial y SEO (`GuiaArticle`)
- **Meta Title sugerido:** `Quién es el dueño de La Derecha Diario: Javier Negre, Cerimedo y su financiamiento`
- **Target Snippet:** `La Derecha Diario fue fundado hacia 2020 por Juan Pablo Carreira ("Juan Doe"), Fernando Cerimedo y Ezequiel Acuña bajo Madero Media Group SRL. Tras adquirir el 50% en agosto de 2024 y comprar la mitad restante a Cerimedo en agosto de 2026, el empresario español Javier Negre (Right News Media / EDA TV) es su propietario total.`
- **Preguntas frecuentes sugeridas (FAQ):**
  1. *¿Quién es el dueño actual de La Derecha Diario?*
  2. *¿Qué relación tiene Juan Carreira ("Juan Doe") con La Derecha Diario y el gobierno?*
  3. *¿Por qué salió Fernando Cerimedo de la sociedad en 2026?*
  4. *¿Recibe La Derecha Diario pauta oficial?*
  5. *¿Cómo evalúan Media Bias/Fact Check y Chequeado su calidad factual?*

### 2.6 Fuentes primarias y de alta confianza (Guía 2)
1. **Media Bias/Fact Check (MBFC)**, perfil de evaluación de *La Derecha Diario* (Bias: Far-Right / Factual Reporting: Mixed): https://mediabiasfactcheck.com/
2. **Chequeado / Factchequeado (2024–2026)**, investigaciones sobre actores desinformantes regionales, la red internacional de Javier Negre y la pauta oficial subnacional a *Madero Media Group SRL*: https://chequeado.com/ y https://factchequeado.com/
3. **Clarín / Infobae / Perfil / La Voz (agosto–septiembre de 2026)**, cobertura sobre la detención de Fernando Cerimedo en Bolivia y la compra del 50% restante de *Madero Media Group* por Javier Negre: https://www.clarin.com/, https://www.infobae.com/, https://www.perfil.com/ y https://www.lavoz.com.ar/
4. **La Nación / Perfil (2024)**, designación y rol de Juan Pablo Carreira como Director Nacional de Comunicación Digital de la Presidencia: https://www.lanacion.com.ar/ y https://www.perfil.com/
5. **Sitio oficial del medio:** https://derechadiario.com.ar

---

## 3. Medios Independientes por Suscripción: elDiarioAR y Cenital

- **Slug propuesto:** `quien-financia-eldiarioar-y-cenital`
- **Categoría (`GuiaCategory`):** `financiamiento` (`Financiamiento y Modelos`)
- **Medios monitoreados en Politicheck:** `eldiarioar` (elDiarioAR) y `cenital` (Cenital)

### 3.1 elDiarioAR: propiedad, evolución societaria y financiamiento
- **Lanzamiento y origen:** Fundado el **10 de diciembre de 2020** como "diario hermano" del medio español **elDiario.es** (dirigido por Ignacio Escolar y editado por *Diario de Prensa Digital S.L.*), que aportó la inversión inicial y la participación mayoritaria junto con periodistas y directivos locales.
- **Cambio accionario (enero de 2023) y propiedad vigente (2023–2026):**
  - En **enero de 2023**, en el marco de la crisis macroeconómica argentina y una reestructuración orientada a la autosostenibilidad, la empresa española cedió el **100% de sus acciones** de la firma editora local **Prensa Digital S.A.** a los socios argentinos.
  - Desde entonces, *elDiario.es* **no es accionista**, aunque mantiene una alianza estratégica de cooperación editorial y tecnológica.
  - En ese mismo proceso de reorganización (enero de 2023) se desvinculó **Martín Sivak**, quien había sido socio fundador y Director Periodístico desde 2020.
  - **Accionistas y conducción actuales (verificados 2025–2026):** El 100% del capital de *Prensa Digital S.A.* pertenece a sus directivos y periodistas: **Guillermo Culell** (Director General), **Marcelo Franco** (Director Periodístico / Editor General) y **Eduardo Bianco** (Gerente de Administración y Finanzas).
- **Modelo de financiamiento y transparencia:**
  - **Acceso abierto sin paywall:** Todo el contenido periodístico permanece libre y gratuito.
  - **Socias y socios (membresía voluntaria):** Comunidad de lectores que aporta una cuota mensual (con actualizaciones periódicas por inflación hasta fines de 2026) a cambio de beneficios como navegación sin publicidad y revista especial.
  - **Publicidad y cooperación internacional:** Complementa sus ingresos con publicidad privada, pauta institucional y subsidios/grants de cooperación internacional orientados al periodismo de investigación. En su página de transparencia declara explícitamente que no existen grandes conglomerados empresarios ni partidos políticos detrás de la sociedad editora.
- **Línea editorial y calidad factual:**
  - En Politicheck (`src/utils/outlets.ts`): `baselineLeaning: 'oposicion'`, `ideology: 'centro_izquierda'`, `factuality: 'alta'`, `fundingType: 'independiente_suscripcion'` (referencia MOM Argentina / FOPEA).
  - No posee ficha en MBFC. Se especializa en investigación de fondo, justicia, impacto ambiental y política social.

### 3.2 Cenital: estructura societaria, membresía ("Mejores Amigos") y expansión C+
- **Fundación y dirección:** Lanzado el **7 de junio de 2019** (cumplió 7 años en junio de 2026) por un equipo de jóvenes periodistas liderado por **Iván Schargrodsky** (junto a editores iniciales como Fernando Bercovich y Juan Elman), con un foco original en newsletters temáticos y periodismo explicativo.
- **Estructura societaria:** Opera bajo la razón social **P35SUR S.R.L.** (CUIT `33-71631245-9`, domicilio fiscal declarado en CABA), con **Iván Schargrodsky** como gerente y director.
- **Modelo de financiamiento ("Mejores Amigos"):**
  - **Membresía abierta sin paywall:** Bajo la premisa de que el contenido debe permanecer libre para todo el público ("los que pueden pagan para que todos puedan leer"), su principal fuente de ingresos declarada es la comunidad de aportantes voluntarios **"Mejores Amigos"** (cuotas mensuales actualizadas según IPC/INDEC, aportes anuales o libres). Los socios acceden a encuentros anuales, becas de posgrado, descuentos culturales y cursos de *Academia Cenital*.
  - **Expansión audiovisual — C+ (2024–2026):** El **9 de mayo de 2024** lanzó **C+**, su canal de streaming en YouTube con figuras como Iván Schargrodsky (*On The Record*), María O'Donnell y Ernesto Tenembaum (*540°*), Jairo Straccia (*Falla de Mercado*) y *Gabinete Cenital*. Superó los 100.000 suscriptores en pocos meses con una audiencia predominantemente sub-35, consolidando y ampliando su grilla durante 2025 y 2026.
  - **Otras fuentes de ingreso y transparencia:** Combina sponsors comerciales privados, programas de aceleración/sustentabilidad internacional (participó en *Amuna Digital* de **SembraMedia** y Meta en 2021) y contrataciones publicitarias estatales a nivel subnacional: el informe de **Chequeado** de febrero de 2026 sobre la pauta bonaerense de 2025 registró asignaciones de la Provincia de Buenos Aires a *P35SUR S.R.L.* / Cenital en el segmento de medios digitales y streaming.
- **Línea editorial y calidad factual:**
  - En Politicheck (`src/utils/outlets.ts`): `baselineLeaning: 'centro_datos'`, `ideology: 'centro'`, `factuality: 'muy_alta'`, `fundingType: 'independiente_suscripcion'` (referencia SembraMedia / FOPEA).
  - No posee ficha en MBFC. Prioriza ensayos analíticos, datos contextuales y debate plural por sobre la urgencia de la primicia o el *clickbait*.

### 3.3 Comparativa: Medios independientes por suscripción vs. conglomerados tradicionales

| Dimensión | Independientes por membresía (*elDiarioAR*, *Cenital*) | Conglomerados privados (*Clarín*, *La Nación*, *Indalo*, *Olmos*, *América*) | Sector sindical / partidario (*Grupo Octubre*) |
| --- | --- | --- | --- |
| **Propiedad** | Periodistas y directivos locales (*Prensa Digital S.A.*, *P35SUR S.R.L.*), sin holdings extraperiodísticos. | Familias o grupos económicos diversificados (telecomunicaciones, energía, salud, finanzas). | Organizaciones gremiales (ej. SUTERH) o estructuras partidarias. |
| **Acceso al contenido** | **Abierto y gratuito**; membresía voluntaria (*Socios*, *Mejores Amigos*). | **Muros de pago duros / porosos** (*paywalls* en Clarín/La Nación) o acceso abierto con publicidad masiva (Infobae, Crónica). | Acceso abierto y gratuito, sostenido por estructura institucional y pauta. |
| **Fuentes de ingreso** | Membresías de lectores, publicidad privada, eventos/cursos, grants internacionales y pauta subnacional acotada. | Suscripciones digitales, pauta privada masiva, cable/TV abierta, pauta provincial y subsidios cruzados del holding. | Estructura gremial/institucional, publicidad y pauta subnacional. |
| **Resiliencia tras recorte de pauta nacional (2024–2026)** | Menor estructura de costos fijos; crecimiento apoyado en fidelización de audiencia y streaming (*C+*), aunque expuestos a la caída del poder adquisitivo de sus socios. | Mayor músculo financiero por escala y negocios paralelos, pero con altos costos de infraestructura (TV, papel, redacciones masivas). | Fuerte dependencia de la estructura gremial y pauta provincial. |
| **Transparencia** | Publicación explícita de socios, razón social y principio de financiamiento por lectores. | Balances públicos obligatorios solo en grupos cotizantes (ej. Grupo Clarín en CNV); menor desglose en holdings cerrados. | Información societaria pública en registros, con menor desglose de transferencias internas. |

### 3.4 Blueprint editorial y SEO (`GuiaArticle`)
- **Meta Title sugerido:** `Quién financia a elDiarioAR y Cenital: el modelo de medios independientes en Argentina`
- **Target Snippet:** `elDiarioAR (editado por Prensa Digital S.A., 100% en manos de sus directivos argentinos desde 2023) y Cenital (P35SUR S.R.L., dirigido por Iván Schargrodsky) se financian principalmente mediante membresías voluntarias de lectores con acceso abierto, complementadas con sponsors privados, grants y pauta subnacional.`
- **Preguntas frecuentes sugeridas (FAQ):**
  1. *¿Sigue siendo elDiario.es dueño de elDiarioAR?* (Respuesta: No; cedió el 100% accionario a los socios argentinos en enero de 2023, manteniendo una alianza editorial y tecnológica).
  2. *¿Quién es el dueño de Cenital y qué es P35SUR S.R.L.?*
  3. *¿Qué es C+ y cómo cambió el modelo de Cenital entre 2024 y 2026?*
  4. *¿Cuál es la diferencia entre una membresía abierta y un paywall tradicional?*
  5. *¿Reciben pauta oficial los medios independientes por suscripción?*

### 3.5 Fuentes primarias y de alta confianza (Guía 3)
1. **elDiarioAR — Quiénes somos y anuncios societarios (2020–2026):** https://www.eldiarioar.com/quienes-somos/ y https://www.eldiarioar.com/
2. **Clarín / La Nación (enero de 2023)**, cobertura sobre la salida accionaria de *elDiario.es*, la salida de Martín Sivak y la continuidad de *Prensa Digital S.A.* en manos de Guillermo Culell, Marcelo Franco y Eduardo Bianco: https://www.clarin.com/ y https://www.lanacion.com.ar/
3. **Cenital — Nuestro periodismo, Mejores Amigos y legales (`P35SUR S.R.L.`):** https://cenital.com/, https://cenital.com/nuestro-periodismo/ y https://cenital.com/mejores-amigos/
4. **SembraMedia / FOPEA**, programas de sustentabilidad y directorios de medios nativos digitales independientes (*Amuna Digital*): https://www.sembramedia.org/ y https://www.fopea.org/
5. **Chequeado (febrero de 2026)**, relevamiento sobre la distribución de la pauta oficial de la Provincia de Buenos Aires en 2025 (mención a *P35SUR S.R.L.* / Cenital): https://chequeado.com/

---

## 4. Recomendaciones de actualización para `src/utils/outlets.ts`

Durante la verificación a diciembre de 2026 se detectaron dos desactualizaciones menores en las fichas de `src/utils/outlets.ts` que conviene alinear al publicar estas guías:

1. **`derechadiario` (La Derecha Diario):**
   - *Actual:* `ownership.group: 'Madero Group / Colectivo Digital'`, `fundingType: 'independiente_suscripcion'`, `sourceAuditRef: 'Registro Editorial Digital'`.
   - *Sugerido:* `ownership.group: 'Right News Media / Madero Media Group (Javier Negre)'`, evaluar `fundingType: 'privado_corporativo'` (por su integración a un grupo mediático internacional y pauta subnacional documentada), y actualizar `sourceAuditRef: 'MBFC (Far-Right / Mixed) / Chequeado'`.
2. **`eldiarioar` (elDiarioAR):**
   - *Actual:* `ownership.group: 'elDiario.es / Prensa Digital'`.
   - *Sugerido:* `ownership.group: 'Prensa Digital S.A. (alianza elDiario.es)'` para reflejar con precisión que desde enero de 2023 el 100% del capital accionario es local.
