# Actualización del 1 de diciembre de 2026: preparación para AdSense, buscador y destacados de hoy

Este informe va dentro del zip, en la carpeta `LEEME-no-subir/`. **No subas esa carpeta a la web**: es solo para ti.

---

## 1. Qué te ha dicho Google y qué significa

AdSense ha rechazado la web por **«contenido de poco valor»**. No es una infracción concreta ni una sanción: es una valoración general de la web en tres puntos:

1. **Valor propio**: que lo que ofreces sea útil y no una copia de lo que ya hay en mil sitios.
2. **Mantenimiento**: que se vea que la web está cuidada, ordenada y que se actualiza.
3. **Interés de los usuarios**: que haya gente que la use y vuelva.

Revisando la web con esos criterios, encontré estos problemas:

- **Contenido delicado**: 6 juegos de casino (simulan apuestas), 15 tests de fans de franquicias ajenas (Harry Potter, Marvel, Naruto, South Park…), 5 tests de salud (TDAH y Reloj de la muerte) y 7 tests de sexualidad e identidad (incluidos Omegaverse y el test de pureza de Rice). Son justo los temas que Google revisa con más cuidado (juegos de azar, marcas ajenas, salud y contenido sexual).
- **Páginas casi iguales**: 10 conversores de medidas con la misma estructura, cada uno en su página.
- **Páginas con poco texto propio**: unas 40 fichas con menos de 350–380 palabras y varias categorías muy cortas.
- **Nadie sabía quién está detrás**: no había una página «Sobre el proyecto».
- **Registro de cambios casi vacío**: solo existía la versión 1.1.
- **Web muy nueva**: más de 300 páginas publicadas en dos días de noviembre. Esto **no se puede arreglar con código**: Google necesita ver la web funcionando un tiempo y con visitas reales.

---

## 2. Qué he cambiado

### Contenido retirado (de momento)

Están en **borrador**, no borrados. Para recuperar uno, cambia `"estado": "borrador"` por `"estado": "publicado"` en su `ficha.json` y vuelve a construir. La lista completa está en `pruebas/retirados.py`.

| Grupo | Elementos |
|---|---|
| Casino (6) | Tragaperras, Ruleta europea, Blackjack, Vídeo póker, Raspa y gana, Abrir sobres |
| Fans de franquicias (15) | Harry Potter, Breaking Bad, Los Simpson, Marvel, Star Wars, Stranger Things, Percy Jackson, Juego de Tronos, Universo DC, South Park, Naruto, Dragon Ball, Jujutsu Kaisen, Haikyu!!, JoJo's |
| Salud (5) | TDAH en adultos, TDAH en niños, TDA: déficit de atención, Hiperactividad e impulsividad, Reloj de la muerte |
| Sexualidad e identidad (7) | Orientación sexual, Lésbico, Homosexual, Bisexual, Trans, Omegaverse, Pureza de Rice |

Con ellos desaparecen las categorías «Casino y azar», «TDAH y atención», «Series, libros y cine» y «Anime y manga». La categoría «Relaciones» se queda con los 4 tests de amor y ahora se llama «Relaciones y amor». En la página de la versión 1.1 de Actualizaciones, los enlaces a los tests retirados se han quitado y se indica que están retirados.

### Conversor de unidades

Los 10 conversores de medidas (longitud, peso y masa, volumen, superficie, temperatura, tiempo, velocidad, presión, energía y almacenamiento digital) son ahora **una sola herramienta**: `herramientas/conversor-de-unidades/`. Se elige la magnitud con unos botones y debajo hay una guía de cada una (unas 3.000 palabras en total, con todos los textos que tenían antes y una introducción nueva).

Las direcciones antiguas **siguen funcionando**: llevan directamente a la magnitud correspondiente (por ejemplo, `conversor-de-presion/` abre el conversor de unidades con «Presión» elegida). En GitHub Pages esto se hace con una página de paso; en Cloudflare Pages, además, con una redirección 301 (archivo `_redirects`), que es lo que Google prefiere.

*Nota*: en mi pregunta te dije «18 conversores», pero eran 10 de medidas; los otros 8 (CSV, JSON, audio, mayúsculas, números a letras, romanos, sistemas numéricos) son herramientas distintas y siguen igual.

### Páginas ampliadas (38)

He añadido a cada una una sección nueva con contenido útil de verdad: ejemplos resueltos paso a paso, errores típicos y datos de referencia. Por ejemplo:

- **Herramientas**: extraer, eliminar, girar, dividir y unir PDF; PDF a JPG/PNG (con los píxeles que sale cada calidad); calculadoras de notas, redondeo (con las funciones equivalentes de Excel), proporciones, fracciones, regla de tres, potencias, descuentos (incluida la norma española del «precio anterior» en las rebajas), porcentajes, media ponderada, científica, horas lectivas, IVA (con un ejemplo de factura de autónomo); horarios de estudio y Pomodoro.
- **Juegos**: Velocidad mental (prueba del nueve), Mayor o menor, Mente matemática, Quién soy, El intruso, Qué palabra soy, El impostor, Detecta el patrón, El superviviente, Entrenador campeón, Goleadores, Regates, Ordena la historia, Cultura general, Parejas y 2048.
- **Tests**: vocabulario de ruso y errores ortográficos comunes.

También he ampliado las introducciones de 7 categorías cortas (Conversores, Memoria, Batallas, Geografía, Satisfactorios, Español e Idiomas).

### Página «Sobre el proyecto»

Nueva página en `legal/sobre-el-proyecto/` con tu nombre, que eres estudiante de DAW, por qué nació la web y, con sinceridad, que se programa con ayuda de IA y después se prueba a mano y con pruebas automáticas. Sale en el pie de todas las páginas, en el bloque de información de la portada y con una frase en el bloque «Trabajo y juego en el mismo sitio» de la portada.

### Versión 1.2 en Actualizaciones

Nueva entrada con lo que ve el usuario: el buscador, los destacados de hoy, el conversor de unidades, la página Sobre el proyecto y los textos ampliados. No menciona nada de SEO, velocidad ni lo retirado.

### Lo de antes de esta tarea (portada y buscador)

- **Buscador en todas las páginas**: campo junto al menú (al lado de Herramientas, Recursos, Juegos y Tests) en el ordenador y lupa en el móvil. Busca en herramientas, guías, juegos y tests, ignora mayúsculas y tildes, enseña hasta 8 resultados y se maneja con el teclado. No guarda nada.
- **Barra grande en la portada**: «¿Qué necesitas?». La he puesto **justo debajo del anuncio de la portada** (así entendí «se dejará debajo el anuncio»). Si querías decir que la barra grande no hiciera falta, dímelo y la quito; el buscador de la cabecera se queda igual.
- **Destacados de hoy**: cada sección enseña 5 elementos que cambian cada día (hora de Madrid), con títulos como «Juegos destacados de hoy» y «Tests destacados de hoy» (en plural, que es como suena natural). Debajo van las categorías con su número de elementos. La portada ha pasado de unos 490 enlaces a unos 110.
- **La página ya no «salta» al cargar** en 40 tests y herramientas, y el hueco del anuncio superior se mantiene aunque Google no sirva anuncio.

---

## 3. Lo que tienes que hacer tú

### Paso 1: subir los archivos

Sube el contenido del zip (todo menos la carpeta `LEEME-no-subir/`) a la web, igual que en las entregas anteriores, sustituyendo lo que ya hay.

### Paso 2: borrar lo retirado del servidor (importante)

El zip solo trae archivos nuevos o cambiados. Las páginas retiradas **siguen en la web hasta que las borres**, y si siguen ahí Google las seguirá viendo. Borra estas carpetas y archivos:

```
assets/css/juegos-casino.css
assets/js/juegos-casino.js
herramientas/conversor-de-almacenamiento-digital/app.js
herramientas/conversor-de-energia/app.js
herramientas/conversor-de-longitud/app.js
herramientas/conversor-de-peso-y-masa/app.js
herramientas/conversor-de-presion/app.js
herramientas/conversor-de-superficie/app.js
herramientas/conversor-de-temperatura/app.js
herramientas/conversor-de-tiempo/app.js
herramientas/conversor-de-velocidad/app.js
herramientas/conversor-de-volumen/app.js
juegos/abrir-sobres/
juegos/blackjack/
juegos/categoria/casino-azar/
juegos/raspa-y-gana/
juegos/ruleta-europea/
juegos/tragaperras/
juegos/video-poker/
tests/categoria/cultura-pop/
tests/categoria/series-cine/
tests/categoria/tdah/
tests/reloj-de-la-muerte/
tests/test-bisexual/
tests/test-de-breaking-bad/
tests/test-de-dragon-ball/
tests/test-de-haikyu/
tests/test-de-harry-potter/
tests/test-de-hiperactividad-e-impulsividad/
tests/test-de-jojos-bizarre-adventure/
tests/test-de-juego-de-tronos/
tests/test-de-jujutsu-kaisen/
tests/test-de-los-simpson/
tests/test-de-marvel/
tests/test-de-naruto/
tests/test-de-orientacion-sexual/
tests/test-de-percy-jackson/
tests/test-de-pureza-de-rice/
tests/test-de-south-park/
tests/test-de-star-wars/
tests/test-de-stranger-things/
tests/test-de-tda-inatencion/
tests/test-de-tdah-en-adultos/
tests/test-de-tdah-en-ninos/
tests/test-del-universo-dc/
tests/test-homosexual/
tests/test-lesbico/
tests/test-omegaverse/
tests/test-trans/
```

Si te resulta pesado borrarlas una a una en GitHub, dímelo y te preparo un zip con la web completa para sustituirla entera.

### Paso 3: Search Console

1. Entra en Search Console → **Sitemaps** y vuelve a enviar `sitemap.xml` (ya no incluye las páginas retiradas).
2. Las páginas borradas darán error 404 y Google las irá quitando solo en unos días o semanas. No hace falta pedir su retirada.
3. Comprueba en **Páginas** que Google va indexando la web. Si tiene muy pocas páginas indexadas, AdSense lo nota.

### Paso 4: cuándo volver a solicitar la revisión

**Mi recomendación honesta: espera entre 3 y 4 semanas** antes de pedir la revisión, en lugar de hacerlo hoy mismo. El motivo:

- Google tiene que volver a rastrear la web para ver los cambios.
- La web tiene apenas tres semanas de vida y casi todo se publicó a la vez. Un poco más de antigüedad, con actualizaciones repartidas en el tiempo, ayuda en el punto de «mantenimiento continuo».
- El tercer punto, el interés de los usuarios, solo mejora con visitas reales: compartir las herramientas donde de verdad sean útiles (por ejemplo, la calculadora de faltas de FP o las de notas con compañeros de clase) cuenta más que cualquier cambio en el código.

Mientras tanto, lo que más ayuda es **publicar poco a poco** contenido nuevo y útil (una guía o una herramienta cada pocos días, no veinte de golpe) y anotarlo en Actualizaciones.

Nadie puede garantizar la aprobación: es una decisión de Google. Pero con estos cambios la web es claramente más sólida en los tres puntos que piden.

### Paso 5 (cuando quieras): pasar a Cloudflare Pages

Sigue pendiente lo que hablamos de mudar la web de GitHub Pages a Cloudflare Pages. Con Cloudflare funcionan las cabeceras de seguridad (`_headers`) y las redirecciones 301 de los conversores (`_redirects`). Cuando quieras empezamos; lo primero que necesito saber es **dónde tienes registrado el dominio** trabajoyjuego.es.

---

## 4. Comprobaciones hechas

- Construcción del sitio y revisión completa (`python3 sitio.py comprobar`): sin errores ni avisos.
- Pruebas de Python (632): todas pasan.
- Pruebas en Chrome real (95 juegos, 155 herramientas, todos los tests, portada, legal, categorías, saltos de diseño, destacados y buscador): pasan. En la primera vuelta fallaron algunas pruebas que contaban los elementos retirados o que esperaban anuncios en la copia de pruebas; las corregí y las repetí.
- Prueba nueva del buscador en Chrome: escritorio, móvil con lupa, barra de la portada, teclado, contraste en modo claro y oscuro, sin desbordes y sin guardar nada.
- El conversor de unidades pasa los 81 casos de conversión que tenían los 10 conversores antiguos, cada uno en su magnitud.

## 5. Archivos del proyecto que han cambiado (para tu copia)

- Nuevos: `herramientas/conversor-de-unidades/`, `legal/sobre-el-proyecto/`, `actualizaciones/version-1-2/`, `pruebas/buscador.mjs`, `pruebas/retirados.py`, `pruebas/retirados.mjs`.
- Cambiados: las `ficha.json` de los elementos retirados (estado borrador), `config/sitio.json` (redirecciones), `herramientas/seccion.json`, `juegos/seccion.json` y `tests/seccion.json` (textos de categorías), las 38 `pagina.html` ampliadas, tres guías de Recursos (enlaces al conversor nuevo), `actualizaciones/version-1-1/pagina.html`, `portada/sobre/sobre.html`, el motor (`motor/paginas.py`, `motor/comprobar.py`, `motor/seguridad.py`), varias pruebas y la documentación (`docs/CARPETAS.md`, `docs/HERRAMIENTAS.md`, `docs/PENDIENTES.md`).
