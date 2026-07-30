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
