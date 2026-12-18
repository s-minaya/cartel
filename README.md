# Deja tus IA preparadas

[English version](README.en.md)

Una web para que cualquiera deje configurados Claude, ChatGPT y Gemini para contestar reseñas, anunciar algo nuevo y hacer carteles, sin saber de tecnología y sin escribir ni una instrucción. La creé para los asistentes de un taller de inteligencia artificial para comercios y emprendedores.

**[s-minaya.github.io/cartel](https://s-minaya.github.io/cartel/)**

## El problema

En diciembre de 2026 di un taller práctico y gratuito de inteligencia artificial en Punto Vuela Cúllar Vega (Granada), repartido en tres días. Vinieron emprendedores, comercios, asociaciones y clubes, casi todos con muy poca soltura con la tecnología.

El segundo día cada uno empezó a configurar sus herramientas en la sala, pero no dio tiempo a todo: el resto había que hacerlo en casa, solos. Y ahí estaba la dificultad:

- Escribir unas buenas instrucciones para una IA es difícil si nunca lo has hecho.
- Cada herramienta lo guarda en un sitio distinto y con otro nombre (proyecto, habilidad), y hay botones que solo aparecen al pasar el ratón.
- Sin nadie al lado, un botón que no encuentras basta para dejarlo.

## La solución

Una web que hace de profesora al lado: la web a la izquierda, la IA a la derecha.

1. **Tu negocio.** Doce preguntas, una por pantalla y con un ejemplo. Valen para un negocio, una asociación o lo que ofrece cada uno.
2. **Las instrucciones.** Con tus respuestas, la web prepara el texto de cada tarea. Tú solo pulsas «Copiar» y lo pegas.
3. **Paso a paso.** Una acción por pantalla, con su captura y un círculo donde hay que pulsar. Después, «Tu pantalla debería verse así» y, si ves otra cosa, la ayuda de ese paso.
4. **El día a día.** Cómo usarlo, cómo cambiar las instrucciones y una chuleta para imprimir.

Después, usarlo es siempre igual: entras en el proyecto, dices lo que necesitas con tus palabras (o pegas la reseña) y la IA te pregunta lo que le falte, una cosa cada vez.

| | Reseñas | Anuncios | Carteles |
|---|---|---|---|
| Claude (proyectos) | ✓ | ✓ | |
| ChatGPT (proyectos) | ✓ | ✓ | ✓ |
| Gemini (habilidades) | ✓ | ✓ | ✓ |

Claude, para redactar; Gemini, para los carteles, porque salen mejores y deja hacer más imágenes gratis; ChatGPT, con las tres, por si se acaban los usos gratis de las otras.

## Decisiones

- **Probado antes de enseñarlo.** Cada texto se probó en cuentas gratuitas de las tres herramientas con un negocio inventado, y si fallaba, se cambiaba. Por ejemplo, ChatGPT redibujaba el logo en vez de usarlo; lo que funcionó fue hacerlo en dos pasos: el cartel con un hueco y, encima, el archivo original sin tocar.
- **Que pregunte la IA, no tú.** Las instrucciones le piden preguntar solo lo que cambia cada vez, una cosa cada vez y con un ejemplo, y no inventarse precios. Así nadie tiene que saber hacer un encargo.
- **Una respuesta, no tres.** Con este nivel, elegir entre varias opciones cuesta más que pedir un cambio.
- **Una línea de qué comprobar** al final de cada respuesta, antes de publicar.
- **Los nombres reales** de cada herramienta (proyecto, habilidad, instrucciones), para que los reconozcan en la pantalla.
- **Se guarda sola, en tu navegador.** Si cierras, sigues donde lo dejaste, y nada sale de tu ordenador.
- **Sin fotos de internet** en los carteles, por los derechos de autor.

## Cómo está hecha

- HTML, CSS y JavaScript, sin frameworks ni dependencias.
- Los textos que se pegan se escriben y se aprueban en un documento aparte, y un script los copia a la web: lo probado y lo que copia la web son siempre lo mismo.
- 50 capturas; en cada paso, un círculo colocado por coordenadas marca dónde pulsar.
- La chuleta se monta con las propias pantallas del día a día, así que siempre dice lo mismo que la web.
- Una prueba automática con Puppeteer recorre la web entera: los textos que se copian, el guardado y el borrado.
- Los scripts no están en este repositorio. Publicada con GitHub Pages.

## Verla en tu ordenador

Descarga el repositorio y abre `index.html` con doble clic.

---

Hecho por **Sofía Minaya**, con mucho ☕ · [LinkedIn](https://www.linkedin.com/in/sofia-minaya/)
