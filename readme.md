# Escuela de Verano · Complejo Espinillo

Sitio web de la escuela de verano de **Complejo Espinillo** (Villa Eucarística, Córdoba, Argentina), pensado para celulares.

**🔗 Ver el sitio en vivo: [espinillo-recreacion.vercel.app](https://espinillo-recreacion.vercel.app/)**

<img src="img/captura.jpeg" alt="Captura de Complejo Espinillo" width="200">

## Sobre el proyecto

Es un proyecto familiar. La escuela de verano ya tenía Instagram, pero faltaba un lugar donde las familias encontraran todo junto. Armé esta web para:

- Promocionar la escuela y llegar a más familias.
- Tener a mano las propuestas, las edades, los horarios y las fechas de cada ciclo.
- Facilitar el contacto por WhatsApp, que es como las familias consultan e inscriben.
- Complementar el Instagram, que sigue siendo el canal de novedades.

## Qué tiene

- **Portada** con la mascota de la marca animada y un botón de inscripción que llama la atención.
- **Barra fija con menú desplegable** que lleva a cada sección con desplazamiento suave.
- **Animaciones al deslizar:** las tarjetas aparecen al entrar en pantalla y se esconden al salir.
- **Mascota interactiva:** acompaña el recorrido, saluda y cambia lo que dice según la sección.
- **Galería tipo polaroid** que avanza sola, y que se puede arrastrar con el dedo o el mouse.
- **Horarios, edades y ciclos** de la temporada 2026-2027.
- **Precios y promos** (hermanos y temporada completa) con consulta por WhatsApp.
- **Botón flotante de WhatsApp** con un mensaje ya escrito y un globo que aparece en la sección de precios.
- **Ubicación** con mapa de Google incrustado, equipo y preguntas frecuentes.
- **Accesible:** respeta la opción de "reducir movimiento" del celular y tiene textos alternativos en las imágenes.

## Tecnologías

| | |
|---|---|
| Lenguajes | HTML5, CSS3, JavaScript (sin frameworks) |
| Animaciones | CSS (keyframes, transiciones) e IntersectionObserver |
| Servicios | Google Fonts, Google Maps (incrustado), WhatsApp (enlaces `wa.me`) |
| Publicación | GitHub y Vercel, con despliegue automático en cada `push` |

Elegí no usar frameworks porque es un sitio de una sola página: así carga rápido en celulares con conexión móvil.

## Mi rol

- **Idea y contenido:** definí la estructura del sitio y escribí los textos, horarios, ciclos y promociones.
- **Dirección del diseño:** decidí el estilo, las animaciones y cada interacción, a partir del flyer y la marca de la escuela.
- **Desarrollo con IA:** el código del front lo construí con asistencia de inteligencia artificial, probando, ajustando y revisándolo hasta lograr lo que pedía.
- **Publicación:** subí el proyecto a GitHub y lo publiqué en Vercel, donde cada cambio se actualiza con un `push`.

## Estructura

```
index.html     contenido de la página
estilos.css    diseño, colores y animaciones
script.js      mascota, menú, galería y efectos al deslizar
img/           fotos, logo y mascota
```