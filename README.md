# Aventura con Pudi

Juego de matemáticas para 1° básico, pensado para niños y niñas de 6 años. Sigue los 20 objetivos de aprendizaje de Matemática de 1° básico de las Bases Curriculares del Mineduc, repartidos en 10 mundos.

Pudi es un pudú que habla en voz alta, explica cada tema y anima con frases como "¡Muy bien!" y "¡Tú puedes!".

## Mundos

1. Contar (OA 1, 3 y 5)
2. Más y menos (OA 3 y 4)
3. Primero, segundo... (OA 2)
4. Decenas (OA 6 y 8)
5. Sumar (OA 7, 9 y 10)
6. Restar (OA 7, 9 y 10)
7. Patrones y balanza (OA 11 y 12)
8. Figuras y posición (OA 13, 14 y 15)
9. Medir y tiempo (OA 16, 17 y 18)
10. Pictogramas (OA 19 y 20)

Cada mundo tiene una parte para **aprender**, con explicaciones habladas y ejemplos para tocar, y una parte para **jugar**, con 6 preguntas. En vez de notas, se ganan de 1 a 3 estrellas por mundo.

## Cómo funciona

- La voz usa la síntesis de voz que trae el navegador, sin costo. Prefiere una voz de Chile si el equipo la tiene; si no, usa otra voz en español.
- Los sonidos se crean en el navegador con Web Audio.
- Las estrellas se guardan en el navegador de quien juega.
- No necesita servidor ni instalación: basta abrir `index.html`.

## Archivos

- `index.html`: la página
- `estilos.css`: el diseño
- `voz.js`: la voz de Pudi y los sonidos
- `dibujos.js`: los dibujos (frutas, figuras, balanza, etc.)
- `mundos.js`: las lecciones y preguntas de cada mundo
- `app.js`: las pantallas y el flujo del juego

## Publicarlo con GitHub Pages (gratis)

GitHub Pages es gratis solo en repositorios públicos.

1. En **Settings > General**, al final, en **Danger Zone**, cambia el repositorio a **Public**.
2. En **Settings > Pages**, elige la rama `main` y la carpeta `/ (root)`, y guarda.
3. Después de un par de minutos, el juego queda en `https://djinnolanger.github.io/aventura-con-pudi-1basico/`.
