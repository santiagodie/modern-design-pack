# Notas de revisión (héroe): Taller Veta

Fecha: 2026-12-02. Alcance: cabecera y héroe de `index.html` (revisión de héroe, sin Lighthouse). Revisión hecha en un contexto limpio (subagente, sin el informe del constructor). No se ha corregido nada: todos los hallazgos están "no corregido".

## Resumen

- A quién sirve: particulares con un mueble antiguo dañado que quieren saber si tiene arreglo y cuánto costaría. Promete: "Restauramos muebles antiguos" y un presupuesto a partir de lo que cuenten. Pide una decisión: pulsar "Pedir presupuesto".
- Prueba de plantilla: el titular y la línea de apoyo valdrían para cualquier taller de restauración; la ficha de cartón (agujero del cordel, sello "Nº 001", líneas rayadas) sí es específica de este concepto. La composición (asimétrica, una sola acción principal, sin degradados ni etiquetas) no es la plantilla genérica.
- Hallazgos: 1 crítico (Floor), 3 menores, 1 anticuado (judgment), 6 consejos. Ninguno corregido. Nada enviado de vuelta a `modern-design`; los puntos que tocan el brief (M2, O1) quedan para decidir.
- Sin desbordamiento horizontal a 375, 768, 1024, 1440 ni a 712 × 327 (apaisado). Un solo `h1`. Contraste y foco correctos. Foto, ciudad y estructura de las secciones siguientes siguen siendo huecos.
- Nada de lo medido contradice una decisión del usuario (site-decisions §3): no hay hallazgos marcados "decidido por el usuario".

## Medido

Servido por HTTP (`npx serve@14.2.8`, puerto 5187, detenido y puerto liberado al terminar). Movimiento reducido activado. Táctil emulado a 375 (iPhone 13 Mini), 768 (iPad Mini) y 1024 (iPad Mini apaisado); 1440 × 900 con ratón. Comprobado `pointer: coarse` = true, true, true, false.

| Ancho | Viewport real | Desbordamiento horizontal | Objetivos < 24 px | Objetivos 24-44 px (táctil) | `h1` | Notas |
|---|---|---|---|---|---|---|
| 375 | 375 × 629 | no | ninguno | ninguno visible (solo `.skip-link`, fuera de pantalla) | 1 | Cabecera en dos filas: 109 px de alto (17 % de 629 px) |
| 768 | 768 × 1024 | no | ninguno | ninguno visible | 1 | Una columna; la ficha mide 28 rem y queda a la izquierda |
| 1024 | 1024 × 768 | no | ninguno | ninguno visible | 1 | Dos columnas 7/5; ficha girada 1,5° |
| 1440 | 1440 × 900 | no | ninguno | 40 px de alto en wordmark, "Trabajos", botones y "Ver trabajos" (puntero fino; no es el caso táctil de SF4) | 1 | Contenido del héroe termina a 760 px; borde del héroe a 849 px |
| 712 × 327 (apaisado) | 712 × 327 | no | ninguno | n/d | n/d | Cabecera no pegajosa (`position: static`), 65 px; el botón de la cabecera se ve sin desplazarse |

- Contraste (calculado con Node a partir de los hex de `tokens.css`): nogal sobre yeso 13,81:1; serrín (`.hero__place`) sobre yeso 6,60:1; serrín sobre cartón (etiquetas de la ficha) 4,81:1; sello sobre cartón 5,04:1; nogal sobre el hueco de foto (aprox.) 11,59:1; yeso sobre nogal (botones) 13,81:1. Todos por encima de 4,5:1.
- Foco (1440, 8 pulsaciones de Tab; hay 6 paradas, así que la 8.ª vuelve al enlace "Saltar al contenido"): contorno visible de 3 px en nogal con separación de 3 px (`hero-focus-1440.png`, `site.css:37-40`).
- Mobile (MN1-MN5, a 375 táctil): `zoomDisabled` false, `smallInputs` vacío, `ungatedHover` vacío, `vh100` vacío, `usesSafeArea` false con `viewport-fit=cover` (sin barras fijas abajo: no aplica). `skippedSheets` 1 (la hoja de Google Fonts, de otro dominio, no se puede leer).
- Anticuado medible (OM, 1440): sin scripts, sin fuentes de iconos, sin imágenes, sin jQuery, `thirdPartyWithoutSri` 0, `balancedHeadings` 1 de 3 (los dos `h2` están ocultos), sin campos. Solo OM13: Google Fonts.
- Datos de meta (`page-checks.js`): `lang` "es", `title` y `description` presentes, `viewport` sin bloqueo de zoom, `favicon` null, `ogImage` null.
- Fuentes cargadas: Bricolage Grotesque (500, 800) y Source Serif 4 (400, 700).
- Palabras visibles en el `main` a 1440: 35 (LA11 sin problema).
- Herramientas no disponibles: Lighthouse (no se ejecuta en una revisión de héroe, según SKILL.md); contraste de Lighthouse no medido (se calculó a mano, ver arriba). Comprobación de regresión: no aplica (no hay BASELINE).

## Hallazgos

Nivel entre paréntesis: Floor, Reflex o Finish. Estado de todos: no corregido (los corrige la sesión principal).

### Críticos

| ID | Hallazgo | Dónde | Evidencia | Primer ancho | Estado |
|---|---|---|---|---|---|
| C1 (Floor) | Los dos enlaces principales del héroe y de la cabecera ("Pedir presupuesto", "Ver trabajos", "Trabajos") llevan a secciones vacías: `#trabajos` y `#presupuesto` solo tienen un `h2` oculto y 20 rem de alto sin contenido. Quien pulsa la acción que el brief define como única llamada a la acción llega a una pantalla en blanco. Cómo arreglarlo: construir las secciones reales (el estado "en construcción" ya está en site-decisions §2); hasta entonces no publicar. | `index.html:29`, `:42`, `:43`, `:27`; secciones `index.html:69-74`; `styles/site.css:410-412` | `measured` (`hero-375.png`, `hero-1440.png`: tras el héroe solo hay fondo vacío; altura de página 1489 px a 1440) | 375 | no corregido: secciones pendientes de pasos siguientes (decisión de construcción, no del usuario) |

### Menores

| ID | Hallazgo | Dónde | Evidencia | Primer ancho | Estado |
|---|---|---|---|---|---|
| M1 | Desfase entre la cabecera real y el margen de anclas: a 375 px la cabecera pegajosa mide 109 px (se parte en dos filas porque wordmark + enlace + botón no caben en una), pero `scroll-padding-top` es `--header-height` + 1 rem = 80 px, así que unos 29 px de la parte superior de un destino de ancla o de un campo enfocado quedan bajo la cabecera. Arreglo: calcular el margen con la altura real (por ejemplo `--header-height-wrapped`) o hacer que la cabecera quepa en una fila a 375 (p. ej. wordmark más pequeño o reducir `gap`). La medición de la posición real de un ancla no fue posible porque las secciones ancla están al final de una página corta y el navegador no puede desplazarse lo suficiente (ver C1): el desfase es aritmético, no observado. | `styles/site.css:13`, `:155-178`, `:193-197`; `styles/tokens.css:124` | `measured` (alto de cabecera 109 px a 375; `scroll-padding-top` 80 px calculado del CSS) | 375 | no corregido |
| M2 | Espaciado negativo en texto pequeño: el wordmark usa `--tracking-display` (-0,02 em) a 22 px (`-0.44px` calculado), por debajo de los 24 px que TY5 marca. Arreglo: `letter-spacing: 0` en `.wordmark`, o un token de tracking para tamaños pequeños. Afecta además a `.hero__title` solo a tamaño grande (72 px: correcto). | `styles/site.css:180-186`; `styles/tokens.css:108` | `measured` (computed `letter-spacing` -0.44px, `font-size` 22px) | todos | no corregido |
| M3 | Faltan favicon y `og:image` (el navegador mostrará el icono por defecto y el enlace compartido no tendrá imagen). Arreglo: añadir `<link rel="icon">` y un `og:image` cuando haya logo o foto; hasta entonces dejar anotado. Fuera del alcance estricto (cabecera/héroe), se anota por estar en el `<head>` de la página. | `index.html:3-18` | `measured` (`favicon` null, `ogImage` null) | todos | no corregido |

### Anticuados

| ID | Hallazgo | Dónde | Evidencia | Primer ancho | Estado |
|---|---|---|---|---|---|
| O1 | La paleta (base clara cálida, tinta marrón, cartón manila, sello rojo óxido) con cuerpo en serif se parece, en pantalla, a la combinación "crema + serif + terracota" que el propio brief pide evitar (CO8). El brief aporta una razón concreta para la ficha (la etiqueta de cartón del taller) y para el yeso (fotos de madera sobre claro), pero la razón del fondo cálido sirve para cualquier fondo claro. Decisión del brief, se puede cuestionar. Qué mantener: el yeso es muy neutro (no crema) y el rojo solo aparece en el sello; si se quiere alejarlo más, probar un yeso más frío o un cuerpo en otra familia. Es una consulta, no un fallo medido. | `styles/tokens.css:11-16`, `:56`; `design-brief.md` ("Avoid") | `judgment`, comparado con CO8 y con el propio brief (`hero-1440-viewport.png`) | 1440 | no corregido: necesita decisión |

### Consejos

| ID | Consejo | Dónde | Evidencia | Estado |
|---|---|---|---|---|
| T1 | El `h1` termina en punto ("Restauramos muebles antiguos."). El brief no fija la voz como frases declarativas con punto; si no es intencional, quitarlo (TY7). | `index.html:38` | `measured` (texto), `judgment` (efecto) | no corregido |
| T2 | La ficha del héroe tiene líneas rayadas con etiquetas "Mueble" y "Qué le pasa" que parecen campos rellenables, pero son decorativas (`aria-hidden`). En táctil alguien puede intentar tocarlas. El brief lo planea como adelanto del formulario real; considerar una pista visual de que es una ilustración (por ejemplo, cursor por defecto, sin hover) o convertirlas en campos reales cuando exista el formulario. | `index.html:52-62`; `styles/site.css:390-407` | `judgment` (`hero-375.png`) | no corregido |
| T3 | Misma acción dos veces en la primera pantalla a partir de 768 px: botón "Pedir presupuesto" en la cabecera y en el héroe, y "Trabajos" / "Ver trabajos" al mismo ancla (CY2/CY9). No compiten (mismo destino); la repetición en la cabecera pegajosa tiene sentido al desplazarse, así que solo se anota. | `index.html:27`, `:29`, `:42`, `:43` | `judgment` | no corregido |
| T4 | El contorno discontinuo de `[CIUDAD]` toca la palabra "en" que lo precede ("en[CIUDAD]" con la marca pegada). Acabado: añadir margen o usar el nivel de texto (`data-placeholder-kind="text"`) para ese hueco de texto corrido. | `index.html:40`; `styles/site.css:77-86` | `judgment` (`hero-1440-viewport.png`) | no corregido |
| T5 | A 768 px la ficha queda a la izquierda, con 28 rem de ancho y unos 290 px vacíos a su derecha, y arranca por debajo del pliegue (la acción principal sí se ve). No es un fallo; si no gusta, centrarla o pasarla a dos columnas desde 48 rem. | `styles/site.css:293-318`, `:321-334` | `judgment` (`hero-768.png`) | no corregido |
| T6 | Fuentes desde Google Fonts (OM13): dos familias con ejes variables. El brief las eligió y el propio `index.html` anota la alternativa de alojarlas en el dominio (rendimiento y privacidad; un tribunal alemán, LG München I 3 O 17493/20, consideró lo contrario sin consentimiento, caso concreto y no regla general). Anotado como consejo, decisión del brief. | `index.html:11-14` | `measured` (`googleFonts` con 1 hoja) | no corregido |

## Los elementos Floor que aplican al héroe

Una línea por elemento, con archivo y línea. "Cumple" significa sin hallazgo en esta revisión.

1. Marcadores de hueco (CY3, bloqueante): dos, ver "Antes de publicar" (`index.html:40`, `index.html:51`).
2. Contenido que falta, tapado o recortado: contenido recortado o tapado, ninguno; el destino de los enlaces principales está vacío, ver C1 (`index.html:29`, `:42`, `:43`).
3. Contraste por encima del mínimo: cumple (4,81:1 el más bajo, serrín sobre cartón; `styles/tokens.css:11-16`).
4. Objetivos táctiles de al menos `--target-min` (24 px): cumple a 375, 768 y 1024 (`styles/site.css:89-124`, `:126-138`, `:199-212`, `tokens.css:127-130`). Los objetivos principales miden 44 px de alto en táctil.
5. Foco visible: cumple (`styles/site.css:37-40`, `hero-focus-1440.png`).
6. Zoom no bloqueado: cumple (`index.html:5`).
7. `lang` correcto y un solo `h1`: cumple (`index.html:2`, `:38`).
8. Éxito sin nada detrás (SF10): no aplica en el héroe (no hay formulario aún).
9. Contenido inventado presentado como real (CY3): ninguno; ver revisión de afirmaciones abajo.
10. Regresión: no aplica (no hay BASELINE).
11. Números de la revisión: todos proceden de una herramienta (Playwright, Node); nada estimado salvo el contraste del hueco de foto, anotado como aproximado.

## Qué conservar

- Una sola acción principal con acento de tinta y botón de 44 px a ancho completo en móvil, visible en la primera pantalla a 375 (`hero-375-viewport.png`: botón en y ≈ 507-551 de 629).
- La ficha como objeto propio (sello, agujero del cordel, hueco de foto 4:3 ya a su proporción final): es lo que hace específico el héroe, está registrada en el brief como elemento atrevido (CP10/CP4 con razón válida) y se ve bien a los cuatro anchos.
- Titular grande (72 px a 1440) con `text-wrap: balance` y sin rotura fea a 375 (tres líneas) ni a 768.
- Cabecera sencilla de una sola página (wordmark, un enlace, un botón): proporcionada a los destinos reales (LA17 no aplica, la elige el brief con motivo).
- Foco visible, `prefers-reduced-motion` resuelto en tokens, `:hover` solo bajo `(hover: hover) and (pointer: fine)`, objetos táctiles de 44 px en táctil (`--control-height` cambia con `pointer: coarse`).
- Cabecera que no se pega en móvil apaisado (`position: static` por debajo de 35 rem de alto).
- Marcas de hueco visibles (borde discontinuo) y listadas en `content-needed.md` (#3, #4).

## Antes de publicar (bloqueante)

La página no está lista para publicar mientras esta lista tenga entradas.

Marcadores de hueco (`measured`, comparados con `content-needed.md`):

- `[CIUDAD]`, `data-placeholder="ciudad"`: `index.html:40` (`hero__place`). Está en `content-needed.md` #4.
- `[FOTO: mueble restaurado]`, `data-placeholder="foto-heroe"`: `index.html:51` (`.ficha__photo`, incluido el `aria-label="Foto pendiente: mueble restaurado"`). Está en `content-needed.md` #3.
- No hay texto entre corchetes en mayúsculas fuera de esos dos, ni lorem ipsum.

Revisión de afirmaciones (CY3, `judgment`, leída también la `<head>`). Ninguna requiere fila nueva, una pide confirmar:

- "Restauramos muebles antiguos." (`index.html:38`), `<title>` (`:6`) y meta description (`:7`) "taller de restauración de muebles antiguos": proceden de lo que el usuario dijo del negocio (brief, Context). Correcto.
- "Cuéntanos qué mueble tienes y qué le pasa, y te preparamos un presupuesto." (`index.html:39`): presupone que el taller contesta cada petición con un presupuesto. Procede de la petición del usuario (formulario de presupuesto, site-decisions §3), pero no dice si es gratis ni en cuánto tiempo (correcto: eso es `content-needed.md` #10). A confirmar con el usuario que preparar presupuesto a todo el que pregunta es cierto.
- "Taller en [CIUDAD]" (`index.html:40`): presupone un local físico; el nombre "Taller Veta" lo apoya y la ciudad es hueco. Correcto, a confirmar en #4 y #11.
- `lang="es"` sin `og:locale` ni `hreflang` (`index.html:2`): correcto según content-truth (país sin confirmar, #12).

Además de lo anterior, C1 (secciones de destino vacías) bloquea la publicación.

## Necesita un dispositivo real

- Sensación del toque y retraso del toque en los botones (el `-webkit-tap-highlight-color: transparent` se compensa con `:active`; comprobar que el feedback se nota).
- Safari real (iOS): `clip-path` + `filter: drop-shadow` de la ficha, `text-wrap: balance` y `pretty`, tipografía variable de Google Fonts.
- Teclado en pantalla: no aplica al héroe (sin campos).
- Cabecera pegajosa y zonas seguras con muesca (`viewport-fit=cover` está activo; la cabecera no usa `env(safe-area-inset-*)`, ver nota: el relleno lateral viene del `.container` con `--gutter` mínimo de 1 rem, que no lo garantiza en apaisado con muesca).
- Rendimiento en un móvil de gama media (Lighthouse no se ha ejecutado en esta revisión).

## Archivos

Capturas (`<local>/audits/hero/`, not copied to the repo):

- `hero-375.png`, `hero-375-viewport.png`
- `hero-768.png`, `hero-768-viewport.png`
- `hero-1024.png`, `hero-1024-viewport.png`
- `hero-1440.png`, `hero-1440-viewport.png`
- `hero-375-landscape.png` (712 × 327, cabecera sin pegar)
- `hero-focus-1440.png` (foco tras 8 pulsaciones de Tab)

Código revisado: `index.html`, `styles/site.css`, `styles/tokens.css`. Contexto: `design-brief.md`, `site-decisions.md`, `content-needed.md`.
