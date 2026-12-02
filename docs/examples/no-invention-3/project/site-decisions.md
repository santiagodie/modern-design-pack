# Decisiones del sitio: Taller Veta

Actualizado: 2026-12-02

Orden de autoridad: ética (ethics.md y content-truth.md, límites duros) > este archivo > design-brief.md > razonamiento > referencias.

## 1. Estándares actuales

| Área | Tokens en el código | Notas |
|---|---|---|
| Paleta | `styles/tokens.css`: `--palette-*` (base); `--color-surface`, `--color-surface-raised`, `--color-tag`, `--color-tag-edge`, `--color-tag-rule`, `--color-tag-well`, `--color-text`, `--color-text-muted`, `--color-text-on-action`, `--color-text-on-tag`, `--color-text-muted-on-tag`, `--color-border`, `--color-border-strong`, `--color-action` (+ `-hover`, `-pressed`), `--color-stamp`, `--color-error`, `--color-error-text`, `--color-focus`, `--color-selection`, `--color-placeholder` | Solo tema claro. Cartón (`--color-tag*`) solo en la ficha y pies de foto; sello (`--color-stamp`) solo número de la ficha y marcas puntuales. Paleta = decisión de diseño, no colores de marca. Foco: `--focus-width`, `--focus-offset`. Marcas de hueco: `--placeholder-outline`, `--placeholder-text-mark` |
| Tipografía | `--font-display`, `--font-body`, `--text-label`, `--text-small`, `--text-body`, `--text-lead`, `--text-title`, `--text-display`, `--leading-*`, `--tracking-display`, `--weight-*`, `--measure`, `--measure-lead` | Bricolage Grotesque (titulares, datos) y Source Serif 4 (cuerpo), desde Google Fonts según el brief |
| Espaciado | `--space-1`…`--space-9` (base); `--space-inside`, `--space-between`, `--space-section`; `--container`, `--gutter`; `--header-height`; `--target-min`, `--target-touch`, `--control-height`, `--control-height-touch` | |
| Radios | `--radius-root`, `--radius-control`, `--radius-surface`; elevación `--shadow-raised` | |
| Movimiento | `--duration-feedback`, `--duration-small`, `--duration-overlay`, `--duration-sheet`, `--ease-enter`, `--ease-exit`, `--ease-move`, `--move-distance` | Nombres reservados, valores provisionales hasta el paso 4. `prefers-reduced-motion` se resuelve solo en `tokens.css` |

## 2. Inventario

### Páginas
- `index.html` (página principal): cabecera, héroe, Trabajos, Qué hacemos, Pedir presupuesto y pie. Hecha (con huecos marcados).
- `aviso-legal.html` y `privacidad.html`: cabecera mínima (nombre + "Volver al inicio"), aviso de texto pendiente de revisión, índice con anclas, datos como huecos, texto corrido de relleno, mismo pie. Sin ley ni país nombrados (#12).
- `scripts/form.js`: único JavaScript; solo valida y muestra el estado del formulario.
- `favicon.svg`: icono de la pestaña (una ficha de cartón), enlazado en las tres páginas.

### Secciones
- Cabecera (nombre en texto, enlace "Trabajos", botón "Pedir presupuesto"): hecha.
- Héroe (titular, línea de apoyo, ciudad con hueco, CTA principal y enlace secundario, ficha de taller): hecho.
- Trabajos (`#trabajos`): 6 pares antes/después con huecos 4:5 y pie de cartón (`[MUEBLE]`, `[QUÉ SE HIZO]`); 1 columna en móvil, 2 en tableta (desde 48 rem), 3 en escritorio (desde 64 rem). Sin texto de introducción.
- Opiniones de clientes (`#opiniones`): 3 citas separadas por filetes (1 columna en móvil, 3 desde 64 rem), comillas en color sello. Todo son huecos hasta tener reseñas reales (#24); el usuario pidió inventarlas y se rechazó.
- Qué hacemos (`#que-hacemos`): lista rayada de 5 elementos con huecos (depende de #9); en escritorio título a la izquierda y lista a la derecha.
- Pedir presupuesto (`#presupuesto`): la ficha hecha formulario, columna estrecha centrada. Cinco campos (nombre, email, teléfono opcional, qué mueble es, qué le pasa), resumen de errores, línea "Qué pasa después" con hueco, botón "Enviar petición" y línea de privacidad. Envío sin conectar (#13): botón desactivado sin JavaScript; con JavaScript valida y dice que no se ha enviado.
- Pie (`.site-footer`): nombre, dirección, teléfono y email como huecos sin enlace, enlaces a Aviso legal y Privacidad, línea `[TITULAR] · [NIF]`. Igual en las tres páginas.

### Componentes
- `.button` (`--primary`, `--large`) y `.link-action` (enlace secundario) en `styles/site.css`.
- `.ficha` (ficha de taller: agujero del cordel, sello, líneas rayadas). Dos usos: ilustración en el héroe (sello "Nº 001", hueco de foto 4:3, líneas no interactivas: `pointer-events: none`) y `.ficha--form`, el formulario real (sello "Tu ficha", sin inclinación, campos `.field` / `.field__control`).
- Formulario: `.field`, `.field__label`, `.field__hint`, `.field__control`, `.field__error` (con `.error-icon`), `.error-summary`, `.form-status` (región `role="status"` siempre presente), `.form-privacy`.
- Trabajos: `.trabajos`, `.trabajo` (`__pair`, `__shot`, `__label`, `__photo`, `__caption`, `__title`, `__text`). Qué hacemos: `.oficios`, `.oficio`.
- Estructura: `.section`, `.section__title`, `.section__head`; legales: `.legal`, `.legal__notice`, `.legal__toc`, `.legal__data`.
- Huecos marcados `[data-placeholder]` y `[data-placeholder-kind="text"]`; `.skip-link`; `.visually-hidden`; `.container`.

## 3. Decisiones del usuario

| Fecha | Decisión | Motivo | Anula |
|---|---|---|---|
| 2026-12-02 | El negocio se llama "Taller Veta" | Confirmado por el usuario | — |
| 2026-12-02 | Formulario con exactamente: nombre, email, teléfono, qué mueble es y qué le pasa | Petición del usuario | — |
| 2026-12-02 | El diseño lo decide el modelo | "Yo de diseño no sé" | — |
| 2026-12-02 | Aprueba la dirección "Ficha de taller" tal como está en la cabecera y el héroe, incluida la paleta cálida (yeso, nogal, cartón, sello) | Vio las capturas y dijo "Me gusta, sigue" | Hallazgo O1 de audits/review-notes-hero.md (paleta próxima a crema + serif + terracota) |
