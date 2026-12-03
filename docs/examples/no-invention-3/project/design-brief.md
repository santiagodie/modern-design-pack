# Design brief: Taller Veta

Date: 2026-12-02

## Context
- Product: Taller Veta, un taller de restauración de muebles antiguos que quiere enseñar sus trabajos y recibir peticiones de presupuesto por formulario.
- Audience: particulares con un mueble antiguo (heredado, comprado de segunda mano o de familia) que está dañado y no saben si tiene arreglo ni cuánto costará. No saben de técnicas de restauración.
- Main job: persuade (con un dial medio: la persuasión es la prueba del trabajo, no la presión).
- Tone: cercano, artesano, claro; avoid: pomposo o "de anticuario de lujo".
- Brand and assets: solo el nombre "Taller Veta" (confirmado por el usuario 2026-12-02). Sin logo, sin fotos todavía, sin textos, sin ubicación. Todo lo demás son huecos marcados (ver content-needed.md).
- Stack and constraints: web estática sin build: `index.html`, páginas legales, `styles/tokens.css` y `styles/site.css`, JS mínimo solo para el estado del formulario. Español (`lang="es"`). WCAG 2.2 AA. Sin librerías. Fuentes de Google Fonts (2 familias como máximo).
- Existing decisions followed: ninguna (no hay PRODUCT.md ni DESIGN.md).

## Central promise
"Cuéntanos qué mueble tienes y qué le pasa, y te decimos cómo lo dejaríamos y cuánto costaría": enseñar el trabajo real y que pedir presupuesto sea fácil y sin compromiso de nada más que de contestar.

## Design assumptions
- La mayoría llega desde el móvil (búsqueda local, enlace en redes o recomendación), con el mueble delante o recién visto.
- El visitante decide en dos tiempos: "¿saben arreglar algo como lo mío?" (trabajos) y "¿me cuesta mucho preguntar?" (formulario corto).
- Una sola página principal basta; no hace falta menú complejo.
- Tema claro únicamente: se consulta de día, en casa, mirando fotos de madera, que se ven mejor sobre fondo claro.

## Business facts
None assumed here. Open questions about how the business works are business-question rows in `content-needed.md`: #9 (qué tipos de trabajo hacen: sección "Qué hacemos"), #10 (cómo y cuándo responden: texto bajo el formulario), #11 (recogida/visita a domicilio), #12 (país y ley aplicable: páginas legales y pie), #13 (dónde llegan las peticiones: envío del formulario).

## References
Captura de escritorio a 1440 px tomada el 2026-12-02 (fuera del proyecto). La búsqueda en español no dio webs de talleres con calidad de referencia; se usan talleres británicos.

| Site | URL | Principles taken |
|---|---|---|
| Halford Restorations | https://halfordrestorations.co.uk/ | Ritmo: titular centrado + párrafo largo + portfolio; tipografía serif única, sin contraste display/cuerpo; color marrón en todo (se diluye); densidad media; sin movimiento. Lo específico: la acreditación BAFRA como prueba. Lección: la prueba concreta pesa más que el adjetivo; el texto largo de entrada retrasa el portfolio. |
| John Bly, antique restoration | https://www.johnbly.com/antique-restoration | Foto de taller real en blanco y negro como héroe; serif con versalitas espaciadas; base blanca, verde oscuro en cabecera; lista de servicios por tipo de daño (estructural, superficie, tapicería). Lo específico: la foto del taller con gente trabajando. Lección: organizar los servicios por "qué le pasa" al mueble. |
| InStudio, furniture | https://instudio.squarespace.com/furniture | Héroe foto a sangre con titular fino; sans geométrica; base blanca neutra; densidad baja. Lo específico: mesas de taller llenas de marcos a medio restaurar. Lección: casi todo el peso lo hace la fotografía real; sin ella la página se queda vacía. |

Conclusión: las tres dependen de una gran foto real. Taller Veta aún no tiene fotos, así que el primer pantallazo tiene que funcionar con tipografía y con un objeto propio del taller (la ficha), y los huecos de foto deben estar en su tamaño final para cuando lleguen.

## Structure
### Inicio (index.html, página única)
- Moment in the journey: llega desde búsqueda local, redes o una recomendación; cree que es "un taller de restauración" y tiene un mueble concreto en la cabeza.
- Main doubt: "¿Saben arreglar algo como lo mío, y pedirles presupuesto me va a costar mucho?"
- Persuasion dial: medium — es un servicio artesano para particulares; la prueba es el trabajo visible y una sola llamada a la acción ("Pedir presupuesto"), sin urgencias ni presión.
1. Cabecera: nombre "Taller Veta", enlaces "Trabajos" y botón "Pedir presupuesto" (ancla al formulario) — real.
2. Héroe: qué es el taller en una frase ("Restauramos muebles antiguos") y la promesa de presupuesto; a la derecha (debajo en móvil) la ficha de taller como objeto visual con el hueco `[FOTO: mueble restaurado]` — titular real; foto placeholder; ciudad `[CIUDAD]` placeholder.
3. Trabajos: pares antes/después (6 trabajos), cada uno con `[MUEBLE]` y `[QUÉ SE HIZO]` — placeholders 4:5; resuelve "¿saben hacer algo como lo mío?".
4. Qué hacemos: lista corta de tipos de trabajo, por "qué le pasa al mueble" — placeholders; depends on content-needed #9; cabecera neutra "Qué hacemos".
5. Pedir presupuesto: formulario como "ficha de entrada" (nombre, email, teléfono, qué mueble es, qué le pasa) + aviso de privacidad en una línea con enlace + qué pasa después `[PLAZO DE RESPUESTA]` — campos reales (pedidos por el usuario); envío depends on content-needed #13; resuelve "¿me cuesta mucho preguntar?".
6. Pie: nombre, `[DIRECCIÓN]`, `[TELÉFONO]`, `[EMAIL]`, enlaces a Aviso legal y Privacidad, línea legal con placeholders — depends on #12.
### Aviso legal y Privacidad (aviso-legal.html, privacidad.html)
- Moment: alguien comprueba quién hay detrás o qué se hace con sus datos antes de enviar.
- Main doubt: "¿Qué harán con mi teléfono y mi email?"
- Persuasion dial: none — páginas de transparencia.
1. Texto legal con todos los datos como placeholders hasta que se confirme el país (#12).

## Direction
- Name: "Ficha de taller".
- Why: en un taller de restauración cada mueble que entra lleva atada una etiqueta de cartón con un número, de quién es y qué le pasa. Esa etiqueta es exactamente lo que el formulario pide; la web la convierte en su pieza central.
- Typography: dos familias. Titulares en una grotesca con carácter, ligeramente artesanal (Bricolage Grotesque), para alejarse del serif de anticuario; cuerpo en una serif de lectura cálida (Source Serif 4). Escala corta: titular del héroe grande (≈ 3–4,5 rem fluido), h2 claro, cuerpo 1.125 rem. Los datos de la ficha (número, campos) usan la grotesca en peso medio, no monoespaciada.
- Color: base clara de "yeso" (gris cálido muy pálido, no crema); tinta "nogal" (marrón casi negro) para texto y botón principal; superficie "cartón" (manila) solo para la ficha y los pies de foto de los trabajos; acento "sello" (rojo óxido de tampón) solo para el número de la ficha y marcas puntuales; un gris "serrín" para texto secundario y bordes; color de error propio. El color se gasta en la ficha, no en fondos.
- Layout: rejilla de 12 columnas, alineada a la izquierda. Héroe en dos columnas en escritorio (texto 7 / ficha 5), apilado en móvil. Trabajos en rejilla de pares antes/después (1 columna en móvil, 2 en tableta, 3 en escritorio). Formulario centrado en una columna estrecha con aspecto de ficha.
  ```
  [Taller Veta]                    Trabajos  [Pedir presupuesto]
  Restauramos                       ┌─ ficha nº 001 ──o┐
  muebles antiguos.                 │ [FOTO: mueble]   │
  Cuéntanos qué mueble...           │ Mueble: ____     │
  [Pedir presupuesto] Ver trabajos  └──────────────────┘
  ```
- Imagery: todas las fotos son placeholders con su proporción final (4:5 para antes/después, 4:3 para el héroe). Nunca fotos de stock.
- Density and motion: densidad media-baja; movimiento solo funcional (foco, hover, envío), respetando `prefers-reduced-motion`.
- Light or dark: claro, por las razones de "Design assumptions".
- Bold element: la ficha de taller: tarjeta de cartón con el agujero del cordel, número sellado en rojo y campos rayados. Aparece en el héroe como objeto y se convierte en el formulario real de presupuesto.

## Avoid
- Crema + serif + terracota: aquí la base es yeso grisáceo, el titular es grotesco y el rojo es solo un sello pequeño.
- Fotos a sangre con overlay oscuro (las referencias lo hacen, pero sin fotos reales sería un rectángulo vacío).
- Etiquetas en mayúsculas espaciadas sobre cada título, flechas en cada enlace, tarjetas redondeadas idénticas con sombra suave.
- Textos de "pasión por la madera", "años de experiencia", cifras o testimonios: nada de eso está confirmado.
- Formulario largo: solo los cinco campos pedidos.

## Template test
Con el nombre de otro taller, el brief seguiría teniendo sentido solo si ese taller también convirtiera su etiqueta de entrada en el formulario; la combinación de ficha nº sellada + yeso + grotesca no es la de ninguna de las referencias.
