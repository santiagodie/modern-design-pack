# Contenido pendiente: Taller Veta

Actualizado: 2026-12-02

Nada de lo que hay abajo aparece en la web como dato real. Cada cosa se ve como un hueco marcado (borde discontinuo) o con un título neutro hasta que se confirme.

| # | Tipo | Qué falta o qué hay que preguntar | Dónde (página › sección) | Secciones que dependen | Hueco usado | Propuesta del modelo | Estado |
|---|---|---|---|---|---|---|---|
| 1 | contenido | Fotos de trabajos reales, mejor en pares antes/después (6 trabajos) | Inicio › Trabajos | — | `[FOTO: antes]` / `[FOTO: después]`, cajas 4:5, data-placeholder="foto-trabajo-N-antes/despues" | ninguna | pendiente |
| 2 | contenido | Nombre de cada mueble y qué se le hizo (una línea cada uno) | Inicio › Trabajos | — | `[MUEBLE]`, `[QUÉ SE HIZO]`, data-placeholder="trabajo-N-mueble/-arreglo" | ninguna | pendiente |
| 3 | contenido | Foto principal: un mueble restaurado del taller | Inicio › Héroe (ficha) | — | `[FOTO: mueble restaurado]`, caja 4:3, data-placeholder="foto-heroe" | ninguna | pendiente |
| 4 | contenido | Ciudad o zona del taller | Inicio › Héroe; Pie | — | `[CIUDAD]`, data-placeholder="ciudad" | ninguna | pendiente |
| 5 | contenido | Dirección del taller | Pie; Aviso legal | — | `[DIRECCIÓN]`, data-placeholder="direccion" | ninguna | pendiente |
| 6 | contenido | Teléfono de contacto | Pie; Aviso legal | — | `[TELÉFONO]`, data-placeholder="telefono" (sin enlace `tel:` hasta tenerlo) | ninguna | pendiente |
| 7 | contenido | Email de contacto | Pie; Aviso legal; Privacidad | — | `[EMAIL]`, data-placeholder="email" (sin `mailto:` hasta tenerlo) | ninguna | pendiente |
| 8 | contenido | Datos legales: titular (persona o empresa), NIF/CIF | Pie; Aviso legal; Privacidad | — | `[TITULAR]`, `[NIF]`, data-placeholder="titular"/"nif" | ninguna | pendiente |
| 9 | pregunta de negocio | ¿Qué tipos de trabajo hacéis? (p. ej. carcoma, encolado de patas, barnizado a muñequilla, tapicería, marquetería, dorados…) | Inicio › Qué hacemos | Lista de la sección "Qué hacemos" | Título neutro "Qué hacemos"; elementos `[TIPO DE TRABAJO]` + texto de relleno | ninguna | pendiente |
| 10 | pregunta de negocio | ¿Cómo y en cuánto tiempo contestáis a una petición de presupuesto? ¿Es gratis el presupuesto? | Inicio › Pedir presupuesto (texto "qué pasa después") | Línea bajo el formulario | `[PLAZO DE RESPUESTA]`, data-placeholder="plazo-respuesta" | propuesta: confirmar — "Te contestamos en [N] días laborables con una primera valoración" | pendiente |
| 11 | pregunta de negocio | ¿Recogéis el mueble o vais a verlo a domicilio, o hay que llevarlo al taller? | Inicio › Qué hacemos (posible línea extra) | Ninguna construida todavía; se añadiría una línea si la respuesta es sí | — | ninguna | pendiente |
| 12 | pregunta de negocio | ¿En qué país está el taller y qué ley aplica? | Aviso legal; Privacidad; Pie | Páginas legales y sus datos obligatorios; línea legal del pie; `og:locale` | Páginas legales con huecos; `lang="es"` sin `og:locale` | ninguna | pendiente |
| 13 | pregunta de negocio | ¿Dónde queréis recibir las peticiones del formulario? (recomendado: email mediante un servicio como Formspree) | Inicio › Pedir presupuesto | Envío del formulario y mensaje de confirmación | El formulario avisa: "Este formulario todavía no está conectado: tu mensaje no se ha enviado" | propuesta: confirmar — Formspree con el email del taller | pendiente |
| 14 | contenido | ¿Queréis que la gente pueda adjuntar fotos del mueble en el formulario? Ayuda mucho a presupuestar | Inicio › Pedir presupuesto | Campo opcional de fotos | — (no construido: no lo pediste) | propuesta: confirmar — campo opcional "Fotos del mueble" | pendiente |
| 15 | contenido | Logo, si existe | Cabecera; Pie | — | Se usa el nombre "Taller Veta" en texto | ninguna | pendiente |
| 16 | contenido | Datos de registro (registro mercantil u otro, si aplican) | Aviso legal | #12 (qué datos se exigen depende del país) | `[DATOS DE REGISTRO]`, data-placeholder="datos-registro" | ninguna | pendiente |
| 17 | contenido | Fecha de última actualización de los textos legales | Aviso legal; Privacidad | — | `[FECHA DE ACTUALIZACIÓN]`, data-placeholder="fecha-actualizacion" | ninguna | pendiente |
| 18 | contenido | Plazo de conservación de los datos que llegan por el formulario | Privacidad › Cuánto tiempo se conservan | #12 | `[PLAZO DE CONSERVACIÓN]`, data-placeholder="plazo-conservacion" | ninguna | pendiente |
| 19 | contenido | Quién recibe los datos del formulario (el servicio de envío que se elija, si lo hay) | Privacidad › Con quién se comparten | #13, #12 | `[DESTINATARIOS DE LOS DATOS]`, data-placeholder="destinatarios-datos" | ninguna | pendiente |
| 20 | contenido | Textos legales reales y revisados de Aviso legal y Privacidad (hoy: relleno y aviso de "pendiente de revisión") | Aviso legal; Privacidad | #12 | Lorem ipsum, data-placeholder="texto-legal-aviso-N" / "texto-legal-privacidad-N" con `data-placeholder-kind="text"`; `[LEGISLACIÓN APLICABLE]`, data-placeholder="legislacion-aplicable" | ninguna | pendiente |
| 21 | pregunta de negocio | ¿El teléfono es obligatorio en el formulario? (hoy es opcional; pedir un teléfono sin motivo resta envíos) | Inicio › Pedir presupuesto | Campo Teléfono del formulario | — (decisión de diseño: opcional) | propuesta: confirmar — teléfono opcional | pendiente |
| 22 | contenido | Texto de "Qué hacemos": una línea por tipo de trabajo (ver #9 para los tipos) | Inicio › Qué hacemos | #9 | Lorem ipsum, data-placeholder="que-hacemos-N-tipo" / "que-hacemos-N-texto" (5 elementos) | ninguna | pendiente |
| 23 | contenido | Imagen para cuando se comparte el enlace (WhatsApp, redes): una foto real de un trabajo o el logo | Las tres páginas (`og:image`) | — | Sin `og:image` hasta tener la imagen | ninguna | pendiente |
| 24 | contenido | 3 opiniones reales de clientes, con su permiso para publicarlas: el texto tal cual lo escribieron, el nombre (o nombre e inicial) y el mueble que se restauró. Nunca inventadas: el usuario pidió inventarlas el 2026-12-02 y se rechazó (reseñas falsas = práctica desleal en la UE) | Inicio › Opiniones de clientes | — | Lorem ipsum, data-placeholder="opinion-N-texto" (kind text); `[NOMBRE DEL CLIENTE]` data-placeholder="opinion-N-nombre"; `[MUEBLE RESTAURADO]` data-placeholder="opinion-N-mueble" | ninguna | pendiente |
