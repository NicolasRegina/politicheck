# Promesómetro 2027 — Research Dossier (Wave 2)

- **Fecha de corte de auditoría:** Diciembre de 2026
- **Alcance:** 10 compromisos públicos verificables correspondientes a 8 figuras políticas nacionales actualmente sin registros en `src/data/promises.json` (balance multipartidario: 4 LLA, 4 UP/PJ/FR/FPG, 1 UCR, 1 FIT-U).
- **Criterio metodológico:** Verificación documental estricta basada en fuentes primarias (Boletín Oficial, Leyes Nacionales, Decretos, Resoluciones, Expedientes HCDN/Senado, informes INDEC y fallos judiciales). Todos los valores de `candidate` coinciden textualmente con `name` en `src/data/politicians.ts`.

---

## Resumen Ejecutivo

| # | ID | Candidato/a (`politicians.ts`) | Espacio / Partido | Categoría | Estado (Dic 2026) | Referencia Documental Principal |
|---|---|---|---|---|---|---|
| 1 | `menem-recorte-gastos-hcdn` | Martín Menem | La Libertad Avanza | Institucional | `cumplida` | Resoluciones Presidencia HCDN (2024–2025), subastas Banco Ciudad y devolución de $7.000M al Tesoro |
| 2 | `adorni-suspension-pauta-oficial` | Manuel Adorni | La Libertad Avanza | Economía | `cumplida` | Decreto N° 89/2023 y prórrogas (Resolución N° 7147/2024 y extensión 2025–2026) |
| 3 | `adorni-asuncion-banca-legislador-caba` | Manuel Adorni | La Libertad Avanza | Institucional | `incumplida` | Elecciones CABA (mayo 2025) y designación como Jefe de Gabinete (nov 2025–jun 2026) sin asumir banca |
| 4 | `santilli-presupuesto-reforma-laboral-2026` | Diego Santilli | La Libertad Avanza | Trabajo | `cumplida` | Ley N° 27.798 (Presupuesto 2026, B.O. 35.822) y Ley N° 27.802 (Modernización Laboral, B.O. 35.865) |
| 5 | `cfk-reorganizacion-pj-oposicion-unificada` | Cristina Fernández de Kirchner | Partido Justicialista / Unión por la Patria | Institucional | `en_pausa` | Proclamación PJ Nacional (nov 2024), asunción (11/12/2024) y fallo firme CSJN Causa Vialidad (jun 2025) |
| 6 | `massa-inflacion-3-por-ciento-abril-2023` | Sergio Massa | Frente Renovador / Unión por la Patria | Economía | `incumplida` | Informe Técnico IPC INDEC abril 2023 (8,4% mensual; 108,8% interanual) |
| 7 | `massa-eliminacion-ganancias-cuarta-categoria` | Sergio Massa | Frente Renovador / Unión por la Patria | Trabajo | `cumplida` | Ley N° 27.725 (sancionada sept 2023, promulgada oct 2023; luego revertida por Ley N° 27.743 en 2024) |
| 8 | `lousteau-ley-financiamiento-universitario` | Martín Lousteau | Unión Cívica Radical (UCR) | Educación | `en_progreso` | Ley N° 27.757 (veto Dec. 879/2024) y Ley N° 27.795 (insistencia 2/3 oct 2025; Dec. 759/2025 judicializado) |
| 9 | `grabois-salario-basico-universal` | Juan Grabois | Frente Patria Grande / Unión por la Patria | Social | `en_pausa` | Proyecto de Ley de Salario Básico Universal (HCDN, Frente Patria Grande, 2022–2026) sin dictamen |
| 10 | `bregman-jornada-laboral-seis-horas` | Myriam Bregman | PTS / Frente de Izquierda - Unidad (FIT-U) | Trabajo | `en_pausa` | Expedientes HCDN 2368-D-2022, 2736-D-2022 y 2740-D-2022 sin dictamen ni sanción |

---

## Verificación de Roles Vigentes (Diciembre 2026)

- **Martín Menem:** Presidente de la Cámara de Diputados de la Nación (La Libertad Avanza).
- **Manuel Adorni:** Referente de La Libertad Avanza (ex Vocero Presidencial 2023–2026, ex Secretario de Comunicación y Medios 2024–2025 y ex Jefe de Gabinete de Ministros entre noviembre de 2025 y su renuncia el 27 de junio de 2026). No asumió la banca de legislador porteño obtenida en mayo de 2025.
- **Diego Santilli:** Jefe de Gabinete de Ministros de la Nación (designado en junio de 2026, tras ejercer como Ministro del Interior desde noviembre de 2025).
- **Cristina Fernández de Kirchner:** Presidenta del Partido Justicialista Nacional (asumida el 11 de diciembre de 2024; sin cargo estatal y con inhabilitación perpetua para ejercer cargos públicos tras el fallo firme de la Corte Suprema en la causa Vialidad en junio de 2025).
- **Sergio Massa:** Referente del Frente Renovador / Unión por la Patria (sin cargo estatal desde diciembre de 2023).
- **Martín Lousteau:** Diputado de la Nación Argentina por CABA (mandato asumido en diciembre de 2025, tras concluir su período como Senador Nacional y Presidente del Comité Nacional de la UCR 2023–2025).
- **Juan Grabois:** Diputado de la Nación Argentina por la Provincia de Buenos Aires (asumido el 10 de diciembre de 2025).
- **Myriam Bregman:** Diputada de la Nación Argentina por CABA (mandato asumido en diciembre de 2025 por el FIT-U).

---

## Fichas Documentales Detalladas

### 1. Martín Menem — Recorte de gastos operativos, pasajes y flota oficial en Diputados
- **`id`:** `menem-recorte-gastos-hcdn`
- **`candidate`:** `Martín Menem`
- **`party`:** `La Libertad Avanza`
- **`category`:** `Institucional`
- **`dateMade`:** `Diciembre 2023`
- **`status`:** `cumplida` (`Cumplida`)
- **`promiseText`:** `"Aplicaremos un plan de austeridad estricta en la Cámara de Diputados: recortaremos pasajes, eliminaremos salones VIP, subastaremos vehículos oficiales y reduciremos la planta y cargos jerárquicos."`
- **`auditNotes`:** Entre 2024 y 2025, la Presidencia de la HCDN redujo más de un 20% la emisión de pasajes aéreos para diputados, eliminó el acceso a salones VIP y los pasajes a exlegisladores, implantó control biométrico de presentismo y dio de baja contratos y cargos jerárquicos. Asimismo, subastó vehículos oficiales a través del Banco Ciudad (un lote inicial de 46 unidades y rondas posteriores) y devolvió $7.000 millones no ejecutados al Tesoro Nacional al cierre de 2024.
- **`officialProof`:** Resoluciones administrativas de la Presidencia de la HCDN sobre recorte de pasajes y salones VIP (marzo 2024), convenios de subasta pública vehicular con el Banco Ciudad (2024–2025) e informe presupuestario de devolución de $7.000 millones al Ministerio de Economía (diciembre 2024).
- **`sourceUrl`:** `https://www.hcdn.gob.ar`

### 2. Manuel Adorni — Suspensión y mantenimiento en cero de la pauta oficial nacional
- **`id`:** `adorni-suspension-pauta-oficial`
- **`candidate`:** `Manuel Adorni`
- **`party`:** `La Libertad Avanza`
- **`category`:** `Economía`
- **`dateMade`:** `Diciembre 2023`
- **`status`:** `cumplida` (`Cumplida`)
- **`promiseText`:** `"Queda suspendida la pauta oficial nacional a los medios de comunicación: no se destinarán recursos del Tesoro a financiar campañas publicitarias onerosas del Estado."`
- **`auditNotes`:** Al inicio de la gestión se suspendió por un año la publicidad oficial onerosa de la Administración Central mediante el Decreto 89/2023. Como Secretario de Comunicación y Medios y luego Jefe de Gabinete, Adorni firmó y sostuvo las prórrogas sucesivas (entre ellas la Resolución 7147/2024 y su extensión hacia 2026), manteniendo la pauta de Administración Central en cero, aunque sectores opositores y periodísticos cuestionaron el gasto publicitario de empresas estatales como YPF y Banco Nación.
- **`officialProof`:** Decreto N° 89/2023 del Poder Ejecutivo Nacional y Resolución N° 7147/2024 de la Secretaría de Comunicación y Medios (y prórroga posterior de fines de 2025) publicadas en el Boletín Oficial.
- **`sourceUrl`:** `https://www.boletinoficial.gob.ar`

### 3. Manuel Adorni — Compromiso de asumir su banca como legislador porteño
- **`id`:** `adorni-asuncion-banca-legislador-caba`
- **`candidate`:** `Manuel Adorni`
- **`party`:** `La Libertad Avanza`
- **`category`:** `Institucional`
- **`dateMade`:** `Mayo 2025`
- **`status`:** `incumplida` (`Incumplida`)
- **`promiseText`:** `"Mi candidatura en la Ciudad de Buenos Aires no es testimonial: voy a renunciar a mi cargo en el Ejecutivo para asumir la banca en la Legislatura porteña."`
- **`auditNotes`:** Tras encabezar la lista ganadora de La Libertad Avanza en las elecciones legislativas porteñas de mayo de 2025, Adorni no tomó posesión de su banca en la Legislatura de la CABA. En noviembre de 2025 fue designado Jefe de Gabinete de Ministros de la Nación en reemplazo de Guillermo Francos, cargo al que renunció el 27 de junio de 2026 sin haberse incorporado al cuerpo legislativo porteño.
- **`officialProof`:** Proclamación electoral de la Ciudad Autónoma de Buenos Aires (mayo 2025), decreto de designación como Jefe de Gabinete de Ministros (noviembre 2025, Boletín Oficial) y carta de renuncia del 27 de junio de 2026.
- **`sourceUrl`:** `https://www.boletinoficial.gob.ar`

### 4. Diego Santilli — Articulación con gobernadores para sancionar el Presupuesto 2026 y la Reforma Laboral
- **`id`:** `santilli-presupuesto-reforma-laboral-2026`
- **`candidate`:** `Diego Santilli`
- **`party`:** `La Libertad Avanza`
- **`category`:** `Trabajo`
- **`dateMade`:** `Noviembre 2025`
- **`status`:** `cumplida` (`Cumplida`)
- **`promiseText`:** `"Articularemos consensos con los gobernadores y los bloques dialoguistas del Congreso para aprobar el Presupuesto 2026 con equilibrio fiscal y sancionar la reforma de modernización laboral."`
- **`auditNotes`:** Tras asumir como Ministro del Interior en noviembre de 2025 —y luego como Jefe de Gabinete en junio de 2026—, Santilli condujo rondas bilaterales con gobernadores provinciales que permitieron asegurar mayorías legislativas para las reformas de segunda generación. El Congreso sancionó el Presupuesto 2026 en diciembre de 2025 y la Ley de Modernización Laboral en febrero de 2026, cumpliendo ambos objetivos legislativos centrales del Ejecutivo.
- **`officialProof`:** Ley N° 27.798 (Presupuesto General 2026, sancionada el 26/12/2025, Decreto N° 932/2025, B.O. N° 35.822 del 02/01/2026) y Ley N° 27.802 (Ley de Modernización Laboral, sancionada el 27/02/2026, B.O. N° 35.865 del 06/03/2026).
- **`sourceUrl`:** `https://www.boletinoficial.gob.ar`

### 5. Cristina Fernández de Kirchner — Reorganización del PJ Nacional y unidad opositora
- **`id`:** `cfk-reorganizacion-pj-oposicion-unificada`
- **`candidate`:** `Cristina Fernández de Kirchner`
- **`party`:** `Partido Justicialista / Unión por la Patria`
- **`category`:** `Institucional`
- **`dateMade`:** `Diciembre 2024`
- **`status`:** `en_pausa` (`En pausa`)
- **`promiseText`:** `"Asumimos la conducción del Partido Justicialista para enderezar lo que se torció, reorganizar al peronismo en todo el país y construir un programa opositor unificado sin fugas legislativas."`
- **`auditNotes`:** Tras asumir la presidencia del PJ Nacional el 11 de diciembre de 2024 por la lista *Primero la Patria*, la conducción partidaria mantuvo tensiones abiertas con gobernadores justicialistas y bloques provinciales que acompañaron iniciativas del Ejecutivo nacional. Desde junio de 2025, el fallo firme de la Corte Suprema en la causa Vialidad —que ratificó su inhabilitación perpetua para cargos públicos— limitó severamente su proyección electoral y dejó en suspenso la unificación orgánica del espacio.
- **`officialProof`:** Resolución de proclamación de la Junta Electoral del PJ Nacional (noviembre 2024), discurso de asunción en UMET (11/12/2024) y sentencia firme de la Corte Suprema de Justicia de la Nación en la causa Vialidad (junio 2025).
- **`sourceUrl`:** `https://www.cfkargentina.com`

### 6. Sergio Massa — Bajar la inflación mensual al rango del 3% para abril de 2023
- **`id`:** `massa-inflacion-3-por-ciento-abril-2023`
- **`candidate`:** `Sergio Massa`
- **`party`:** `Frente Renovador / Unión por la Patria`
- **`category`:** `Economía`
- **`dateMade`:** `Noviembre 2022`
- **`status`:** `incumplida` (`Incumplida`)
- **`promiseText`:** `"Nuestro objetivo es recorrer un sendero descendente de precios para llegar al mes de abril de 2023 con una inflación mensual que tenga el 3 por delante."`
- **`auditNotes`:** La meta comunicada públicamente por Massa como Ministro de Economía en noviembre de 2022 no se cumplió: lejos de desacelerarse hacia el 3% mensual, la inflación se aceleró durante el primer cuatrimestre de 2023 y cerró abril de ese año en 8,4% mensual (108,8% interanual) según el INDEC. Posteriormente, el entonces ministro calificó la cifra como una aspiración afectada por el impacto macroeconómico de la sequía.
- **`officialProof`:** Informe Técnico del Índice de Precios al Consumidor (IPC) del INDEC correspondiente a abril de 2023 (variación mensual: 8,4%; interanual: 108,8%).
- **`sourceUrl`:** `https://www.indec.gob.ar`

### 7. Sergio Massa — Eliminación de la cuarta categoría del Impuesto a las Ganancias
- **`id`:** `massa-eliminacion-ganancias-cuarta-categoria`
- **`candidate`:** `Sergio Massa`
- **`party`:** `Frente Renovador / Unión por la Patria`
- **`category`:** `Trabajo`
- **`dateMade`:** `Septiembre 2023`
- **`status`:** `cumplida` (`Cumplida`)
- **`promiseText`:** `"Enviaremos una ley al Congreso para eliminar la cuarta categoría del Impuesto a las Ganancias para trabajadores en relación de dependencia y jubilados."`
- **`auditNotes`:** En septiembre de 2023, el Ministerio de Economía remitió el proyecto al Congreso, que lo sancionó como Ley 27.725 (promulgada en octubre de 2023), fijando un piso exento equivalente a 15 Salarios Mínimos, Vitales y Móviles. El compromiso legislativo se cumplió durante su gestión, aunque la medida fue posteriormente revertida en 2024 por la administración de Javier Milei mediante la Ley 27.743 (Paquete Fiscal).
- **`officialProof`:** Ley N° 27.725 sancionada por el Congreso de la Nación en septiembre de 2023 y promulgada en octubre de 2023 en el Boletín Oficial (modificada luego por Ley N° 27.743 en 2024).
- **`sourceUrl`:** `https://www.boletinoficial.gob.ar`

### 8. Martín Lousteau — Sanción y vigencia de la Ley de Financiamiento Universitario
- **`id`:** `lousteau-ley-financiamiento-universitario`
- **`candidate`:** `Martín Lousteau`
- **`party`:** `Unión Cívica Radical (UCR)`
- **`category`:** `Educación`
- **`dateMade`:** `Mayo 2024`
- **`status`:** `en_progreso` (`En progreso`)
- **`promiseText`:** `"Impulsaremos y sancionaremos una Ley de Financiamiento Universitario para garantizar por ley la actualización por inflación del presupuesto y los salarios docentes de las universidades nacionales."`
- **`auditNotes`:** Lousteau lideró en el Senado la sanción de la Ley 27.757 en 2024 (vetada por el Decreto 879/2024) y respaldó la nueva Ley 27.795 en 2025, cuyo veto presidencial (Decreto 647/2025) fue rechazado por dos tercios en ambas cámaras en octubre de 2025. No obstante, el Ejecutivo promulgó la ley suspendiendo su aplicación práctica mediante el Decreto 759/2025; a diciembre de 2026 la ejecución efectiva de las partidas continúa judicializada, con fallo de primera instancia y dictamen fiscal ante Cámara (noviembre 2026) contrarios al decreto suspensivo.
- **`officialProof`:** Ley N° 27.757 (veto Decreto N° 879/2024), Ley N° 27.795 (insistencia legislativa de octubre 2025 tras Decreto N° 647/2025), Decreto N° 759/2025 y dictamen de la Fiscalía General ante la Cámara Contencioso Administrativo Federal (noviembre 2026).
- **`sourceUrl`:** `https://www.senado.gob.ar`

### 9. Juan Grabois — Sanción del Salario Básico Universal (SBU)
- **`id`:** `grabois-salario-basico-universal`
- **`candidate`:** `Juan Grabois`
- **`party`:** `Frente Patria Grande / Unión por la Patria`
- **`category`:** `Social`
- **`dateMade`:** `Mayo 2022`
- **`status`:** `en_pausa` (`En pausa`)
- **`promiseText`:** `"Impulsaremos la sanción de un Salario Básico Universal equivalente a la Canasta Básica Alimentaria para trabajadores informales, desocupados y sectores de la economía popular."`
- **`auditNotes`:** El proyecto fue presentado formalmente en la Cámara de Diputados en mayo de 2022 por los legisladores de Frente Patria Grande y sostenido por Grabois durante su precandidatura presidencial de 2023 y su mandato como diputado nacional iniciado en diciembre de 2025. Al cierre de 2026, la iniciativa no obtuvo dictamen de comisión ni tratamiento en el recinto, sin respaldo mayoritario en el Congreso ni viabilidad fiscal bajo la administración vigente.
- **`officialProof`:** Proyecto de Ley de Salario Básico Universal presentado por el bloque Frente Patria Grande en la HCDN (mayo 2022) y registros parlamentarios de comisiones sin dictamen hasta diciembre de 2026.
- **`sourceUrl`:** `https://www.hcdn.gob.ar`

### 10. Myriam Bregman — Reducción de la jornada laboral a 6 horas diarias sin rebaja salarial
- **`id`:** `bregman-jornada-laboral-seis-horas`
- **`candidate`:** `Myriam Bregman`
- **`party`:** `PTS / Frente de Izquierda - Unidad (FIT-U)`
- **`category`:** `Trabajo`
- **`dateMade`:** `Mayo 2022`
- **`status`:** `en_pausa` (`En pausa`)
- **`promiseText`:** `"Promoveremos en el Congreso la reducción de la jornada laboral a 6 horas diarias y 30 semanales sin rebaja salarial en grandes empresas para repartir las horas de trabajo y crear empleo genuino."`
- **`auditNotes`:** Myriam Bregman y el bloque del FIT-U ingresaron formalmente los proyectos de reducción de jornada en la Cámara de Diputados y defendieron la iniciativa en debates de comisión y campañas electorales de 2023 y 2025. Sin embargo, los expedientes no alcanzaron dictamen de mayoría ni media sanción; por el contrario, en febrero de 2026 el Congreso sancionó la Ley 27.802 de Modernización Laboral orientada a la flexibilización de esquemas de contratación y jornada.
- **`officialProof`:** Expedientes HCDN N° 2368-D-2022, 2736-D-2022 y 2740-D-2022 radicados en la Comisión de Legislación del Trabajo (sin dictamen) y Ley N° 27.802 (B.O. 06/03/2026).
- **`sourceUrl`:** `https://www.hcdn.gob.ar`

---

## Bloque JSON Estructurado (Listo para Integración en `src/data/promises.json`)

> **Nota de integración:** `src/data/promises.json` utiliza `coalition`, `role`, `statedAt` y `votes` además de los campos del esquema solicitado (`party`, `dateMade`). El bloque a continuación incluye el esquema solicitado en el brief y los campos compatibles (`coalition`, `role`, `statedAt`, `votes`) para facilitar el merge directo sin transformación manual.

```json
[
  {
    "id": "menem-recorte-gastos-hcdn",
    "candidate": "Martín Menem",
    "party": "La Libertad Avanza",
    "coalition": "La Libertad Avanza",
    "role": "Presidente de la Cámara de Diputados de la Nación",
    "category": "Institucional",
    "promiseText": "\"Aplicaremos un plan de austeridad estricta en la Cámara de Diputados: recortaremos pasajes, eliminaremos salones VIP, subastaremos vehículos oficiales y reduciremos la planta y cargos jerárquicos.\"",
    "dateMade": "Diciembre 2023",
    "statedAt": "Asunción en la Presidencia de la HCDN y medidas de austeridad 2024",
    "status": "cumplida",
    "statusLabel": "Cumplida",
    "auditNotes": "Entre 2024 y 2025, la Presidencia de la HCDN redujo más de un 20% la emisión de pasajes aéreos para diputados, eliminó el acceso a salones VIP y los pasajes a exlegisladores, implantó control biométrico de presentismo y dio de baja contratos y cargos jerárquicos. Asimismo, subastó vehículos oficiales a través del Banco Ciudad y devolvió $7.000 millones no ejecutados al Tesoro Nacional al cierre de 2024.",
    "officialProof": "Resoluciones administrativas de la Presidencia de la HCDN sobre recorte de pasajes y salones VIP (marzo 2024), convenios de subasta pública vehicular con el Banco Ciudad (2024–2025) e informe presupuestario de devolución de $7.000 millones al Ministerio de Economía (diciembre 2024).",
    "sourceUrl": "https://www.hcdn.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "adorni-suspension-pauta-oficial",
    "candidate": "Manuel Adorni",
    "party": "La Libertad Avanza",
    "coalition": "La Libertad Avanza",
    "role": "Referente de La Libertad Avanza (ex Jefe de Gabinete y ex Vocero Presidencial)",
    "category": "Economía",
    "promiseText": "\"Queda suspendida la pauta oficial nacional a los medios de comunicación: no se destinarán recursos del Tesoro a financiar campañas publicitarias onerosas del Estado.\"",
    "dateMade": "Diciembre 2023",
    "statedAt": "Conferencias de Vocería Presidencial y Secretaría de Comunicación y Medios",
    "status": "cumplida",
    "statusLabel": "Cumplida",
    "auditNotes": "Al inicio de la gestión se suspendió por un año la publicidad oficial onerosa de la Administración Central mediante el Decreto 89/2023. Como Secretario de Comunicación y Medios y luego Jefe de Gabinete, Adorni firmó y sostuvo las prórrogas sucesivas (Resolución 7147/2024 y extensión hacia 2026), manteniendo en cero la pauta de Administración Central, aunque sectores opositores cuestionaron el gasto publicitario de empresas estatales como YPF y Banco Nación.",
    "officialProof": "Decreto N° 89/2023 del Poder Ejecutivo Nacional y Resolución N° 7147/2024 de la Secretaría de Comunicación y Medios (y prórroga de fines de 2025) publicadas en el Boletín Oficial.",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "adorni-asuncion-banca-legislador-caba",
    "candidate": "Manuel Adorni",
    "party": "La Libertad Avanza",
    "coalition": "La Libertad Avanza",
    "role": "Referente de La Libertad Avanza (ex Jefe de Gabinete y ex Vocero Presidencial)",
    "category": "Institucional",
    "promiseText": "\"Mi candidatura en la Ciudad de Buenos Aires no es testimonial: voy a renunciar a mi cargo en el Ejecutivo para asumir la banca en la Legislatura porteña.\"",
    "dateMade": "Mayo 2025",
    "statedAt": "Campaña electoral de Legisladores de la Ciudad Autónoma de Buenos Aires 2025",
    "status": "incumplida",
    "statusLabel": "Incumplida",
    "auditNotes": "Tras encabezar la lista ganadora de La Libertad Avanza en las elecciones legislativas porteñas de mayo de 2025, Adorni no tomó posesión de su banca en la Legislatura de la CABA. En noviembre de 2025 fue designado Jefe de Gabinete de Ministros de la Nación en reemplazo de Guillermo Francos, cargo al que renunció el 27 de junio de 2026 sin haberse incorporado al cuerpo legislativo porteño.",
    "officialProof": "Proclamación electoral de la Ciudad Autónoma de Buenos Aires (mayo 2025), decreto de designación como Jefe de Gabinete de Ministros (noviembre 2025, Boletín Oficial) y carta de renuncia del 27 de junio de 2026.",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "santilli-presupuesto-reforma-laboral-2026",
    "candidate": "Diego Santilli",
    "party": "La Libertad Avanza",
    "coalition": "La Libertad Avanza",
    "role": "Jefe de Gabinete de Ministros de la Nación",
    "category": "Trabajo",
    "promiseText": "\"Articularemos consensos con los gobernadores y los bloques dialoguistas del Congreso para aprobar el Presupuesto 2026 con equilibrio fiscal y sancionar la reforma de modernización laboral.\"",
    "dateMade": "Noviembre 2025",
    "statedAt": "Asunción como Ministro del Interior y ronda bilateral con gobernadores",
    "status": "cumplida",
    "statusLabel": "Cumplida",
    "auditNotes": "Tras asumir como Ministro del Interior en noviembre de 2025 —y luego como Jefe de Gabinete en junio de 2026—, Santilli condujo rondas bilaterales con gobernadores provinciales que permitieron asegurar mayorías legislativas para las reformas de segunda generación. El Congreso sancionó el Presupuesto 2026 en diciembre de 2025 y la Ley de Modernización Laboral en febrero de 2026, cumpliendo ambos objetivos legislativos centrales del Ejecutivo.",
    "officialProof": "Ley N° 27.798 (Presupuesto General 2026, sancionada el 26/12/2025, Decreto N° 932/2025, B.O. N° 35.822 del 02/01/2026) y Ley N° 27.802 (Ley de Modernización Laboral, sancionada el 27/02/2026, B.O. N° 35.865 del 06/03/2026).",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "cfk-reorganizacion-pj-oposicion-unificada",
    "candidate": "Cristina Fernández de Kirchner",
    "party": "Partido Justicialista / Unión por la Patria",
    "coalition": "Partido Justicialista / Unión por la Patria",
    "role": "Presidenta del Partido Justicialista Nacional (sin cargo estatal)",
    "category": "Institucional",
    "promiseText": "\"Asumimos la conducción del Partido Justicialista para enderezar lo que se torció, reorganizar al peronismo en todo el país y construir un programa opositor unificado sin fugas legislativas.\"",
    "dateMade": "Diciembre 2024",
    "statedAt": "Acto de asunción en la Presidencia del PJ Nacional (UMET, 11/12/2024)",
    "status": "en_pausa",
    "statusLabel": "En pausa",
    "auditNotes": "Tras asumir la presidencia del PJ Nacional el 11 de diciembre de 2024 por la lista Primero la Patria, la conducción partidaria mantuvo tensiones abiertas con gobernadores justicialistas y bloques provinciales que acompañaron iniciativas del Ejecutivo nacional. Desde junio de 2025, el fallo firme de la Corte Suprema en la causa Vialidad —que ratificó su inhabilitación perpetua para cargos públicos— limitó su proyección electoral y dejó en suspenso la unificación orgánica del espacio.",
    "officialProof": "Resolución de proclamación de la Junta Electoral del PJ Nacional (noviembre 2024), discurso de asunción en UMET (11/12/2024) y sentencia firme de la Corte Suprema de Justicia de la Nación en la causa Vialidad (junio 2025).",
    "sourceUrl": "https://www.cfkargentina.com",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "massa-inflacion-3-por-ciento-abril-2023",
    "candidate": "Sergio Massa",
    "party": "Frente Renovador / Unión por la Patria",
    "coalition": "Frente Renovador / Unión por la Patria",
    "role": "Referente del Frente Renovador (sin cargo estatal)",
    "category": "Economía",
    "promiseText": "\"Nuestro objetivo es recorrer un sendero descendente de precios para llegar al mes de abril de 2023 con una inflación mensual que tenga el 3 por delante.\"",
    "dateMade": "Noviembre 2022",
    "statedAt": "Entrevista radial (Futurock) como Ministro de Economía de la Nación",
    "status": "incumplida",
    "statusLabel": "Incumplida",
    "auditNotes": "La meta comunicada públicamente por Massa como Ministro de Economía en noviembre de 2022 no se cumplió: lejos de desacelerarse hacia el 3% mensual, la inflación se aceleró durante el primer cuatrimestre de 2023 y cerró abril de ese año en 8,4% mensual (108,8% interanual) según el INDEC. Posteriormente, el entonces ministro calificó la cifra como una aspiración afectada por el impacto macroeconómico de la sequía.",
    "officialProof": "Informe Técnico del Índice de Precios al Consumidor (IPC) del INDEC correspondiente a abril de 2023 (variación mensual: 8,4%; interanual: 108,8%).",
    "sourceUrl": "https://www.indec.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "massa-eliminacion-ganancias-cuarta-categoria",
    "candidate": "Sergio Massa",
    "party": "Frente Renovador / Unión por la Patria",
    "coalition": "Frente Renovador / Unión por la Patria",
    "role": "Referente del Frente Renovador (sin cargo estatal)",
    "category": "Trabajo",
    "promiseText": "\"Enviaremos una ley al Congreso para eliminar la cuarta categoría del Impuesto a las Ganancias para trabajadores en relación de dependencia y jubilados.\"",
    "dateMade": "Septiembre 2023",
    "statedAt": "Anuncio en el Ministerio de Economía y envío de proyecto al Congreso",
    "status": "cumplida",
    "statusLabel": "Cumplida",
    "auditNotes": "En septiembre de 2023, el Ministerio de Economía remitió el proyecto al Congreso, que lo sancionó como Ley 27.725 (promulgada en octubre de 2023), fijando un piso exento equivalente a 15 Salarios Mínimos, Vitales y Móviles. El compromiso legislativo se cumplió durante su gestión, aunque la medida fue posteriormente revertida en 2024 por la administración de Javier Milei mediante la Ley 27.743 (Paquete Fiscal).",
    "officialProof": "Ley N° 27.725 sancionada por el Congreso de la Nación en septiembre de 2023 y promulgada en octubre de 2023 en el Boletín Oficial (modificada luego por Ley N° 27.743 en 2024).",
    "sourceUrl": "https://www.boletinoficial.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "lousteau-ley-financiamiento-universitario",
    "candidate": "Martín Lousteau",
    "party": "Unión Cívica Radical (UCR)",
    "coalition": "Unión Cívica Radical (UCR)",
    "role": "Diputado de la Nación Argentina",
    "category": "Educación",
    "promiseText": "\"Impulsaremos y sancionaremos una Ley de Financiamiento Universitario para garantizar por ley la actualización por inflación del presupuesto y los salarios docentes de las universidades nacionales.\"",
    "dateMade": "Mayo 2024",
    "statedAt": "Sesiones del Senado de la Nación y presidencia del Comité Nacional UCR",
    "status": "en_progreso",
    "statusLabel": "En progreso",
    "auditNotes": "Lousteau lideró en el Senado la sanción de la Ley 27.757 en 2024 (vetada por el Decreto 879/2024) y respaldó la nueva Ley 27.795 en 2025, cuyo veto presidencial (Decreto 647/2025) fue rechazado por dos tercios en ambas cámaras en octubre de 2025. No obstante, el Ejecutivo promulgó la ley suspendiendo su aplicación práctica mediante el Decreto 759/2025; a diciembre de 2026 la ejecución efectiva de las partidas continúa judicializada, con fallo de primera instancia y dictamen fiscal ante Cámara (noviembre 2026) contrarios al decreto suspensivo.",
    "officialProof": "Ley N° 27.757 (veto Decreto N° 879/2024), Ley N° 27.795 (insistencia legislativa de octubre 2025 tras Decreto N° 647/2025), Decreto N° 759/2025 y dictamen de la Fiscalía General ante la Cámara Contencioso Administrativo Federal (noviembre 2026).",
    "sourceUrl": "https://www.senado.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "grabois-salario-basico-universal",
    "candidate": "Juan Grabois",
    "party": "Frente Patria Grande / Unión por la Patria",
    "coalition": "Frente Patria Grande / Unión por la Patria",
    "role": "Diputado de la Nación Argentina",
    "category": "Social",
    "promiseText": "\"Impulsaremos la sanción de un Salario Básico Universal equivalente a la Canasta Básica Alimentaria para trabajadores informales, desocupados y sectores de la economía popular.\"",
    "dateMade": "Mayo 2022",
    "statedAt": "Presentación legislativa Frente Patria Grande, campaña 2023 y mandato HCDN",
    "status": "en_pausa",
    "statusLabel": "En pausa",
    "auditNotes": "El proyecto fue presentado formalmente en la Cámara de Diputados en mayo de 2022 por los legisladores de Frente Patria Grande y sostenido por Grabois durante su precandidatura presidencial de 2023 y su mandato como diputado nacional iniciado en diciembre de 2025. Al cierre de 2026, la iniciativa no obtuvo dictamen de comisión ni tratamiento en el recinto, sin respaldo mayoritario en el Congreso ni viabilidad fiscal bajo la administración vigente.",
    "officialProof": "Proyecto de Ley de Salario Básico Universal presentado por el bloque Frente Patria Grande en la HCDN (mayo 2022) y registros parlamentarios de comisiones sin dictamen hasta diciembre de 2026.",
    "sourceUrl": "https://www.hcdn.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  },
  {
    "id": "bregman-jornada-laboral-seis-horas",
    "candidate": "Myriam Bregman",
    "party": "PTS / Frente de Izquierda - Unidad (FIT-U)",
    "coalition": "PTS / Frente de Izquierda - Unidad (FIT-U)",
    "role": "Diputada de la Nación Argentina",
    "category": "Trabajo",
    "promiseText": "\"Promoveremos en el Congreso la reducción de la jornada laboral a 6 horas diarias y 30 semanales sin rebaja salarial en grandes empresas para repartir las horas de trabajo y crear empleo genuino.\"",
    "dateMade": "Mayo 2022",
    "statedAt": "Proyectos en la HCDN, Debate Presidencial 2023 y mandato legislativo",
    "status": "en_pausa",
    "statusLabel": "En pausa",
    "auditNotes": "Myriam Bregman y el bloque del FIT-U ingresaron formalmente los proyectos de reducción de jornada en la Cámara de Diputados y defendieron la iniciativa en debates de comisión y campañas electorales de 2023 y 2025. Sin embargo, los expedientes no alcanzaron dictamen de mayoría ni media sanción; por el contrario, en febrero de 2026 el Congreso sancionó la Ley 27.802 de Modernización Laboral orientada a la flexibilización de esquemas de contratación y jornada.",
    "officialProof": "Expedientes HCDN N° 2368-D-2022, 2736-D-2022 y 2740-D-2022 radicados en la Comisión de Legislación del Trabajo (sin dictamen) y Ley N° 27.802 (B.O. 06/03/2026).",
    "sourceUrl": "https://www.hcdn.gob.ar",
    "votes": { "fulfilled": 0, "inProgress": 0, "broken": 0 }
  }
]
```
