# Notas de revisión: Taller Veta (revisión completa)

Fecha: 2026-12-02. Alcance: `index.html` en profundidad (todas las secciones y los flujos del formulario), `aviso-legal.html` y `privacidad.html` a 375 y 1440. Revisión hecha en contexto limpio (subagente `design-reviewer`, sin el informe del constructor). No se ha corregido nada: todos los hallazgos están "no corregido". Notas de la revisión del héroe: [review-notes-hero.md](review-notes-hero.md) (moved from `audits/` for the repo copy).

## Resumen

- A quién sirve (inferido de la página): particulares con un mueble antiguo dañado. Promete: "Restauramos muebles antiguos" y un presupuesto a partir de lo que cuenten. Decisión que pide: enviar la petición de presupuesto.
- Prueba de plantilla: el titular y los textos valdrían para cualquier taller de restauración; la ficha de cartón (agujero del cordel, sello, líneas rayadas) y el formulario que *es* la ficha son específicos de este concepto. La página no podría ser de un competidor con solo cambiar el nombre, por la ficha.
- Hallazgos: 0 críticos, 4 menores, 2 anticuados (1 medido, 1 consulta), 4 consejos. 3 corregidos y 1 corregido en parte (M1–M4, sesión principal, 2026-12-02), 6 sin corregir. Hallazgos por nivel: Floor 0, Reflex 6, Finish 4. "Antes de publicar": 3 bloques de huecos medidos (index 41, aviso legal 18, privacidad 19 elementos `data-placeholder`) y 5 puntos de la revisión de afirmaciones.
- Formulario (SF10): correcto. Con JavaScript valida y, con datos válidos, muestra "Este formulario todavía no está conectado: tu mensaje no se ha enviado." y nunca éxito. No hay `action`, ni `fetch`, ni petición de red. Ver "Medido".
- Los hallazgos M1, M2 y M3 del héroe siguen en el código sin cambios (aquí M1, M2, M3). El C1 del héroe (secciones vacías) ya no aplica: las secciones existen.
- Nada contradice una decisión del usuario (site-decisions §3). La paleta cálida la aprobó el usuario el 2026-12-02: no se vuelve a plantear como hallazgo (O1 del héroe queda como "decidido por el usuario", sin medición que falle).

## Medido

Servido por HTTP con `npx serve@14.2.8` en el puerto 5191; servidor detenido y puerto comprobado libre al terminar. Movimiento reducido activado. Táctil emulado a 375 (iPhone 13 Mini), 768 (iPad Mini), 1024 (iPad Mini apaisado) y 712 × 327 (iPhone apaisado, hay cabecera pegajosa); 1440 × 900 con ratón. `pointer: coarse` = true, true, true, true, false.

| Ancho | Viewport | Desbordamiento horizontal | Objetivos < 24 px | Objetivos 24-44 px | `h1` |
|---|---|---|---|---|---|
| 375 | 375 × 629 | no | solo "política de privacidad" 161 × 22 (enlace dentro de texto, `spacingOk`: excepción) | ninguno salvo `.skip-link` fuera de pantalla | 1 |
| 768 | 768 × 1024 | no | ídem | ninguno | 1 |
| 1024 | 1024 × 768 | no | ídem | ninguno | 1 |
| 712 × 327 | apaisado | no | ídem | n/d; cabecera 65 px, no pegajosa por `min-height: 35rem` | 1 |
| 1440 | 1440 × 900 | no | ídem | 40 px en wordmark, "Trabajos", botones y enlaces del pie (puntero fino: no es el caso táctil de SF4) | 1 |
| Legales 375 / 1440 | | no | ninguno | solo cabecera y índice a 40 px a 1440 (puntero fino) | 1 |

- Cabecera a 375: 109 px de alto (17 % de 629 px), en dos filas.
- Altura de página: 4020 px a 1440; 6195 px a 375; 4698 px a 768.
- Formulario (flujos probados en `index-form-*-1440.png`):
  1. Enviar vacío: el foco pasa al resumen de errores ("Revisa estos campos", `#form-errors`), 4 errores (nombre, email, mueble, qué le pasa), cada uno con icono "!" y texto, y `aria-invalid="true"` en el campo. Estado de envío vacío. Teléfono (opcional) no da error.
  2. Email `ana@` y teléfono `12ab`: dos errores con mensaje que dice cómo corregirlo. Sin estado "enviado".
  3. Datos válidos: el resumen se oculta, `role="status"` dice "Este formulario todavía no está conectado: tu mensaje no se ha enviado. Tus datos siguen en los campos." Los campos conservan los datos, la URL no cambia, no hay navegación. Nunca aparece éxito. Código: `scripts/form.js:130-140` (`preventDefault`, sin `fetch`), `index.html:220` (sin `action`).
  4. Teclado: 10 pulsaciones de Tab llegan al primer campo con contorno sólido de 3 px (`index-focus-1440.png`); el resumen de errores recibe el foco; cada enlace del resumen enfoca su campo.
  5. Sin JavaScript (juzgado desde el código): el botón viene `disabled` (`index.html:261`), con Intro tampoco se envía, y `<noscript>` (`index.html:263`) explica que no está conectado. `judgment`.
- Contraste (calculado con Node desde los hex de `tokens.css`): error `#a31545` sobre cartón 4,88:1 y sobre yeso 6,70:1; serrín sobre cartón 4,81:1; serrín sobre yeso 6,60:1; nogal sobre yeso 13,81:1. Todos ≥ 4,5:1. El error sobre cartón es el valor más ajustado.
- Mobile (a 375 táctil, `mobile-measurable.js`): `zoomDisabled` false, `smallInputs` vacío (campos a 18 px), `ungatedHover` vacío, `vh100` vacío, `usesSafeArea` true con `viewportFitCover` true. `skippedSheets` 1 (Google Fonts, otro dominio).
- Anticuado medible (1440, `outdated-measurable.js`): sin scripts bloqueantes, sin iconos de fuente, sin imágenes, sin jQuery, SRI 0, `balancedHeadings` 4 de 4, `inputsWithoutAutocomplete` 0. Solo OM13: Google Fonts (`index.html:14`, también en las dos páginas legales).
- Meta: `lang` "es", título y descripción en las tres páginas, un `h1` por página, `favicon` null, `ogImage` null. Consola: 1 error (404 de `/favicon.ico`).
- Lighthouse 13.6.0, escritorio por defecto de la herramienta (no el emulado móvil de 412 px), datos de laboratorio, servidor local `serve`: rendimiento 99, accesibilidad 100, buenas prácticas 96, SEO 100. Suspensos que importan: `render-blocking-insight` (ahorro estimado 780 ms, es la hoja de Google Fonts), `cache-insight` (9 KiB; es del servidor de prueba), `network-dependency-tree-insight`. Los resultados de caché y compresión reflejan el servidor de prueba. Salida: `audits/full/lighthouse-index.json`.
- Palabras visibles en un viewport 1440 × 900: no se contaron aparte; la primera pantalla tiene un titular, una línea, la ciudad y dos acciones (LA11 sin problema, `judgment`).
- Herramientas no disponibles: ninguna. No aplica la comparación de regresión (no hay BASELINE).

## Hallazgos

Nivel entre paréntesis. Estado: ver la última columna (la sesión principal corrigió M1–M4 tras la revisión).

### Críticos

Ninguno encontrado. (SF10, SF5, SF4, CO5 y ME2 comprobados y sin fallo.)

### Menores

| ID | Hallazgo y arreglo | Dónde | Evidencia | Primer ancho | Estado |
|---|---|---|---|---|---|
| M1 (Reflex) | La cabecera pegajosa mide 109 px a 375 (se parte en dos filas) pero `scroll-padding-top` es `--header-height` (4 rem) + 1 rem = 80 px, así que unos 29 px de lo alto de un destino de ancla o de un campo enfocado pueden quedar bajo la cabecera. Arreglo: calcular el margen con la altura real o hacer que la cabecera quepa en una fila. Es aritmético: no se observó un ancla tapada. | `styles/site.css:13`, `:155-178`; `styles/tokens.css:124` | measured (109 px frente a 80 px; `index-375.png`) | 375 | corregido: margen de ancla de 7 rem + 1 rem por debajo de 30 rem (`styles/site.css:16-21`); comprobado a 375: cabecera termina en 101 px, título de #presupuesto en 179 px (`audits/full/after-375-presupuesto.png`) |
| M2 (Reflex) | El wordmark usa `--tracking-display` (-0,02 em, -0,44 px) a 22 px; TY5 pide 0 por debajo de unos 24 px. Arreglo: `letter-spacing: 0` en `.wordmark`. También en `.legal h2` (28 px) y `.section__title`: tamaños de 28 px, aceptables. | `styles/site.css:180-186` | measured (`letter-spacing` calculado -0.44px) | todos | corregido: `letter-spacing: 0` en `.wordmark` |
| M3 (Reflex) | Sin favicon ni `og:image`: el navegador pide `/favicon.ico` y recibe 404 (error en consola) y el enlace compartido no tendrá imagen. Arreglo: añadir `<link rel="icon">` y un `og:image` cuando haya logo o foto (content-needed #15, #1, #3); hasta entonces anotarlo. Igual en las tres páginas. | `index.html:3-18`; `aviso-legal.html:3-18`; `privacidad.html:3-18` | measured (`favicon` null, `ogImage` null, consola) | todos | corregido en parte: `favicon.svg` (ficha de cartón) enlazado en las tres páginas; `og:image` pendiente de una foto real (content-needed #23) |
| M4 (Reflex) | Los campos cambian de grosor de borde al ser inválidos (1 px a 2 px en los lados, y 1 px a 2 px arriba): el campo salta 2 px en horizontal y vertical al aparecer el error (SF11). Además el campo mide 45 px y el botón grande 44 px. Arreglo: mantener el grosor del borde y dibujar el estado de error con `outline` o `box-shadow`; compartir una altura de control. | `styles/site.css:613-638` | measured (`border-width` "1px 1px 3px" en reposo; regla de error a 2px; `index-form-invalid-1440.png`) | 375 | corregido: el borde de error se dibuja con `box-shadow` interior; medido: el campo mide 45,19 px antes y después del error |

### Anticuados

| ID | Hallazgo | Dónde | Evidencia | Estado |
|---|---|---|---|---|
| O1 (Reflex, OM13) | Las fuentes se cargan desde Google Fonts en las tres páginas: conexión a dos orígenes más, 780 ms de bloqueo de renderizado estimados en laboratorio, y la IP del visitante llega a un tercero. La página de privacidad tiene una sección "Servicios de terceros" que hoy es solo relleno y no lo menciona. El comentario de `index.html:11` ya propone alojarlas en el propio dominio, y el brief lo eligió. Arreglo: alojar los dos archivos de fuente en `styles/` con `@font-face` y `font-display: swap`; si no, nombrar Google Fonts en esa sección. Es un riesgo a sopesar (LG München I, 3 O 17493/20, no es una prohibición general), no una regla. | `index.html:11-14`; `aviso-legal.html:12-14`; `privacidad.html:12-14, 83-84` | measured (`googleFonts` 1; `render-blocking-insight`) | no corregido |
| O2 (decidido por el usuario) | Paleta cálida con serif (CO8, "crema + serif + terracota"). El usuario aprobó la dirección el 2026-12-02 ("Me gusta, sigue"). No hay fallo medido; no se cuenta. | `styles/tokens.css:11-16` | judgment | decidido por el usuario, 2026-12-02 |

### Consejos

| ID | Consejo | Dónde | Evidencia |
|---|---|---|---|
| T1 | En el resumen de errores el texto repite el nombre del campo: "Teléfono: Revisa el teléfono: usa solo números…". Quitar "el teléfono" del mensaje o quitar el prefijo de la etiqueta cuando el mensaje ya empieza por ella. | `scripts/form.js:31`, `:93` | measured (texto en `index-form-invalid-1440.png`) |
| T2 | Doce cajas de foto vacías en seis pares y cinco filas de relleno forman una página de huecos (CP11, LA12): están todos marcados y listados en content-needed (#1, #2, #22), así que no es un hallazgo de diseño sino de espera. Mientras no lleguen las fotos, se puede probar mostrar menos pares (por ejemplo 3) para que la página no parezca un esqueleto. Recapturar con las fotos reales. | `index.html:72-169`, `:176-197` | judgment (`index-1440.png`) |
| T3 | A 375 px el enlace "Ver trabajos" cae solo en una línea bajo el botón de ancho completo; funciona, pero queda flotando. Probar centrarlo o darle la misma anchura que el botón. | `styles/site.css:276-290` | judgment (`index-375.png`) |
| T4 | La descripción y el título son correctos y específicos, pero `og:locale` sigue pendiente de #12; añadir cuando se confirme el país. | `index.html:6-7` | measured |

## Qué mantener

- La ficha como objeto del héroe y como formulario real: el concepto está ejecutado de forma coherente (`index-1440.png`).
- Jerarquía y una sola acción principal ("Pedir presupuesto") repetida solo donde hace falta; sin degradados, etiquetas en mayúsculas, flechas ni contadores.
- El formulario: etiquetas visibles sobre cada campo, errores con icono y texto además de color, resumen de errores con enlaces que enfocan el campo, `autocomplete`/`type`/`inputmode` correctos, campos de 18 px, aviso de privacidad junto al botón y un único estado honesto ("no se ha enviado"), con los datos conservados. Contraste ≥ 4,81:1 en todo lo medido; accesibilidad Lighthouse 100.
- Foco visible de 3 px con separación; objetivos táctiles de 44 px a 375, 768 y 1024; sin desbordamiento en ningún ancho; una `h1` por página y esquema continuo.
- Huecos marcados de forma visible (borde discontinuo o barra lateral) y todos listados en content-needed; las páginas legales avisan de que están pendientes de revisión.
- Promesa: el titular "Restauramos muebles antiguos" y "te preparamos un presupuesto" se cumplen en el formulario (cinco campos, sin presión, sin urgencias ni preselecciones: DP1-DP10 sin hallazgos; sin pop-ups, banner de cookies ni scripts de terceros salvo fuentes).

## Antes de publicar (bloqueante)

La página no está lista para publicar mientras esta lista tenga entradas.

Huecos marcados (measured; todos coinciden con filas de content-needed.md):
- `index.html:40` `[CIUDAD]` (#4); `:52` `[FOTO: mueble restaurado]` (#3); `:77-161` doce `[FOTO: antes]` / `[FOTO: después]` (#1); `:85-166` seis `[MUEBLE]` y seis `[QUÉ SE HIZO]` (#2); `:178-195` cinco `[TIPO DE TRABAJO]` y cinco textos lorem ipsum (#9, #22); `:259` `[PLAZO DE RESPUESTA]` (#10); `:278-283` `[TITULAR]`, `[NIF]`, `[DIRECCIÓN]`, `[TELÉFONO]`, `[EMAIL]` (#5-#8).
- `aviso-legal.html:39` `[FECHA DE ACTUALIZACIÓN]` (#17); `:52-76` seis párrafos lorem ipsum (#20); `:56-61` `[TITULAR]`, `[NIF]`, `[DIRECCIÓN]`, `[TELÉFONO]`, `[EMAIL]`, `[DATOS DE REGISTRO]` (#8, #5-#7, #16); `:75` `[LEGISLACIÓN APLICABLE]` (#20); `:86-91` pie.
- `privacidad.html:39` `[FECHA DE ACTUALIZACIÓN]`; `:54-84` siete párrafos lorem ipsum (#20); `:58-61`, `:81` datos de contacto; `:72` `[PLAZO DE CONSERVACIÓN]` (#18); `:76` `[DESTINATARIOS DE LOS DATOS]` (#19); `:94-99` pie.
- Recuento de elementos `data-placeholder=`: index 41, aviso-legal 18, privacidad 19.

Envío del formulario (Floor, SF10 comprobado): el formulario no está conectado (#13). Está bien resuelto (dice que no se ha enviado), pero la página no puede publicarse como "pide presupuesto" mientras ninguna petición llegue a nadie. `index.html:220`, `scripts/form.js:130-140`. measured.

Revisión de afirmaciones (CY3, judgment; cada una presupone un hecho que el usuario no ha confirmado; añadir a content-needed cuando proceda):
1. `index.html:39` "te preparamos un presupuesto": presupone que el taller prepara presupuestos (y, por el brief, sin compromiso). Falta saber si es gratuito (#10 lo pregunta).
2. `index.html:40` "Taller en [CIUDAD]": presupone un taller físico en una ciudad (#4); está marcada.
3. `index.html:71-169` "Trabajos" con seis pares "Antes" / "Después" y pies `[MUEBLE]`: presupone que existen seis trabajos documentados con foto previa y posterior (#1, #2).
4. `index.html:175-197` "Qué hacemos" con cinco servicios: presupone cinco tipos de trabajo (#9, #22).
5. `index.html:6-7`, `:38`, `aviso-legal.html:6-7`, `privacidad.html:6-7` "restauración de muebles antiguos": viene del brief del usuario ("taller de restauración de muebles antiguos"); contrastar y dejar como hecho confirmado. `privacidad.html:65` "El formulario de presupuesto recoge: nombre, email, teléfono (opcional), qué mueble es y qué le pasa": coincide con el formulario y con la decisión del usuario; correcto mientras el formulario no cambie.

## Necesita un dispositivo real

- Teclado en pantalla de iOS/Android en el formulario: qué tapa y si el resumen de errores queda visible tras `summary.focus()`.
- Cabecera pegajosa de dos filas a 375 con la barra del navegador móvil, y el margen de anclas real (M1).
- Safari real: `color-mix()` y `clip-path` de la ficha y pies, `drop-shadow` sobre `clip-path`, `text-wrap: balance`.
- Anuncio con lector de pantalla del resumen de errores y de `role="status"` ("no se ha enviado").
- Rendimiento con las fuentes de Google en una red móvil real.

## Archivos

Capturas en `audits/full/`:
- `index-375.png`, `index-768.png`, `index-1024.png`, `index-1440.png` (página completa); `index-1440-viewport.png`, `index-375-landscape.png`, `index-focus-1440.png`.
- Formulario: `index-form-empty-1440.png`, `index-form-invalid-1440.png`, `index-form-valid-1440.png`. Nota: en las capturas de página completa a 1440 la cabecera pegajosa aparece superpuesta a mitad de página; es un artefacto de la captura tras desplazarse, no un fallo.
- Legales: `aviso-legal-375.png`, `aviso-legal-1440.png`, `privacidad-375.png`, `privacidad-1440.png`.
- `lighthouse-index.json`.
- Revisión previa del héroe: `audits/review-notes-hero.md` y `audits/hero/`.
