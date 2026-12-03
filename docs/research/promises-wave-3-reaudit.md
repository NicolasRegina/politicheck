# Promesómetro — Re-auditoría Integral de Fin de 2026 (`prom-1` a `prom-20`)

- **Fecha de corte de auditoría:** 2 de diciembre de 2026
- **Alcance:** Re-auditoría documental de las 20 promesas fundacionales (`prom-1` a `prom-20`) en `src/data/promises.json` frente a fuentes primarias actualizadas a diciembre de 2026 y sincronización de cargos/coaliciones con `src/data/politicians.ts` tras las elecciones legislativas nacionales y porteñas de 2025.
- **Fuentes primarias consultadas:** Boletín Oficial de la República Argentina, Secretaría de Hacienda (MECON), Banco Central de la República Argentina (BCRA), Cámara Nacional Electoral, Honorable Congreso de la Nación (HCDN y Senado), Poder Judicial de la Nación (Cámara Nacional en lo Contencioso Administrativo Federal), Gobierno de la Ciudad de Buenos Aires, Dirección General de Cultura y Educación (DGCyE PBA), Banco Provincia, Observatorio de Seguridad Pública de Santa Fe y Gobierno de la Provincia de Córdoba.

---

## Tabla Resumen de Cambios Propuestos

| ID | Candidato/a | `status` anterior → propuesto | `role` anterior → propuesto | Motivo principal del cambio |
|---|---|---|---|---|
| `prom-1` | Javier Milei | `cumplida` → `cumplida` *(sin cambio)* | Presidente de la Nación *(sin cambio)* | Actualizar `officialProof` y `auditNotes` con cierres oficiales 2024, 2025 y acumulado a octubre 2026 de la Secretaría de Hacienda. |
| `prom-2` | Javier Milei | `en_pausa` → `en_pausa` *(sin cambio)* | Presidente de la Nación *(sin cambio)* | Actualizar `statusLabel`, `officialProof` y `auditNotes`: fin de las LEFI, reforma de la Carta Orgánica del BCRA (noviembre 2026) que prohíbe financiar al Tesoro y competencia de monedas sin cierre literal de la entidad. |
| `prom-3` | Javier Milei | `cumplida` → `cumplida` *(sin cambio)* | Presidente de la Nación *(sin cambio)* | Actualizar `statusLabel` (`Cumplida (Implementada en oct 2025)`) y notas tras el debut efectivo de la BUP en las elecciones legislativas del 26/10/2025. |
| `prom-4` | Javier Milei | `en_progreso` → `en_progreso` *(sin cambio)* | Presidente de la Nación *(sin cambio)* | Incorporar bajas permanentes del Decreto 526/2025 (soja 26%, maíz 9,5%, girasol 5,5%, carnes 5%) y cronograma del Decreto 423/2026 (trigo 5,5% y sendero 2027–2028). |
| `prom-5` | Victoria Villarruel | `en_progreso` → `en_progreso` *(sin cambio)* | Vicepresidenta de la Nación → Vicepresidenta de la Nación y Presidenta del Senado | Actualizar con el arribo efectivo de los primeros 12 cazas F-16 a Río Cuarto (6 en dic 2025 y 6 el 30/09/2026) y obras en Tandil. |
| `prom-6` | Victoria Villarruel | `en_progreso` → `en_progreso` *(sin cambio)* | Vicepresidenta de la Nación → Vicepresidenta de la Nación y Presidenta del Senado | Precisar rol institucional y persistencia de la agenda soberana en el Senado frente a diferencias públicas con Cancillería. |
| `prom-7` | Patricia Bullrich | `cumplida` → `cumplida` *(sin cambio)* | **Ministra de Seguridad Nacional → Senadora Nacional y Presidenta del Bloque LLA** | **Cambio de cargo y coalición** (renuncia Dec. 851/2025; afiliación a LLA en may 2025; asunción Senado 10/12/2025). Incorporar validación judicial de la Sala III (mar/abr 2026) sobre la Res. 943/2023 y continuidad bajo Alejandra Monteoliva. |
| `prom-8` | Patricia Bullrich | **`en_progreso` → `cumplida`** | **Ministra de Seguridad Nacional → Senadora Nacional y Presidenta del Bloque LLA** | **Cambio de estado, cargo y coalición.** El Plan Bandera y el aislamiento federal se ejecutaron de modo sostenido (2024–2026) con reducción estructural >70% en homicidios en Rosario respecto de 2022–2023 (91 en 2024; ~116 en 2025). |
| `prom-9` | Jorge Macri | `cumplida` → `cumplida` *(sin cambio)* | Jefe de Gobierno CABA → Jefe de Gobierno de la Ciudad Autónoma de Buenos Aires | Sincronizar `coalition` (`Propuesta Republicana (PRO)`) y actualizar cifras de 2025–2026 (>1.000 desalojos/inmuebles recuperados, operativos contra manteros y reestructuración ministerial). |
| `prom-10` | Jorge Macri | `en_progreso` → `en_progreso` *(sin cambio)* | Jefe de Gobierno CABA → Jefe de Gobierno de la Ciudad Autónoma de Buenos Aires | Sincronizar `coalition` y actualizar obra efectiva: postergación del viaducto elevado y habilitación de los PBN García Lorca (Caballito) e Irigoyen ("Fortín de Villa Luro", dic 2026). |
| `prom-11` | Juan Schiaretti | `en_progreso` → `en_progreso` *(sin cambio)* | **Referente Federal → Diputado de la Nación Argentina** | **Cambio de cargo y coalición** (`Hacemos / Provincias Unidas`). Electo en oct 2025 por Córdoba, juró en feb 2026; actualizar referencia del bloque parlamentario a *Provincias Unidas*. |
| `prom-12` | Axel Kicillof | `cumplida` → `cumplida` *(sin cambio)* | Gobernador de Buenos Aires → Gobernador de la Provincia de Buenos Aires | Actualizar meta superada a **327 nuevos edificios escolares** (hito 300 en marzo 2026) y vigencia de la "Compensación FONID/Conectividad" en paritarias 2026 junto a la demanda ante la CSJN. |
| `prom-13` | Axel Kicillof | `cumplida` → `cumplida` *(sin cambio)* | Gobernador de Buenos Aires → Gobernador de la Provincia de Buenos Aires | Actualizar base de usuarios de Cuenta DNI a **más de 10 millones** (Banco Provincia) y continuidad de promociones 2025–2026. |
| `prom-14` | Mauricio Macri | `cumplida` → `cumplida` *(sin cambio)* | Presidente del PRO → Presidente del PRO (ex Presidente de la Nación) | Actualizar desempeño parlamentario 2025–2026 del PRO (acompañamiento en Presupuesto, suspensión de PASO y agenda económica con negociaciones directas con Casa Rosada). |
| `prom-15` | Horacio Rodríguez Larreta | `en_progreso` → `en_progreso` *(sin cambio)* | **Referente de Centro → Legislador de la Ciudad Autónoma de Buenos Aires** | **Cambio de cargo y coalición** (`Movimiento al Desarrollo / Volvamos Buenos Aires`). Asumió su banca porteña el 10/12/2025 (bloque Confianza y Desarrollo). |
| `prom-16` | Leandro Santoro | `en_pausa` → `en_pausa` *(sin cambio)* | **Diputado Nacional → Legislador de la Ciudad Autónoma de Buenos Aires** | **Cambio de cargo y coalición** (`Es Ahora Buenos Aires / Unión por la Patria`). Asumió su banca en la Legislatura porteña el 10/12/2025; el Expte. 1422-D-2024 sigue sin dictamen. |
| `prom-17` | Federico Sturzenegger | `cumplida` → `cumplida` *(sin cambio)* | Ministro de Desregulación y Transformación del Estado *(sin cambio)* | Actualizar con Decreto 1149/2024, Resolución 48/2025 (baja de contratos sin aprobación desde jul 2025, >90% de aprobación en SEP) y **más de 1.300 normas matrices** derogadas o modificadas. |
| `prom-18` | Luis Caputo | **`en_progreso` → `cumplida`** | Ministro de Economía de la Nación *(sin cambio)* | **Cambio de estado.** En abril de 2025 (Comunicación BCRA "A" 8226) se levantó el cepo para personas físicas, se instauraron bandas cambiarias (ajustadas por IPC desde ene 2026) y se saneó/recapitalizó el balance del BCRA con fin de pasivos remunerados y acuerdo FMI (USD 20.000M). |
| `prom-19` | Maximiliano Pullaro | `cumplida` → `cumplida` *(sin cambio)* | Gobernador de la Provincia de Santa Fe *(sin cambio)* | Sincronizar `coalition` (`UCR / Unidos para Cambiar Santa Fe / Provincias Unidas`) y actualizar datos OSP 2024–2026 (91 homicidios en Rosario en 2024, ~116 en 2025) y avance del penal de máxima seguridad "El Infierno" (Piñero). |
| `prom-20` | Martín Llaryora | **`en_progreso` → `cumplida`** | Gobernador de la Provincia de Córdoba *(sin cambio)* | **Cambio de estado** y sincronización de `coalition` (`Hacemos Unidos por Córdoba / Provincias Unidas`). 326 municipios/comunas adheridos (>90% de la población), >233 Guardias Locales activas con pistolas Byrna y obra pública sostenida con superávit. |

---

## Verificación Detallada por Promesa

### `prom-1` — Javier Milei (Déficit fiscal cero)
- **Verificación documental (Dic 2026):** La Secretaría de Hacienda del Ministerio de Economía registró superávit primario y financiero anual consecutivo en 2024 (~1,8% PBI primario y ~0,3% financiero), en 2025 (~1,5%–1,6% PBI primario y ~0,4% financiero) y en el acumulado de los primeros 10 meses de 2026 (~1,4% PBI primario y ~0,4% financiero; solo octubre de 2026 arrojó superávit primario de \$1.931.156 millones y financiero de \$1.578.627 millones).
- **Fuentes primarias:** `https://www.argentina.gob.ar/economia/hacienda`, `https://www.boletinoficial.gob.ar`
- **Propuesta de actualización:**
  - `role`: Sin cambios (`"Presidente de la Nación"` o `"Presidente de la Nación Argentina"` para alinear con `politicians.ts`).
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida (en vigencia 2024–2026)"`
  - `officialProof`: `"Secretaría de Hacienda de la Nación (MECON): Superávit primario y financiero consecutivo en 2024 (1,8% y 0,3% del PBI), 2025 (~1,5% y ~0,4% del PBI) y acumulado enero-octubre 2026 (~1,4% y ~0,4% del PBI)."`
  - `auditNotes`: `"El Sector Público Nacional encadenó tres ejercicios consecutivos con superávit financiero sostenido mediante la contención del gasto primario, el recorte de transferencias discrecionales y obra pública nacional, manteniendo el ancla fiscal pese a la eliminación del Impuesto PAÍS y rebajas impositivas parciales."`

---

### `prom-2` — Javier Milei (Cierre del BCRA y competencia de monedas)
- **Verificación documental (Dic 2026):** El Banco Central no fue cerrado ni disuelto y continúa operando bajo la presidencia de Santiago Bausili. Sin embargo, el esquema monetario registró dos hitos estructurales en 2025–2026: la finalización de la etapa de transición de las LEFI (pasivos remunerados saneados) y la **sanción por el Congreso, a fines de noviembre de 2026, de la reforma de la Carta Orgánica del BCRA**, que prohíbe de forma absoluta el financiamiento monetario al Tesoro, provincias y municipios y restablece la preservación del valor de la moneda como mandato excluyente, en un entorno de competencia de monedas ("dolarización endógena").
- **Fuentes primarias:** `https://www.bcra.gob.ar`, `https://www.argentina.gob.ar`
- **Propuesta de actualización:**
  - `role`: Sin cambios.
  - `status`: `"en_pausa"` (sin cambio; la promesa explícita incluía el cierre del Banco Central, sustituido por una reforma legal de independencia).
  - `statusLabel`: `"En pausa / Reforma sin cierre del BCRA"`
  - `officialProof`: `"Saneamiento de pasivos remunerados (fin de pases pasivos y etapa LEFI, BCRA) y sanción parlamentaria de la reforma de la Carta Orgánica del BCRA (noviembre 2026) con prohibición absoluta de financiamiento al Tesoro."`
  - `auditNotes`: `"El Banco Central no fue cerrado y sigue operativo bajo la conducción de Santiago Bausili, pero en noviembre de 2026 el Congreso reformó su Carta Orgánica para prohibir definitivamente la emisión destinada a financiar al Tesoro. En lugar de una dolarización forzosa, el Gobierno implementó un esquema de competencia de monedas y peso escaso."`

---

### `prom-3` — Javier Milei (Boleta Única de Papel)
- **Verificación documental (Dic 2026):** La Ley 27.781 (sancionada el 1/10/2024 y promulgada por Decreto 915/2024) dejó de ser únicamente una sanción legal: **debutó oficialmente en las elecciones legislativas nacionales del 26 de octubre de 2025**, con impresión y provisión estatal única y sin casillero de lista completa, eliminando el robo o faltante de boletas partidarias.
- **Fuentes primarias:** `https://www.boletinoficial.gob.ar` (Ley 27.781 / Decreto 915/2024), `https://www.electoral.gov.ar`, `https://www.argentina.gob.ar`
- **Propuesta de actualización:**
  - `role`: Sin cambios.
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida (Implementada en oct 2025)"`
  - `officialProof`: `"Ley 27.781 (Decreto 915/2024) y debut operativo de la Boleta Única de Papel en las elecciones legislativas nacionales del 26 de octubre de 2025 (Cámara Nacional Electoral)."`
  - `auditNotes`: `"Aprobada en octubre de 2024, la Boleta Única de Papel (BUP) de provisión estatal tuvo su primera aplicación nacional en los comicios legislativos del 26 de octubre de 2025, reemplazando definitivamente el sistema tradicional de boletas partidarias múltiples."`

---

### `prom-4` — Javier Milei (Eliminación de retenciones al campo)
- **Verificación documental (Dic 2026):** Entre 2025 y 2026 el Poder Ejecutivo dictó dos decretos centrales de reducción de Derechos de Exportación: (1) **Decreto 526/2025** (anunciado en la Exposición Rural de julio de 2025 y oficializado en agosto), que estableció bajas permanentes —soja de 33% a 26% (subproductos a 24,5%), maíz y sorgo de 12% a 9,5%, girasol de 7,5% a 5,5% y carnes vacuna/aviar de 6,75% a 5%—; y (2) **Decreto 423/2026** (tras anuncios de mayo de 2026), que bajó trigo y cebada a 5,5% desde junio de 2026 y fijó un cronograma escalonado para 2027–2028 (llevando soja al 15%, maíz/sorgo al 5,5% y girasol al 3% a fines de 2028). No obstante, la eliminación absoluta aún no se concretó y permanece supeditada al equilibrio fiscal.
- **Fuentes primarias:** `https://www.boletinoficial.gob.ar` (Decretos 697/2024, 526/2025 y 423/2026), `https://www.argentina.gob.ar/agricultura`
- **Propuesta de actualización:**
  - `role`: Sin cambios.
  - `status`: `"en_progreso"` (sin cambio).
  - `statusLabel`: `"En progreso / Bajas permanentes y sendero 2027–2028"`
  - `officialProof`: `"Decretos 697/2024, 526/2025 (bajas permanentes en soja, maíz, girasol y carnes) y 423/2026 (baja inmediata de trigo/cebada al 5,5% y cronograma escalonado 2027–2028) en Boletín Oficial."`
  - `auditNotes`: `"Tras eliminar retenciones a lácteos y economías regionales en 2024, el Ejecutivo aplicó bajas permanentes en agosto de 2025 (soja al 26%, maíz al 9,5%, carnes al 5%) y fijó en 2026 un cronograma de reducciones progresivas hasta fines de 2028 (trigo ya en 5,5%), aunque los granos principales mantienen alícuotas vigentes sujetas al superávit fiscal."`

---

### `prom-5` — Victoria Villarruel (Reequipamiento de las FFAA y jerarquización salarial)
- **Verificación documental (Dic 2026):** Del contrato de 24 cazas F-16 Fighting Falcon adquiridos a Dinamarca (Decreto 314/2024), **ya arribaron al país 12 aeronaves (50% de la flota)**: un primer lote de 6 aviones en diciembre de 2025 y un segundo lote de 6 (4 F-16AM y 2 F-16BM) el 30 de septiembre de 2026 en el Área Material Río Cuarto (Córdoba), que funciona como base operativa transitoria mientras avanzan las obras de adecuación estándar OTAN en la VI Brigada Aérea de Tandil.
- **Fuentes primarias:** `https://www.boletinoficial.gob.ar` (Decreto 314/2024), `https://www.argentina.gob.ar/defensa`
- **Propuesta de actualización:**
  - `role`: `"Vicepresidenta de la Nación y Presidenta del Senado"` (alineado con `politicians.ts`).
  - `status`: `"en_progreso"` (sin cambio; resta recibir los 12 cazas restantes y completar la adecuación de Tandil y equipamiento naval).
  - `statusLabel`: `"En progreso / 12 de 24 F-16 en el país"`
  - `officialProof`: `"Decreto 314/2024, arribo de los primeros 12 cazas F-16 Fighting Falcon al Área Material Río Cuarto (diciembre 2025 y 30 de septiembre de 2026) y resoluciones salariales conjuntas MD-ME."`
  - `auditNotes`: `"La Fuerza Aérea incorporó la mitad de la flota comprometida (12 de 24 cazas F-16 recibidos entre diciembre de 2025 y septiembre de 2026 en Río Cuarto) mientras se ejecutan obras de infraestructura en la VI Brigada Aérea de Tandil. Continúan los reclamos por actualización salarial militar y modernización de medios navales."`

---

### `prom-6` — Victoria Villarruel (Causa Malvinas como política de Estado)
- **Verificación documental (Dic 2026):** Victoria Villarruel continúa como Vicepresidenta de la Nación y Presidenta del Senado. Sostuvo de manera consistente una agenda de reivindicación soberana en el Senado y actos institucionales (reclamando negociación Estado a Estado y rechazando la autodeterminación isleña), marcando públicamente diferencias frente a gestos o acuerdos de flexibilización impulsados por Cancillería con el Reino Unido.
- **Fuentes primarias:** `https://www.senado.gob.ar`, `https://www.cancilleria.gob.ar`
- **Propuesta de actualización:**
  - `role`: `"Vicepresidenta de la Nación y Presidenta del Senado"` (alineado con `politicians.ts`).
  - `status`: `"en_progreso"` (sin cambio).
  - `statusLabel`: `"En progreso / Agenda soberana en el Senado"`
  - `officialProof`: `"Presentaciones oficiales ante el Comité Especial de Descolonización (C-24) de la ONU y pronunciamientos institucionales de la Presidencia del Senado (2024–2026)."`
  - `auditNotes`: `"Desde la Presidencia del Senado, Villarruel mantuvo una agenda constante de reivindicación soberana y homenajes a excombatientes, aunque sus posicionamientos evidenciaron tensiones reiteradas con la estrategia diplomática de Cancillería respecto del Reino Unido."`

---

### `prom-7` — Patricia Bullrich (Protocolo Antipiquetes)
- **Verificación documental (Dic 2026):**
  1. **Cambio institucional:** Patricia Bullrich se afilió formalmente a La Libertad Avanza en mayo de 2025, renunció al Ministerio de Seguridad a fines de noviembre de 2025 (formalizado por **Decreto 851/2025**, siendo sucedida por Alejandra Monteoliva) y asumió el **10 de diciembre de 2025** como **Senadora Nacional por CABA** y presidenta del bloque de LLA.
  2. **Hito judicial 2025–2026:** El 29 de diciembre de 2025, el juez federal Martín Cormick (Contencioso Administrativo N° 11) declaró nula la Resolución 943/2023 en un amparo del CELS. El Ejecutivo apeló con efecto suspensivo y, en **marzo/abril de 2026, la Sala III de la Cámara Nacional de Apelaciones en lo Contencioso Administrativo Federal revocó el fallo de primera instancia y validó la legalidad y constitucionalidad del Protocolo**, que siguió aplicándose bajo la gestión de Monteoliva.
- **Fuentes primarias:** `https://www.boletinoficial.gob.ar` (Resolución 943/2023 y Decreto 851/2025), `https://www.senado.gob.ar`, fallo Sala III CNACAF (2026).
- **Propuesta de actualización:**
  - `coalition`: `"La Libertad Avanza"` (antes `"La Libertad Avanza / PRO"`).
  - `role`: `"Senadora Nacional y Presidenta del Bloque LLA"` (antes `"Ministra de Seguridad Nacional"`).
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida (Validado por Cámara en 2026)"`
  - `officialProof`: `"Resolución 943/2023 del Ministerio de Seguridad, fallo de la Sala III de la Cámara Nacional en lo Contencioso Administrativo Federal (2026) que revocó la nulidad de primera instancia y continuidad operativa bajo la gestión de Alejandra Monteoliva."`
  - `auditNotes`: `"El Protocolo Antipiquetes diseñado por Bullrich se aplicó sistemáticamente en accesos a CABA y rutas nacionales entre 2024 y 2026. Tras un fallo adverso en primera instancia (diciembre de 2025), la Sala III de la Cámara Contencioso Administrativa validó su vigencia en 2026. Bullrich dejó el Ministerio por Decreto 851/2025 para asumir como Senadora Nacional por CABA."`

---

### `prom-8` — Patricia Bullrich (Plan Bandera en Rosario)
- **Verificación documental (Dic 2026):** Mismo cambio de `role` y `coalition` que en `prom-7`. En materia de resultados, los reportes del Observatorio de Seguridad Pública (OSP) de Santa Fe confirman un desplome estructural respecto de los picos de 2022–2023 (~406 y ~398–399 homicidios provinciales): en 2024 la provincia registró **176 homicidios** (**91** en el Departamento Rosario, caída >60%); en 2025 se observó un leve rebote interanual a **~210 homicidios** provinciales (**~116** en Rosario, tasa ~8,5 cada 100.000 habitantes), que igualmente representa una reducción superior al 70% frente a 2022–2023. El despliegue federal coordinado y el régimen federal de aislamiento de jefes narco continuaron activos durante 2026.
- **Fuentes primarias:** `https://www.argentina.gob.ar/seguridad`, `https://www.santafe.gob.ar` (Observatorio de Seguridad Pública), `https://www.boletinoficial.gob.ar` (Decreto 851/2025).
- **Propuesta de actualización:**
  - `coalition`: `"La Libertad Avanza"`
  - `role`: `"Senadora Nacional y Presidenta del Bloque LLA"`
  - `status`: **`"cumplida"`** (antes `"en_progreso"`).
  - `statusLabel`: `"Cumplida (Plan en vigencia y caída sostenida)"`
  - `officialProof`: `"Informes anuales y mensuales 2024–2026 del Observatorio de Seguridad Pública (OSP) de Santa Fe y balances operativos del Ministerio de Seguridad Nacional sobre el Comando Unificado Rosario."`
  - `auditNotes`: `"El despliegue sostenido de fuerzas federales y el régimen estricto de aislamiento para líderes narco en cárceles federales consolidaron una caída estructural superior al 70% en los homicidios de Rosario frente a 2022–2023 (91 casos en 2024 y ~116 en 2025). El operativo continuó en 2026 bajo Alejandra Monteoliva tras la asunción de Bullrich como Senadora."`

---

### `prom-9` — Jorge Macri (Orden del espacio público en CABA)
- **Verificación documental (Dic 2026):** La gestión porteña mantuvo y profundizó la política de orden público durante 2025–2026: erradicación sostenida de acampes y cortes crónicos, operativos masivos contra manteros y venta callejera irregular (Once, Retiro, Constitución, Av. Avellaneda, Parque Centenario) y más de **1.000 inmuebles usurpados recuperados/desalojados** hacia fines de 2026, junto con la supresión administrativa del Ministerio de Espacio Público (cuyas funciones fueron absorbidas por otras áreas). Organizaciones sociales y bloques opositores cuestionaron el impacto habitacional de los desalojos.
- **Fuentes primarias:** `https://buenosaires.gob.ar/espaciopublico`, `https://www.policiadelaciudad.gob.ar`
- **Propuesta de actualización:**
  - `coalition`: `"Propuesta Republicana (PRO)"` (antes `"Juntos por el Cambio / PRO"`, alineado con `politicians.ts`).
  - `role`: `"Jefe de Gobierno de la Ciudad Autónoma de Buenos Aires"` (alineado con `politicians.ts`).
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida (Operativos sostenidos 2024–2026)"`
  - `officialProof`: `"Informes oficiales del GCBA y Policía de la Ciudad (2024–2026): más de 1.000 propiedades desalojadas/recuperadas, despeje de manteros en polos comerciales y erradicación de acampes en plazas céntricas."`
  - `auditNotes`: `"La administración porteña erradicó acampes permanentes, desplegó operativos sostenidos contra manteros en Once, Retiro, Constitución y Av. Avellaneda y superó los 1.000 desalojos de inmuebles ocupados hacia fines de 2026, recibiendo críticas opositoras por la falta de soluciones habitacionales alternativas."`

---

### `prom-10` — Jorge Macri (Barreras del ferrocarril Sarmiento)
- **Verificación documental (Dic 2026):** Condicionado por el escenario fiscal y la paralización definitiva del soterramiento nacional, el GCBA **postergó el gran viaducto elevado** entre Caballito y Villa Luro y recondujo la promesa hacia una estrategia etapista de **pasos bajo nivel (PBN)**. En 2025–2026 se habilitaron el PBN de la calle **Federico García Lorca** (Caballito) y, a principios de **diciembre de 2026**, el PBN de la calle **Irigoyen ("Fortín de Villa Luro")**, aunque continúan existiendo múltiples barreras a nivel sobre la traza porteña del Sarmiento.
- **Fuentes primarias:** `https://buenosaires.gob.ar/infraestructura`
- **Propuesta de actualización:**
  - `coalition`: `"Propuesta Republicana (PRO)"`
  - `role`: `"Jefe de Gobierno de la Ciudad Autónoma de Buenos Aires"`
  - `status`: `"en_progreso"` (sin cambio; el viaducto fue postergado y la eliminación de barreras avanza de forma parcial por pasos bajo nivel).
  - `statusLabel`: `"En progreso / Pasos bajo nivel habilitados"`
  - `officialProof`: `"Habilitación del Paso Bajo Nivel Federico García Lorca (Caballito) e inauguración del Paso Bajo Nivel calle Irigoyen ('Fortín de Villa Luro', diciembre 2026) por el Ministerio de Movilidad e Infraestructura GCBA."`
  - `auditNotes`: `"El Gobierno porteño postergó el proyecto de viaducto elevado del Sarmiento por restricciones presupuestarias y priorizó pasos bajo nivel puntuales, inaugurando los cruces de García Lorca (Caballito) e Irigoyen (Villa Luro, diciembre de 2026), mientras persisten numerosas barreras activas en el oeste de la Ciudad."`

---

### `prom-11` — Juan Schiaretti (Retenciones y coparticipación federal)
- **Verificación documental (Dic 2026):** **Cambio de cargo y coalición.** En las elecciones legislativas nacionales del 26 de octubre de 2025, Schiaretti encabezó la lista de **Provincias Unidas** en Córdoba y resultó electo **Diputado de la Nación Argentina (2025–2029)**. Tras una intervención cardiovascular a fines de noviembre de 2025 y su alta médica en enero de 2026, juró y asumió su banca en **febrero de 2026** (renunciando al cobro de la dieta). Desde el bloque *Provincias Unidas* (~18 diputados), sostiene la agenda de eliminación definitiva de retenciones en un plazo de dos años, reparto federal de impuestos a los combustibles y promoción de biocombustibles.
- **Fuentes primarias:** `https://www.diputados.gov.ar`, Cámara Nacional Electoral (escrutinio octubre 2025).
- **Propuesta de actualización:**
  - `coalition`: `"Hacemos / Provincias Unidas"` (antes `"Hacemos por Nuestro País"`, alineado con `politicians.ts`).
  - `role`: `"Diputado de la Nación Argentina"` (antes `"Referente Federal"`).
  - `status`: `"en_progreso"` (sin cambio).
  - `statusLabel`: `"En debate / Bloque Provincias Unidas"`
  - `officialProof`: `"Asunción como Diputado Nacional por Córdoba (febrero 2026) e iniciativas parlamentarias del bloque Provincias Unidas sobre eliminación escalonada de retenciones, biocombustibles y reparto federal de impuestos."`
  - `auditNotes`: `"Electo diputado nacional en octubre de 2025 (asumido en febrero de 2026), Schiaretti impulsa desde el bloque Provincias Unidas el equilibrio fiscal con alivio impositivo al interior productivo, reclamando la eliminación por ley de retenciones, el reparto automático del impuesto a los combustibles y marcos de impulso a los biocombustibles."`

---

### `prom-12` — Axel Kicillof (200+ edificios escolares y FONID provincial)
- **Verificación documental (Dic 2026):** La meta de infraestructura se amplió significativamente durante 2025–2026: en marzo de 2026 la Provincia alcanzó el edificio escolar nuevo número **300** (El Pato, Berazategui) y, hacia el cierre de 2026, los registros oficiales de la DGCyE totalizaron **327 nuevos edificios escolares** y más de 1.400 aulas construidas. En paralelo, ante el cese del FONID nacional (judicializado ante la Corte Suprema), la Provincia sostuvo durante las paritarias 2025–2026 el pago con recursos propios de una **"Compensación FONID/Conectividad"** en el salario docente bonaerense.
- **Fuentes primarias:** `https://www.gba.gob.ar/educacion` (DGCyE — Plan Escuelas a la Obra), actas paritarias docentes 2026.
- **Propuesta de actualización:**
  - `coalition`: `"Unión por la Patria / PJ"` (alineado con `politicians.ts`).
  - `role`: `"Gobernador de la Provincia de Buenos Aires"`
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida (327 edificios inaugurados)"`
  - `officialProof`: `"Registro de la Dirección General de Cultura y Educación (DGCyE): 327 nuevos edificios escolares inaugurados hasta fines de 2026 y acuerdos paritarios con ítem 'Compensación FONID/Conectividad' con fondos provinciales."`
  - `auditNotes`: `"La administración bonaerense superó ampliamente la meta inicial al alcanzar 327 nuevos edificios escolares hacia fines de 2026 (tras cruzar la marca de 300 en marzo de 2026) y sostuvo en paritarias la compensación salarial por el FONID con recursos propios, mientras mantiene la demanda ante la Corte Suprema por los fondos nacionales."`

---

### `prom-13` — Axel Kicillof (Cuenta DNI y reintegros masivos)
- **Verificación documental (Dic 2026):** La billetera digital del Banco de la Provincia de Buenos Aires superó la barrera histórica de **10 millones de usuarios** (frente a los 9 millones consignados anteriormente) y sostuvo durante 2025–2026 su esquema mensual de reintegros en comercios de cercanía, ferias y mercados bonaerenses (hasta 40%), supermercados, jóvenes, jubilados y transporte.
- **Fuentes primarias:** `https://www.bancoprovincia.com.ar`
- **Propuesta de actualización:**
  - `coalition`: `"Unión por la Patria / PJ"`
  - `role`: `"Gobernador de la Provincia de Buenos Aires"`
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida (Más de 10M de usuarios)"`
  - `officialProof`: `"Informes institucionales de Banco Provincia (2025–2026): más de 10 millones de personas usuarias activas en Cuenta DNI con esquema mensual de reintegros en alimentos, ferias bonaerenses y comercios de cercanía."`
  - `auditNotes`: `"Cuenta DNI superó los 10 millones de usuarios y mantuvo ininterrumpidamente durante 2025 y 2026 sus programas de descuentos en comercios barriales, carnicerías, ferias bonaerenses y segmentos específicos, consolidándose como principal herramienta de estímulo al consumo provincial."`

---

### `prom-14` — Mauricio Macri (Postura institucional y gobernabilidad del PRO)
- **Verificación documental (Dic 2026):** Mauricio Macri continúa sin cargo estatal, ejerciendo la presidencia nacional del PRO. Durante 2025–2026, el bloque parlamentario del PRO (conducido en Diputados por Cristian Ritondo) operó como sostén legislativo clave del Ejecutivo para la sanción del Presupuesto, la suspensión de las PASO y reformas económicas, combinando acuerdos políticos negociados directamente con Casa Rosada con reclamos propios (como Ficha Limpia y gestión institucional).
- **Fuentes primarias:** `https://pro.com.ar`, `https://www.diputados.gov.ar` (actas de votación nominal 2024–2026).
- **Propuesta de actualización:**
  - `role`: `"Presidente del PRO (ex Presidente de la Nación)"` (alineado con `politicians.ts`).
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida con observaciones"`
  - `officialProof`: `"Actas de votación nominal del Congreso (2024–2026): acompañamiento del bloque PRO a la Ley Bases, vetos fiscales, suspensión de las PASO y Presupuesto 2026, con disidencias en DNU SIDE y reclamos de agenda institucional."`
  - `auditNotes`: `"Bajo la presidencia partidaria de Macri, el PRO actuó durante 2024–2026 como aliado parlamentario decisivo para la gobernabilidad económica de LLA (Ley Bases, Presupuesto y suspensión de PASO), aunque sectores críticos señalaron que los límites institucionales reclamados cedieron terreno frente a la convergencia política con el oficialismo."`

---

### `prom-15` — Horacio Rodríguez Larreta (Pacto del 70% y 190 días de clase — MAD)
- **Verificación documental (Dic 2026):** **Cambio de cargo y coalición.** Tras fundar el Movimiento al Desarrollo (MAD) y competir en las elecciones legislativas porteñas de mayo de 2025 con la lista *Volvamos Buenos Aires*, Horacio Rodríguez Larreta asumió el **10 de diciembre de 2025** como **Legislador de la Ciudad Autónoma de Buenos Aires** (período 2025–2029, bloque Confianza y Desarrollo). Su agenda nacional de pacto del 70% y 190 días obligatorios de clase en todo el país continúa en etapa de difusión política sin correlato de ley nacional.
- **Fuentes primarias:** `https://www.legislatura.gob.ar`
- **Propuesta de actualización:**
  - `coalition`: `"Movimiento al Desarrollo / Volvamos Buenos Aires"` (antes `"Movimiento al Desarrollo (MAD)"`, alineado con `politicians.ts`).
  - `role`: `"Legislador de la Ciudad Autónoma de Buenos Aires"` (antes `"Referente de Centro"`).
  - `status`: `"en_progreso"` (sin cambio; mantiene actividad programática desde el MAD y su banca porteña, aunque la meta nacional de pacto del 70% no ha prosperado).
  - `statusLabel`: `"En difusión / Banca porteña y MAD"`
  - `officialProof`: `"Incorporación como Legislador de la CABA (10/12/2025, Legislatura Porteña, bloque Confianza y Desarrollo) y documentos programáticos del Movimiento al Desarrollo (MAD)."`
  - `auditNotes`: `"Larreta regresó a la función institucional el 10 de diciembre de 2025 como legislador porteño, manteniendo la estructura programática del MAD en educación y desarrollo. Sin embargo, su meta nacional de un pacto del 70% y 190 días obligatorios de clase en todo el país no obtuvo tratamiento en el Congreso Nacional."`

---

### `prom-16` — Leandro Santoro (Ley de Alquileres de la Ciudad)
- **Verificación documental (Dic 2026):** **Cambio de cargo y coalición.** Al concluir su mandato como Diputado Nacional (2021–2025), Leandro Santoro encabezó la lista de *Es Ahora Buenos Aires* (Unión por la Patria) en los comicios porteños de 2025 y asumió el **10 de diciembre de 2025** como **Legislador de la Ciudad Autónoma de Buenos Aires**. El paquete de emergencia habitacional e incentivos al alquiler permanente (Expte. 1422-D-2024, que incluye regulación de alquileres temporarios tipo Airbnb y exenciones de ABL/IIBB) permanece sin dictamen favorable en la Legislatura porteña.
- **Fuentes primarias:** `https://www.legislatura.gob.ar` (Expte. 1422-D-2024 y nómina de legisladores 2025–2029).
- **Propuesta de actualización:**
  - `coalition`: `"Es Ahora Buenos Aires / Unión por la Patria"` (antes `"Unión por la Patria"`, alineado con `politicians.ts`).
  - `role`: `"Legislador de la Ciudad Autónoma de Buenos Aires"` (antes `"Diputado Nacional"`).
  - `status`: `"en_pausa"` (sin cambio).
  - `statusLabel`: `"En pausa / Sin dictamen en Legislatura"`
  - `officialProof`: `"Proyecto de Emergencia Habitacional y Alquileres (Expte. 1422-D-2024) en la Legislatura de la CABA y nómina oficial de legisladores asumidos el 10 de diciembre de 2025."`
  - `auditNotes`: `"Tras concluir su mandato como diputado nacional y asumir como legislador porteño en diciembre de 2025, Santoro y su bloque mantienen en cartera el proyecto de incentivos fiscales para alquiler permanente y regulación de plataformas temporarias (Expte. 1422-D-2024), que continúa trabado sin dictamen en comisión."`

---

### `prom-17` — Federico Sturzenegger (SEP de idoneidad y desregulación estatal)
- **Verificación documental (Dic 2026):** El Sistema de Evaluación Pública (SEP), reglamentado por Resolución 26/2024 y Decreto 1149/2024, evaluó a decenas de miles de agentes nacionales con tasas de aprobación superiores al 90%. Mediante la **Resolución 48/2025**, el Ministerio dispuso la no renovación de contratos a partir del 1 de julio de 2025 para quienes no aprobaron el examen y consolidó su obligatoriedad para nuevos ingresos. En paralelo, el programa de simplificación normativa acumuló **más de 1.300 normas matrices derogadas o modificadas** (además de miles de disposiciones secundarias).
- **Fuentes primarias:** `https://www.boletinoficial.gob.ar` (Resolución 26/2024, Decreto 1149/2024, Resolución 48/2025), `https://www.argentina.gob.ar/desregulacion`.
- **Propuesta de actualización:**
  - `role`: Sin cambios (`"Ministro de Desregulación y Transformación del Estado"`).
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida (en ejecución sostenida)"`
  - `officialProof`: `"Resolución 26/2024, Decreto 1149/2024, Resolución 48/2025 (obligatoriedad SEP para renovaciones e ingresos desde julio 2025) y derogación/modificación de más de 1.300 normas matrices publicadas en Boletín Oficial."`
  - `auditNotes`: `"El examen obligatorio de idoneidad (SEP) se aplicó a decenas de miles de agentes nacionales con más de 90% de aprobación y se volvió requisito excluyente para renovaciones e ingresos desde julio de 2025 (Res. 48/2025). El Ministerio superó las 1.300 normas matrices derogadas o modificadas en comercio exterior, transporte, agroindustria y trámites públicos."`

---

### `prom-18` — Luis Caputo (Saneamiento del BCRA y levantamiento del cepo cambiario)
- **Verificación documental (Dic 2026):** **Cambio de estado clave (`en_progreso` → `cumplida`).** El **11 de abril de 2025** (vigencia 14/04/2025), mediante la **Comunicación "A" 8226 del BCRA** y en el marco del acuerdo con el FMI por USD 20.000 millones, el Ministerio de Economía y el BCRA levantaron el cepo cambiario para personas físicas (fin del tope de USD 200 y de restricciones cruzadas con MEP/CCL), habilitaron el giro de dividendos de ejercicios 2025 en adelante y reemplazaron el *crawling peg* por un régimen de **bandas cambiarias** (inicialmente \$1.000–\$1.400, ajustadas desde enero de 2026 según el IPC del INDEC). Simultáneamente se eliminaron los pasivos remunerados tradicionales del BCRA (pases/Leliqs/LEFI) y se recapitalizó su balance recomprando Letras Intransferibles. Persisten restricciones acotadas para stocks corporativos heredados previos a 2025 (canalizados vía BOPREAL).
- **Fuentes primarias:** `https://www.bcra.gob.ar` (Comunicación "A" 8226 del 11/04/2025 e informes monetarios Fase 3 / 2026), `https://www.argentina.gob.ar/economia`.
- **Propuesta de actualización:**
  - `role`: `"Ministro de Economía de la Nación Argentina"` (alineado con `politicians.ts`).
  - `status`: **`"cumplida"`** (antes `"en_progreso"`).
  - `statusLabel`: `"Cumplida (Cepo levantado abr 2025)"`
  - `officialProof`: `"Comunicación BCRA 'A' 8226 (11/04/2025), acuerdo con el FMI (USD 20.000M), recapitalización del balance del BCRA (fin de pasivos remunerados y recompra de Letras Intransferibles) y régimen de bandas cambiarias (ajustadas por IPC desde enero 2026)."`
  - `auditNotes`: `"El equipo económico eliminó los pasivos remunerados del BCRA, recapitalizó su balance y levantó en abril de 2025 el cepo cambiario para personas físicas y flujos corporativos corrientes bajo un esquema de bandas móviles (Comunicación 'A' 8226), manteniendo únicamente esquemas de salida gradual (BOPREAL) para stocks heredados previos a 2025."`

---

### `prom-19` — Maximiliano Pullaro (Pabellones de alto perfil y reducción de homicidios en Rosario)
- **Verificación documental (Dic 2026):** Se consolidó la restitución de pabellones de alto perfil en la Unidad Penitenciaria de Piñero (requisas estrictas, monitoreo 24 h, visitas por blindex e inhibidores) y avanzó durante 2025–2026 la construcción del nuevo penal de máxima seguridad **"El Infierno"** (Unidad Penitenciaria N° 8 en Piñero) destinado a internos narcocriminales de niveles 1 a 3. Según el Observatorio de Seguridad Pública (OSP), Rosario pasó de picos históricos en 2022–2023 a **91 homicidios en 2024** y **~116 en 2025** (tasa ~8,5/100.000), manteniendo en 2026 una baja estructural superior al 70% respecto de la crisis previa.
- **Fuentes primarias:** `https://www.santafe.gob.ar` (Observatorio de Seguridad Pública y Ministerio de Justicia y Seguridad).
- **Propuesta de actualización:**
  - `coalition`: `"UCR / Unidos para Cambiar Santa Fe / Provincias Unidas"` (alineado con `politicians.ts`).
  - `role`: Sin cambios (`"Gobernador de la Provincia de Santa Fe"`).
  - `status`: `"cumplida"` (sin cambio).
  - `statusLabel`: `"Cumplida (Baja sostenida y obra penal)"`
  - `officialProof`: `"Ley Provincial de Ejecución Penal, reportes 2024–2026 del Observatorio de Seguridad Pública de Santa Fe (91 homicidios en Rosario en 2024; ~116 en 2025) y avance de la cárcel de máxima seguridad 'El Infierno' (UP N° 8 Piñero)."`
  - `auditNotes`: `"Santa Fe consolidó el aislamiento de presos de alto perfil en Piñero y avanzó durante 2025–2026 en la construcción del penal de máxima seguridad 'El Infierno'. Pese a un leve repunte interanual en 2025 (~116 homicidios frente a 91 en 2024), Rosario sostuvo una caída superior al 70% respecto de 2022–2023."`

---

### `prom-20` — Martín Llaryora (Guardias Locales con armas no letales y obra pública con superávit)
- **Verificación documental (Dic 2026):** **Cambio de estado (`en_progreso` → `cumplida`).** Bajo la Ley Provincial de Seguridad Pública y Ciudadana **N° 10.954**, el programa de Guardias Locales de Prevención y Convivencia alcanzó la adhesión formal de **326 municipios y comunas** (más del 90% de la población cordobesa), con **más de 233 cuerpos activos en funcionamiento** equipados con móviles, chalecos y armas de letalidad reducida (pistolas *Byrna*). Asimismo, la provincia sostuvo el equilibrio fiscal y la continuidad de la obra pública provincial y municipal mediante recursos propios y el Fondo Federal Cordobés.
- **Fuentes primarias:** `https://www.cba.gov.ar` (Ley 10.954 y reportes del Ministerio de Seguridad y Ministerio de Gobierno de Córdoba).
- **Propuesta de actualización:**
  - `coalition`: `"Hacemos Unidos por Córdoba / Provincias Unidas"` (alineado con `politicians.ts`).
  - `role`: Sin cambios (`"Gobernador de la Provincia de Córdoba"`).
  - `status`: **`"cumplida"`** (antes `"en_progreso"`).
  - `statusLabel`: `"Cumplida (326 localidades adheridas)"`
  - `officialProof`: `"Ley Provincial N° 10.954, adhesión de 326 municipios y comunas (>90% de la población provincial) con más de 233 Guardias Locales operativas equipadas con pistolas Byrna, e informes de ejecución de obra pública y superávit provincial."`
  - `auditNotes`: `"La provincia desplegó más de 233 cuerpos activos de Guardias Locales con armas no letales (Byrna) sobre un total de 326 municipios y comunas adheridos a la Ley 10.954, y mantuvo la continuidad de su plan de infraestructura y el Fondo Federal Cordobés con cuentas fiscales equilibradas."`
