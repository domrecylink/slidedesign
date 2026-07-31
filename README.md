# Recylink Slide Kit

Kit de slides de Recylink como Design Component (`.dc.html`), pensado para usarse
con el template *slide* de [Claude Design](https://claude.ai/design). El código de
este repo **es** el diseño: cada slide es un `<section>` con estilos inline dentro
de un `<x-import>` de `deck-stage`.

Origen: proyecto de Claude Design `641c8d55-1fbb-4bdf-bed9-259adc0bce77`.

## Archivos

| Archivo | Qué es |
| --- | --- |
| `Recylink Slide Kit.dc.html` | Plantilla del deck. Los 6 arquetipos de slide. Editar aquí. |
| `Recylink Card Kit.dc.html` | Galería/spec de los 10 componentes de tarjeta, un slide por componente. |
| `cards.js` | Los 10 componentes de tarjeta como custom elements. |
| `deck-stage.js` | Web component `<deck-stage>` (scaffold de omelette). Escenario 1920×1080, navegación por teclado, speaker notes, auto-escalado. No editar a mano. |
| `support.js` | Runtime de Design Components (`dc-runtime`), generado. No editar. |
| `logo-recylink.png` | Logo horizontal a color, usado en portada y cierre. |

## Arquetipos

| # | Nombre | Uso |
| --- | --- | --- |
| 01 | Portada | Título, subtítulo, logo, banda de gradiente. |
| 02 | Divisor | Alto contraste, número grande + nombre de sección. |
| 03 | Contenido | Título, bajada opcional, hasta 4 bullets. |
| 04 | Dos columnas | Etiqueta + detalle, fila repetible (4 filas). |
| 05 | Destacado | Un solo dato o cita, centrado. |
| 06 | Cierre | Mensaje final, logo, llamado a la acción. |

## Componentes de tarjeta (`cards.js`)

Diez custom elements a escala de proyección. Cargar con
`<helmet><script src="./cards.js"></script></helmet>` en el `.dc.html`, o con un
`<script src>` normal en HTML plano. Los estilos viven en shadow DOM: el CSS del
slide no entra y el del componente no sale.

| Tag | Componente | Atributos |
| --- | --- | --- |
| `<rec-metric>` | Métrica | `label` `value` `unit` `description` |
| `<rec-person>` | Persona | `name` `role` `initial` `contribution` |
| `<rec-quote>` | Destacado / Cita | `text` `attribution` |
| `<rec-info>` | Info con ícono | `icon` `title` `body` |
| `<rec-compare>` | Antes → Después | `label` `before` `after` `before-label` `after-label` |
| `<rec-section>` | Sección numerada | `number` `title` `subtitle` |
| `<rec-command>` | Bloque de comando | `label` `code` (o texto hijo) |
| `<rec-flow>` | Diagrama de flujo | `label` `steps` |
| `<rec-table>` | Tabla | `columns` `rows` `align` (o `<table>` hijo) |
| `<rec-callout>` | Callout | `variant` `icon` `title` `body` |

```html
<rec-metric label="Volumen retirado" value="1.284" unit="m³"
            description="Acumulado del período en las 12 sucursales activas."></rec-metric>
```

Cada atributo de texto tiene un slot equivalente, así que el atributo es solo el
contenido por defecto. Para texto con formato, usar los hijos:

```html
<rec-info icon="target" title="Meta 2026">
  Reducir <strong>18%</strong> el envío a relleno sanitario.
</rec-info>
```

`<rec-compare>` usa slots con nombre: `slot="before"` y `slot="after"`.

**Escala:** número de métrica 44px/700 · título 20–22px/700 · cita 24px/600 ·
cuerpo 16px/400 · label superior 14px/600 · monoespaciada 16px. Padding 28px,
radio 14px.

### `<rec-command>` — comandos y prompts

Contenedor oscuro (`#101828`), barra superior con mini rombo y label de contexto,
cuerpo monoespaciado de 16px. El comando va como **texto hijo**, no como
atributo, y se le quita la indentación común, así que se puede escribir indentado
dentro del slide:

```html
<rec-command label="PowerShell · Claude Code">
  # Levantar el kit para revisarlo
  PS C:\Slides&gt; python -m http.server 8000
</rec-command>
```

Resaltado de tres colores, no un lexer completo: prompt (`$`, `>`, `❯`, `PS …>`)
en `#5DCAA5`, flags (`-x`, `--larga`) en `#85B7EB`, comentarios (línea que
empieza con `#`, o ` # ` al final) en `#667085`. El resto en `#FCFCFD`.
Solo texto plano: el HTML dentro del tag se ignora.

### `<rec-flow>` — diagrama de flujo

Nodos rombo unidos por flechas Feather. Los intermedios van en trazo brand sobre
`#EAF4FB`; el último, relleno sólido en brand con texto blanco, porque es el que
cierra el proceso.

```html
<rec-flow label="Ciclo de retiro" steps="Solicitud|Coordinación|Retiro|Certificado"></rec-flow>
```

Nodo de 140px de lado (198px de diagonal). Etiquetas de una o dos palabras: el
ancho útil es de 148px. Cuatro nodos por fila; con más, envuelve.

### `<rec-table>` — tabla

Header en brand con texto blanco, filas alternadas blanco / `#F9FAFB`,
separadores `#E4E7EC`, radio 14px con overflow oculto. Primera columna en 600,
resto en secundario.

```html
<rec-table columns="Material|Volumen|Destino"
           align="left|right|left"
           rows="Cartón | 420 m³ | Reciclaje;
                 Plástico | 180 m³ | Reciclaje"></rec-table>
```

`;` separa filas, `|` separa celdas, y los espacios sobrantes se recortan.
`align="…|right|…"` alinea a la derecha y activa `tabular-nums` para que los
números queden en columna. Para datos más largos, poner un `<table>` real como
hijo — se lee de ahí y los atributos se ignoran. Seis filas como máximo si se
proyecta.

### `<rec-callout>` — avisos

Borde izquierdo de 5px en el color de acento, radio 0 de ese lado, ícono Feather,
título bold y cuerpo. Único componente con fondo teñido en lugar de blanco.

| `variant` | Acento | Fondo | Ícono por defecto |
| --- | --- | --- | --- |
| `info` (defecto) | `#0069A6` | `#EAF4FB` | `info` |
| `warning` | `#F79009` | `#FEF0C7` | `alert-triangle` |
| `error` | `#F04438` | `#FEE4E2` | `alert-octagon` |
| `success` | `#039855` | `#D1FADF` | `check-circle` |

El ícono se puede reemplazar con `icon="…"`. Un `variant` desconocido cae a
`info` y avisa por consola. Uno por slide: si hay dos, ninguno es urgente.

> Ojo con los dos verdes: `<rec-callout variant="success">` usa `#039855` como
> acento, mientras que el panel *Después* de `<rec-compare>` usa `#05603A` para
> el texto. Son los dos valores que están especificados; no son intercambiables.

**Íconos Feather** disponibles (`icon="…"`): `alert-circle` `alert-octagon`
`alert-triangle` `arrow-right` `bar-chart-2` `check-circle` `chevron-right`
`clock` `file-text` `info` `map-pin` `package` `refresh-cw` `target` `terminal`
`trending-up` `truck` `users` `x-circle` `zap`. Un nombre desconocido cae a
`info` y avisa por consola. Para agregar más, sumar el path al objeto `ICONS` de
`cards.js`.

**Reglas:** fondo blanco con borde `#E4E7EC` en los ocho componentes claros; las
dos excepciones deliberadas son `<rec-command>` (oscuro) y `<rec-callout>`
(teñido según variante). El rombo va en trazo de 1,5px como acento; lo llevan
relleno solo `<rec-section>`, `<rec-person>` (en brand claro) y el nodo final de
`<rec-flow>`. El verde de éxito `#05603A` aparece únicamente en el panel
*Después* de `<rec-compare>`.

**Componentes que leen sus hijos** (`<rec-command>` y `<rec-table>`) usan un
`MutationObserver` en vez de leer el DOM una sola vez: durante el parseo del HTML
el custom element se actualiza *antes* de que existan sus hijos, y un framework
puede agregarlos un tick después.

`window.RecCards` expone `{ tokens, icons, icon, rhombus }` por si un slide
necesita el rombo o un ícono suelto, fuera de una tarjeta.

## Tokens de marca

```
Azul oscuro   #00528B
Azul primario #0069A6
Azul hover    #00528B
Teal          #00A6A6
Azul claro    #B3DFF5
Tinta         #101828
Texto suave   #475467
Gris borde    #E4E7EC
Fondo claro   #FCFCFD
```

Tipografía: **Plus Jakarta Sans** (400 / 600 / 700), vía Google Fonts.
Motivo gráfico: cuadrados rotados 45° (diamantes), en grilla 3×3 o sueltos.

## Props

Definidas en el bloque `<script type="text/x-dc" data-dc-script>` al final del `.dc.html`:

| Prop | Editor | Default |
| --- | --- | --- |
| `footerText` | text | `Recylink · 2026` |

Se interpola en los slides con `{{ footerText }}`.

## Uso local

Los tres archivos deben quedar juntos: el `.dc.html` carga `./support.js`,
`./deck-stage.js` y `./logo-recylink.png` por ruta relativa. Servir la carpeta
por HTTP (no `file://`) y abrir el `.dc.html`:

```bash
python -m http.server 8000
# http://localhost:8000/Recylink%20Slide%20Kit.dc.html
```

## Agregar un slide

Copiar un `<section>` existente dentro del `<x-import>` y ajustar:

- `data-label` — nombre corto en el navegador de slides.
- `data-screen-label` — nombre en pantalla.
- `data-speaker-notes` — notas del presentador.

Mantener los estilos inline (sin stylesheet propio) y el `font-family` en el
`<section>`, tal como los arquetipos existentes.
