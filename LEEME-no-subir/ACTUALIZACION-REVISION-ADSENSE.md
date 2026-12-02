# Actualización del 1 de diciembre de 2026 (2): revisión de AdSense, puntos 1 a 21

Este informe va dentro del zip, en la carpeta `LEEME-no-subir/`. **No subas esa carpeta a la web.**

## 1. Cómo subirla

- **Lo más simple: `trabajoyjuego-web-completa.zip`.** Sustituye el contenido de la carpeta publicada por el del zip (todo menos `LEEME-no-subir/`).
  Lleva `.nojekyll` y `CNAME` (con `trabajoyjuego.es`): en GitHub Pages **hacen falta** (sin `CNAME` la web da el 404 de GitHub Pages que viste);
  en Cloudflare Pages no molestan.
- **Solo lo cambiado: `publicar-revision-adsense.zip`.** Copia su contenido encima de lo publicado y borra lo que lista `LEEME-no-subir/ARCHIVOS-A-BORRAR.txt`
  (carpetas y archivos que ya no existen).

## 2. Qué se ha hecho

- **Anuncios ocultos, con el código intacto.** `config/publicidad.json` tiene ahora `"ocultar": true`. No se ve ningún hueco y **no se pide ningún anuncio**
  (los huecos siguen en el HTML y el script de AdSense, `ads.txt` y la etiqueta de cuenta siguen donde estaban). Para volver a mostrarlos: `"ocultar": false`,
  reconstruir y subir. Límite: si tienes **anuncios automáticos** activados dentro de tu cuenta de AdSense, esta opción no los controla: desactívalos allí mientras quieras la web sin anuncios.
- **Versión 1.1 de Actualizaciones limpiada** (sin las menciones a contenido retirado) y **versión 1.2** con una sección nueva sobre las páginas unidas y el cambio de nombre.
- **«Humanizador de texto» → «Quitar muletillas de un texto»** (la dirección antigua redirige).
- **Páginas repetidas unidas** (las direcciones antiguas redirigen): Test de mecanografía (juego y test de tipeo) → herramienta *Test de mecanografía*;
  *Test de clics* → *Test de velocidad de cliqueo*; *Reflejos* → *Test de tiempo de reacción*; y los diez conversores de medidas → *Conversor de unidades* (de antes).
- **Retirados en borrador** (no borrados): 9 tests (calculadora de amor, ¿le gusto?, ¿le gusto a él también?, ¿estoy enamorado/a?, color del alma, color de personalidad,
  soldado/poeta/rey, edad mental, hemisferio cerebral) y 6 herramientas (calculadora básica, generador de Lorem ipsum, generador de UUID, lanzador de dados,
  selector aleatorio de nombres, inversor de texto). Para recuperar uno: `"estado": "publicado"` en su `ficha.json` (si estaba unido a otro, quita también su redirección en `config/sitio.json`).
  La lista está en `pruebas/retirados.py`. Sus direcciones antiguas darán 404, y la categoría «Relaciones» desaparece porque se queda sin tests.
- **Frase de privacidad repetida** (la que salía en cada herramienta): ahora está una sola vez en el pie de página.
- **224 preguntas frecuentes genéricas quitadas** en 200 páginas (móvil, teclado y privacidad).
- **Generador de sombras CSS:** los botones de ejemplo ahora van en columnas fijas. Al cargar la página saltaban de sitio cuando se cargaba la fuente en negrita (un salto de diseño de 0,054 en la prueba, límite 0,05).

## 3. Lo que no se ha hecho (decidido contigo)

- **Páginas legales en el sitemap o sin `noindex`:** se dejan como están (llevan tus datos de titular y no deben indexarse).
- **Unir** puntería con entrenador, nota final y necesaria con notas, nómina con sueldo, cuenta atrás con temporizador, y QR Wi-Fi con códigos QR: se quedan separadas porque las páginas de destino no replican las funciones de las antiguas.

## 4. Lo que queda por fases (contenido)

Cuadro de autoría con redacción veraz, fecha real de revisión en cada herramienta, capturas, textos de categoría, ejemplos resueltos y 2–3 guías por semana.
Hace falta que me digas qué puedo afirmar con verdad sobre quién hace la web y cómo se prueba cada herramienta.

## 5. Te toca a ti

1. Confirmar que la web publicada ya es la nueva (Ctrl+F5) y que sigue en `trabajoyjuego.es`.
2. Search Console: volver a enviar `https://trabajoyjuego.es/sitemap.xml` y pedir la indexación de la portada. Dar de alta también el sitio en Bing Webmaster Tools.
3. Mirar las visitas durante unas semanas: AdSense valora que haya gente que usa la web y vuelve.
4. Volver a pedir la revisión de AdSense pasadas **2–3 semanas**. Si la rechazan otra vez, corrige lo que indiquen y espera 2–3 semanas antes de reenviarla.
5. En AdSense, mientras tanto: desactivar los anuncios automáticos si los tuvieras.

## 6. Comprobaciones

- Pruebas de Python: 643 correctas. `comprobar`: 388 páginas, 0 errores, 0 avisos.
- Pruebas en Chrome (tests, ejemplos, juegos, herramientas con sus casos, categorías, saltos de diseño, destacados y buscador): correctas.
  Las pruebas se han adaptado para saltarse lo retirado y se vuelven a hacer solas cuando se publique de nuevo.
- Lo que no se ha podido probar: AdSense real y el mensaje de consentimiento de Google (no hay Internet en el entorno de desarrollo).
