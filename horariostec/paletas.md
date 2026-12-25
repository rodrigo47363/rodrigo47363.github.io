# Inventario de paletas de colores

Inventario de los colores definidos en el sitio personal y en HorariosTec. Se revisaron hojas CSS fuente, el CSS compilado que carga el sitio, HTML, componentes TypeScript y SVG/PNG. Los valores de sombras y transparencias aparecen agrupados con su color base cuando corresponde.

## HorariosTec

### Paleta principal clara

Tokens de `horariostec/app/src/styles.css`; el CSS se publica integrado en `horariostec/assets/index-*.js` para que la página funcione también por `file://`.

| Uso | Color |
| --- | --- |
| Azul principal | `#1e88e5` |
| Azul de interacción | `#0867e8` |
| Cian secundario | `#00bcd4` |
| Fondo suave de acento | `#e3f5fa` |
| Texto principal | `#121212` |
| Texto secundario | `#64646b` |
| Superficie | `#fffdf9` |
| Fondo | `#f5f3ef` |
| Borde / arena | `#e7e5df` |
| Arena azulada | `#d7e5ee` |
| Borde azul claro | `#b8d6e8` |

Algunos nombres de tokens, como `--wine`, `--terracotta` y `--mustard`, son nombres heredados. En claro ahora resuelven a azul o cian, no a vino, terracota ni mostaza.

### Paleta oscura original

El tema oscuro de la app conserva el rosa suave y los fondos cálidos originales.

| Uso | Color |
| --- | --- |
| Rosa de acento | `#e28b82` |
| Borgoña de interacción | `#a94742` |
| Fondo rosa oscuro | `#382323` |
| Fondo principal | `#171514` |
| Superficie | `#211d1c` |
| Texto principal | `#f3eae6` |
| Texto secundario | `#c3b3ad` |
| Panel / arena | `#302927` |
| Borde | `#493d39` |
| Borde fuerte | `#68534c` |
| Cian de apoyo | `#75b9c5` |
| Mostaza secundaria | `#b98200` |
| Verde secundario | `#21804e` |

El control de tema usa además el amarillo `#f3c96b`. Las acciones principales en oscuro conservan el granate `#873b3b`, con borde rosa oscuro `#a9514c`.

### Reseñas

`horariostec/reviews.html` tiene un tema propio, no consume los tokens de `app/src/styles.css`.

| Modo | Colores principales |
| --- | --- |
| Claro | Azul `#1e88e5`; azul pálido `#e3f5fa`; fondo `#f5f3ef`; superficie `#fffdf9`; tinta `#121212`; texto secundario `#64646b`; borde `#e7e5df`. |
| Oscuro | Rosa `#ff4d6d`; rosa translúcido `#ff4d6d2e`; fondo `#0f172a`; superficie `#1e293b`; tinta `#f8fafc`; texto secundario `#94a3b8`; borde `#334155`. |

Los puntajes, enlaces y botones usan el color de acento de cada modo. Con la paleta azul o borgoña clásica en modo oscuro, Reseñas usa el tema cálido oscuro de la app (`#e28b82`, `#171514`); con Aurora usa navy/rosa. Los errores tienen su propio rojo (`#b42318` en claro y `#fecaca` en oscuro).

### Colores de horarios y carreras

El calendario asigna colores fijos a ocho categorías. Se usan en el borde izquierdo de materias, también en la vista previa y en la exportación:

| Categoría | Color |
| --- | --- |
| 0 | `#187d7e` |
| 1 | `#e25d4e` |
| 2 | `#d89d2b` |
| 3 | `#86131b` |
| 4 | `#2d8069` |
| 5 | `#566c9d` |
| 6 | `#9b7a28` |
| 7 | `#ae5143` |

Las tarjetas de carrera tienen otra asignación: Sistemas termina usando `#2c9660`; Gestión Empresarial usa `--petrol` (azul en claro, cian en oscuro); Mecatrónica usa `--terracotta` (cian en claro, rosa en oscuro); Mecánica usa `--wine` (azul en claro, rosa en oscuro); Industrial usa `#887018`; Eléctrica `#9b6500`; Electrónica `#246b80`; Materiales `#765b79`. Hay reglas posteriores que reemplazan las definiciones originales de Sistemas y Gestión.

### Colores fijos de componentes

Aunque los tokens principales siguen los temas, `app/src/styles.css` conserva muchos valores literales de estilos anteriores. Ejemplos: `#fffdfb`, `#fffaf8`, `#fff8f5`, `#f2e3dd`, `#f0e5df`, `#dfd0c8`, `#d1b2aa`, `#d43e21`, `#bd2929`, `#b8ebc7` y `#203329`. También hay métricas semánticas rojas, amarillas y verdes, y superficies de ilustraciones con varias tintas.

El archivo fuente contiene 155 valores hexadecimales únicos. Ese total mezcla paletas de tema, colores semánticos, categorías de calendario, componentes heredados y estilos de exportación; no representa 155 colores de marca.

### Activos gráficos y duplicados

- `horariostec/icon.png` lleva colores incrustados en la imagen: predominan borgoña alrededor de `#820e17` y rojo alrededor de `#e14b3f`. No cambian al alternar el tema.
- Tanto el HTML fuente `horariostec/app/index.html` como el publicado `horariostec/index.html` declaran `#1e88e5` como `theme-color`.
- `horariostec/app/public/reviews.html` y `horariostec/reviews.html` están sincronizados. Reseñas conserva azul claro y navy/rosa oscuro; sus variables se ajustan a la selección compartida de paleta.

## Sitio personal del repositorio

La hoja `css/style.css` define otra paleta independiente:

| Modo | Fondo | Texto | Acento | Secundarios |
| --- | --- | --- | --- | --- |
| Oscuro | `#0f172a` | `#f8fafc` | Rosa `#ff4d6d` | Hover `#ff7a93`, borgoña `#720917`, panel translúcido `rgba(30, 41, 59, .72)`, borde `#334155`. |
| Claro | `#fbf6f3` | `#1f1917` | Borgoña `#720917` | Hover `#8a1222`, panel blanco translúcido, borde `#e2d2c8`, rosa `#c45b67`. |

Además de la paleta de interfaz hay colores semánticos para estados (`#ef4444`, `#10b981`) y temas de terminal/código tipo GitHub (`#0d1117`, `#c9d1d9`, `#30363d`, `#79c0ff`, entre otros). Los SVG de lenguajes, herramientas y criptomonedas mantienen sus colores de marca; ejemplos: Python `#3776ab`, JavaScript `#f7df1e`, Bitcoin `#f7931a`, Kali `#557c94` y Ethereum `#3c3c3d`.

## Resumen

La ruta `#/paletas` muestra diez opciones seleccionables: Brisa, Vino, Aurora, Bosque, Océano, Lavanda, Ámbar, Niebla, Coral y Monocromo. La elección queda en `localStorage` bajo `horariostec-palette` y se comparte con Reseñas. El repositorio contiene tres sistemas base de interfaz: la paleta rosa/borgoña del sitio personal, la paleta azul clara más el tema oscuro rosa de HorariosTec y la paleta autónoma azul/navy/rosa de Reseñas. Dentro de HorariosTec quedan colores fijos de categorías, estados, ilustraciones y reglas heredadas; por eso el color visible de algunos controles o tarjetas puede variar aunque cambie el tema principal.

## Cuarta opción: Bosque

- Claro: acento verde `#236b57`, salvia `#4d9b7c`, fondo `#f1f6f2`.
- Oscuro: menta `#70d6ae`, menta clara `#9be3c4`, fondo pino `#101a17`.
- La selección se mantiene entre páginas y también se aplica al archivo de Reseñas.

## Opciones añadidas

- **Lavanda:** `#7051a8` sobre lila pálido; `#c4b5fd` sobre ciruela oscura.
- **Ámbar:** `#946200` sobre marfil cálido; `#f2c14e` sobre carbón cálido.
- **Niebla:** `#475569` sobre gris frío; `#cbd5e1` sobre pizarra profunda.
- **Coral:** `#c4513e` sobre melocotón claro; `#ff927d` sobre carbón cálido.
- **Monocromo:** negro `#171717` sobre blanco en claro; blanco suave `#f5f5f5` sobre negro `#090909` en oscuro.

Cada una incluye colores coordinados para fondos, superficies, texto y bordes en ambos modos.

## Quinta opción: Océano

- Claro: azul `#1769aa`, celeste `#57b8e8`, fondo frío `#f1f7fc`.
- Oscuro: azul brillante `#60a5fa`, celeste `#7dd3fc`, fondo azul noche `#0b132b`.
- La selección se mantiene entre páginas y también se aplica al archivo de Reseñas.
